import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, readCatalog, readDesign, localPath, tokenCss } from './library.mjs';
import { exportOrangeCards } from './orange-cards.mjs';

export function exportStyle(entry) {
  const {document,design,dark} = readDesign(entry);
  const css = tokenCss(entry,design,dark);
  const folder = localPath(`styles/${entry.id}`);
  fs.writeFileSync(path.join(folder,'tokens.css'),css);
  if (entry.example) {
    const example = localPath(entry.example);
    fs.mkdirSync(path.join(example,'assets'),{recursive:true});
    fs.mkdirSync(path.join(example,'downloads'),{recursive:true});
    fs.writeFileSync(path.join(example,'assets/tokens.css'),css);
    fs.copyFileSync(path.join(folder,'components.css'),path.join(example,'assets/ui.css'));
    fs.writeFileSync(path.join(example,'downloads/DESIGN.md'),document);
    if (entry.id === 'orange-square') exportOrangeCards(design,example);
  }
  return entry.id;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const catalog=readCatalog();
    const args=process.argv.slice(2);
    if (args.length>1) throw new Error('스타일 ID 하나 또는 --all을 지정하세요.');
    const selection=args[0] || catalog.default_style;
    const entries=selection==='--all' ? catalog.styles : catalog.styles.filter(s=>s.id===selection);
    if (!entries.length) throw new Error('스타일을 찾을 수 없습니다: ' + selection);
    for (const entry of entries) { exportStyle(entry); console.log(`${entry.name} (${entry.id} ${entry.version}) 내보내기 완료`); }
  } catch(error) { console.error(error.message); process.exitCode=1; }
}
