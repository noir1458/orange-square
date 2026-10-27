import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const idPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
export function localPath(relative) {
  if (typeof relative !== 'string' || !relative || path.isAbsolute(relative)) throw new Error('상대 경로가 필요합니다.');
  if (relative.includes('\\') || path.posix.normalize(relative) !== relative) throw new Error('정규화된 저장소 경로가 필요합니다.');
  const resolved = path.resolve(root, relative);
  if (!resolved.startsWith(root + path.sep)) throw new Error('저장소 밖의 경로는 사용할 수 없습니다.');
  return resolved;
}
export function readCatalog() {
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
  if (catalog.schema_version !== 1 || !Array.isArray(catalog.styles)) throw new Error('지원하지 않는 카탈로그입니다.');
  const ids = new Set();
  for (const entry of catalog.styles) {
    if (!idPattern.test(entry.id) || ids.has(entry.id)) throw new Error('잘못되었거나 중복된 스타일 ID: ' + entry.id);
    ids.add(entry.id);
    if (entry.design !== `styles/${entry.id}/DESIGN.md`) throw new Error('스타일의 원본 경로가 일치하지 않습니다: ' + entry.id);
    if (!['draft', 'ready'].includes(entry.status)) throw new Error('알 수 없는 스타일 상태: ' + entry.id);
    if (!/^\d+\.\d+\.\d+$/.test(entry.version)) throw new Error('버전은 X.Y.Z로 기록합니다: ' + entry.id);
    if (!Array.isArray(entry.media) || entry.media.some(m=>!['blog','webapp','carousel'].includes(m))) throw new Error('지원 매체를 확인하세요: ' + entry.id);
    if (entry.example && entry.example !== `examples/${entry.id}`) throw new Error('예시 폴더는 스타일 ID와 일치해야 합니다: ' + entry.id);
    if (entry.preview && !entry.preview.startsWith(`previews/${entry.id}/`)) throw new Error('미리보기 폴더는 스타일 ID와 일치해야 합니다: ' + entry.id);
    for (const item of [entry.design, entry.example, entry.preview].filter(Boolean)) localPath(item);
    if (typeof entry.name !== 'string' || !entry.name.trim()) throw new Error('스타일 이름이 필요합니다: ' + entry.id);
    if (entry.status === 'ready' && (!entry.example || !entry.preview || !entry.media.length)) throw new Error('ready에는 예시·미리보기·매체가 필요합니다: ' + entry.id);
  }
  if (!ids.has(catalog.default_style)) throw new Error('기본 스타일을 찾을 수 없습니다.');
  return catalog;
}
export function readDesign(entry) {
  const document = fs.readFileSync(localPath(entry.design), 'utf8');
  const front = document.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!front) throw new Error('JSON 형식 front matter가 필요합니다: ' + entry.id);
  const design = JSON.parse(front[1]);
  if (design.name !== entry.name) throw new Error('카탈로그와 DESIGN.md 이름이 다릅니다: ' + entry.id);
  for (const group of ['colors','typography','spacing','rounded']) if (!design[group] || typeof design[group] !== 'object') throw new Error(group + ' 값이 필요합니다: ' + entry.id);
  for (const key of ['body','mono']) if (!design.typography[key]?.fontFamily) throw new Error(key + ' 서체가 필요합니다: ' + entry.id);
  for (const [group, values] of Object.entries({colors:design.colors,spacing:design.spacing,rounded:design.rounded,typography:design.typography})) {
    if (Object.keys(values).some(key=>!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key))) throw new Error('토큰 이름은 소문자·숫자·단일 하이픈을 사용합니다: ' + group);
  }
  const block = document.match(/```json dark-colors\r?\n([\s\S]*?)\r?\n```/);
  const dark = block ? JSON.parse(block[1]) : null;
  if (dark) for (const role of Object.keys(design.colors)) if (!dark[role]) throw new Error('어두운 모드에 없는 역할: ' + role);
  return { document, design, dark };
}
export function tokenCss(entry, design, dark) {
  const values = [
    ...Object.entries(design.colors).map(([k,v])=>`  --color-${k}: ${v};`),
    ...Object.entries(design.spacing).map(([k,v])=>`  --space-${k}: ${v};`),
    ...Object.entries(design.rounded).map(([k,v])=>`  --radius-${k}: ${v};`),
    ...Object.entries(design.typography).flatMap(([k,v])=>[
      `  --type-${k}-size: ${v.fontSize};`, `  --type-${k}-weight: ${v.fontWeight};`,
      `  --type-${k}-leading: ${v.lineHeight};`, `  --type-${k}-tracking: ${v.letterSpacing || '0em'};`
    ]),
    `  --font-body: ${design.typography.body.fontFamily};`,
    `  --font-mono: ${design.typography.mono.fontFamily};`,
    `  --radius: ${design.rounded.none || design.rounded.md || Object.values(design.rounded)[0]};`
  ];
  return `/* Generated from ${entry.design}. Do not edit directly. */\n:root {\n${values.join('\n')}\n}\n` + (dark ? `[data-theme="dark"] {\n${Object.entries(dark).map(([k,v])=>`  --color-${k}: ${v};`).join('\n')}\n}\n` : '');
}
