import fs from 'node:fs';
import path from 'node:path';
import { root, readCatalog, readDesign, localPath, tokenCss } from './library.mjs';

function assert(condition,message) { if (!condition) throw new Error(message); }
function same(file,expected) { assert(fs.existsSync(file) && fs.readFileSync(file,'utf8')===expected,'생성 파일을 다시 내보내세요: '+path.relative(root,file)); }
function checkHtml(file) {
  const text=fs.readFileSync(file,'utf8');
  assert((text.match(/<h1(?:\s|>)/gi)||[]).length===1,'h1을 확인하세요: '+file);
  const ids=[...text.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
  assert(new Set(ids).size===ids.length,'중복 ID: '+file);
  for (const match of text.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const ref=match[1];
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) continue;
    const url=new URL(ref,'https://local.invalid/'+path.relative(root,file));
    const target=localPath(decodeURIComponent(url.pathname.slice(1)));
    assert(fs.existsSync(target),'없는 링크: '+path.relative(root,file)+' → '+ref);
    if (url.hash && target.endsWith('.html')) assert(fs.readFileSync(target,'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),'없는 목차 대상: '+ref);
  }
}
try {
  const catalog=readCatalog();
  for (const entry of catalog.styles) {
    const {document,design,dark}=readDesign(entry);
    const css=tokenCss(entry,design,dark);
    same(localPath(`styles/${entry.id}/tokens.css`),css);
    assert(fs.existsSync(localPath(`styles/${entry.id}/components.css`)),'공통 UI 원본이 필요합니다: '+entry.id);
    if (entry.example) {
      const folder=localPath(entry.example);
      assert(fs.existsSync(path.join(folder,'index.html')),'시작 예시가 없습니다: '+entry.id);
      same(path.join(folder,'assets/tokens.css'),css);
      same(path.join(folder,'assets/ui.css'),fs.readFileSync(localPath(`styles/${entry.id}/components.css`),'utf8'));
      same(path.join(folder,'downloads/DESIGN.md'),document);
      for (const name of fs.readdirSync(folder).filter(n=>n.endsWith('.html'))) checkHtml(path.join(folder,name));
    }
    if (entry.preview) assert(fs.existsSync(localPath(entry.preview)),'미리보기가 없습니다: '+entry.id);
    console.log(`✓ ${entry.id} ${entry.version} (${entry.status})`);
  }
  const readme=fs.readFileSync(path.join(root,'README.md'),'utf8');
  for (const match of readme.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(match[1])) continue;
    assert(fs.existsSync(localPath(match[1])),'README 링크가 없습니다: '+match[1]);
  }
  console.log('카탈로그·원본·생성 파일·예시 링크 검증 완료');
} catch(error) { console.error(error.message); process.exitCode=1; }
