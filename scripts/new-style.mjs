import fs from 'node:fs';
import path from 'node:path';
import { root, idPattern, readCatalog } from './library.mjs';
import { exportStyle } from './export.mjs';

try {
  const args=process.argv.slice(2);
  const id=args[0];
  if (!idPattern.test(id || '') || !(args.length===1 || (args.length===3 && args[1]==='--name' && args[2].trim()))) throw new Error('사용법: node scripts/new-style.mjs <id> [--name "이름"]');
  const name=args[2] || id;
  const catalog=readCatalog();
  const folder=path.join(root,'styles',id);
  if (catalog.styles.some(s=>s.id===id) || fs.existsSync(folder)) throw new Error('이미 있는 스타일은 덮어쓰지 않습니다: ' + id);
  const template=fs.readFileSync(path.join(root,'templates/style/DESIGN.md'),'utf8');
  const front=template.match(/^---\n([\s\S]*?)\n---/);
  const tokens=JSON.parse(front[1]); tokens.name=name;
  const document=`---\n${JSON.stringify(tokens,null,2)}\n---` + template.slice(front[0].length);
  const entry={id,name,version:'0.1.0',status:'draft',description:'새 디자인 스타일 초안',media:[],design:`styles/${id}/DESIGN.md`,example:null,preview:null};
  fs.mkdirSync(folder);
  fs.writeFileSync(path.join(folder,'DESIGN.md'),document);
  fs.copyFileSync(path.join(root,'templates/style/components.css'),path.join(folder,'components.css'));
  try {
    exportStyle(entry);
    catalog.styles.push(entry);
    const temporary=path.join(root,'catalog.json.tmp');
    fs.writeFileSync(temporary,JSON.stringify(catalog,null,2)+'\n');
    fs.renameSync(temporary,path.join(root,'catalog.json'));
  } catch(error) { fs.rmSync(folder,{recursive:true}); throw error; }
  console.log(`${name} (${id}) draft를 만들었습니다. DESIGN.md와 CONTRIBUTING.md를 확인하세요.`);
} catch(error) { console.error(error.message); process.exitCode=1; }
