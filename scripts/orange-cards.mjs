import fs from 'node:fs';
import path from 'node:path';

export function exportOrangeCards(design,dist) {
const c=design.colors;
const font='Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif';
function svg(body, number, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" role="img" aria-labelledby="title"><title id="title">${title}</title><rect width="1080" height="1350" fill="${c.background}"/><g font-family="${font}" fill="${c.text}"><text x="80" y="122" font-size="36" font-weight="900" letter-spacing="-2">Orange Square<tspan fill="${c.accent}">.</tspan></text><text x="1000" y="118" text-anchor="end" fill="${c.muted}" font-size="24">스타일 01 / 예시</text><path d="M80 160H1000" stroke="${c.text}" stroke-width="3"/>${body}<path d="M80 1210H1000" stroke="${c.line}"/><text x="80" y="1262" font-size="25" fill="${c.muted}">GOV.UK에서 영감을 받은 개인 디자인</text><text x="1000" y="1262" text-anchor="end" font-family="monospace" font-size="26">0${number} / 03</text></g></svg>`;
}
const slides = [
  ['잘 읽히는 디자인은 분명하다', `<rect x="80" y="244" width="18" height="18" fill="${c.accent}"/><text x="118" y="263" font-size="27" fill="${c.muted}">한 가지 스타일, 여러 가지 쓰임</text><text x="74" y="460" font-size="100" font-weight="800" letter-spacing="-6">잘 읽히는</text><text x="74" y="595" font-size="100" font-weight="800" letter-spacing="-6">디자인은</text><text x="74" y="730" font-size="100" font-weight="800" fill="${c.accent}" letter-spacing="-6">분명하다.</text><text x="80" y="930" font-size="37">큰 글자, 단순한 색, 선명한 구분선.</text><text x="80" y="995" font-size="37">내용이 먼저 보이도록.</text>`],
  ['덜어내고 남기는 세 가지 규칙', `<text x="80" y="300" font-size="66" font-weight="800" letter-spacing="-4">덜어내고, 남기는 것.</text>${[['01','색은 역할을 갖는다.','주황색은 중요한 행동에.'],['02','글자는 순서를 만든다.','제목과 본문의 차이는 분명하게.'],['03','여백도 규칙이 된다.','같은 간격을 반복해서 사용하기.']].map((row,i)=>`<g transform="translate(0 ${i*250})"><path d="M80 382H1000" stroke="${c.line}"/><text x="80" y="453" font-family="monospace" font-size="32" fill="${c.accent}">${row[0]}</text><text x="165" y="456" font-size="49" font-weight="700" letter-spacing="-2">${row[1]}</text><text x="165" y="527" font-size="34" fill="${c.muted}">${row[2]}</text></g>`).join('')}`],
  ['한 번 정한 규칙을 다음 작업에서도', `<text x="80" y="360" font-size="83" font-weight="800" letter-spacing="-4">한 번 정한 규칙을,</text><text x="80" y="470" font-size="83" font-weight="800" letter-spacing="-4">다음 작업에서도.</text><path d="M80 570H1000" stroke="${c.text}" stroke-width="3"/><text x="80" y="680" font-size="42">블로그에서 읽고,</text><text x="80" y="765" font-size="42">웹서비스에서 선택하고,</text><text x="80" y="850" font-size="42">카드뉴스로 전합니다.</text><rect x="80" y="1015" width="920" height="104" fill="${c.accent}"/><text x="125" y="1080" font-size="36" font-weight="700" fill="${c['on-accent']}">Orange Square · 나의 첫 디자인 스타일</text>`]
];
slides.forEach(([title,body],index)=>fs.writeFileSync(path.join(dist,`downloads/orange-0${index+1}.svg`),svg(body,index+1,title)));
}
