import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root } from '../scripts/library.mjs';

function fixture(t) {
  const directory=fs.mkdtempSync(path.join(os.tmpdir(),'orange-square-'));
  for (const name of ['scripts','templates','styles','examples','previews','guides','AGENTS.md','catalog.json','README.md','CHANGELOG.md','CONTRIBUTING.md','VERIFICATION.md']) fs.cpSync(path.join(root,name),path.join(directory,name),{recursive:true});
  t.after(()=>fs.rmSync(directory,{recursive:true,force:true}));
  return directory;
}
function run(directory,script,args=[]) { return spawnSync(process.execPath,[path.join(directory,'scripts',script),...args],{cwd:directory,encoding:'utf8'}); }

test('새 스타일은 draft로 추가되고 기존 스타일과 예시는 그대로 유지된다',t=>{
  const directory=fixture(t);
  const original=fs.readFileSync(path.join(directory,'styles/orange-square/DESIGN.md'),'utf8');
  const originalCss=fs.readFileSync(path.join(directory,'examples/orange-square/assets/tokens.css'),'utf8');
  const created=run(directory,'new-style.mjs',['editorial','--name','Editorial "A"']);
  assert.equal(created.status,0,created.stderr);
  const catalog=JSON.parse(fs.readFileSync(path.join(directory,'catalog.json'),'utf8'));
  const added=catalog.styles.find(s=>s.id==='editorial');
  assert.equal(added.status,'draft');
  assert.equal(added.name,'Editorial "A"');
  assert.ok(fs.existsSync(path.join(directory,'styles/editorial/tokens.css')));
  assert.equal(run(directory,'export.mjs',['--all']).status,0);
  const check=run(directory,'check.mjs');
  assert.equal(check.status,0,check.stderr);
  assert.equal(fs.readFileSync(path.join(directory,'styles/orange-square/DESIGN.md'),'utf8'),original);
  assert.equal(fs.readFileSync(path.join(directory,'examples/orange-square/assets/tokens.css'),'utf8'),originalCss);
});

test('중복 ID와 잘못된 경로는 파일을 덮어쓰지 않는다',t=>{
  const directory=fixture(t);
  const catalog=fs.readFileSync(path.join(directory,'catalog.json'),'utf8');
  const original=fs.readFileSync(path.join(directory,'styles/orange-square/DESIGN.md'),'utf8');
  for (const id of ['orange-square','../outside','new--style']) assert.notEqual(run(directory,'new-style.mjs',[id]).status,0);
  assert.equal(fs.readFileSync(path.join(directory,'catalog.json'),'utf8'),catalog);
  assert.equal(fs.readFileSync(path.join(directory,'styles/orange-square/DESIGN.md'),'utf8'),original);
});

test('없는 스타일 내보내기는 기존 예시를 수정하지 않는다',t=>{
  const directory=fixture(t);
  const original=fs.readFileSync(path.join(directory,'examples/orange-square/assets/tokens.css'),'utf8');
  assert.notEqual(run(directory,'export.mjs',['missing']).status,0);
  assert.equal(fs.readFileSync(path.join(directory,'examples/orange-square/assets/tokens.css'),'utf8'),original);
});
