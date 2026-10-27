from pathlib import Path
from html import escape
import json
import re

project = Path(__file__).resolve().parent.parent
catalog = json.loads((project / 'catalog.json').read_text())
entry = next(s for s in catalog['styles'] if s['id'] == catalog['default_style'])
root = project / entry['example']
content = json.loads((root / 'docs.json').read_text())
is_glass = content['layout'] == 'glass'
prefix = 'g' if is_glass else 'p'
source = (root / 'index.html').read_text()
main = re.search(r'<main\b[^>]*>', source)
header = re.sub(r'\saria-current="page"', '', source[:main.end()])
header = header.replace('<a href="blog.html"', '<a href="blog.html" aria-current="page"')
footer = source[source.rindex('</main>'):]

def page(filename, title, body):
    head = re.sub(r'<title>.*?</title>', '<title>' + escape(title) + ' · ' + escape(entry['name']) + '</title>', header)
    (root / filename).write_text(head + body + footer)

articles = content['articles']
filters = '<button class="filter-button" type="button" data-filter="all" aria-pressed="true">전체</button>'
for item in articles:
    filters += f'<button class="filter-button" type="button" data-filter="{item["id"]}" aria-pressed="false">{escape(item["filter"])}</button>'
rows = ''
for i, item in enumerate(articles):
    if is_glass:
        art = '<div class="post-art" aria-hidden="true"><div class="post-art-panel">SURFACE<br>TYPE / LAYOUT</div></div>' if i == 0 else ''
        rows += f'<article class="post-card glass-strong" data-post data-category="{item["id"]}"><div><div class="post-top"><span class="g-tag">{escape(item["category"])}</span><span class="doc-meta">FOUNDATION / 0{i+1}</span></div><h2><a href="{item["file"]}">{escape(item["title"])}</a></h2><p>{escape(item["summary"])}</p><a class="post-link" href="{item["file"]}">문서 보기 <span aria-hidden="true">↗</span><span class="g-sr"> — {escape(item["title"])}</span></a></div>{art}</article>'
    else:
        rows += f'<article class="post-row" data-post data-category="{item["id"]}"><div class="post-category">{escape(item["category"])}</div><div><h2><a href="{item["file"]}">{escape(item["title"])}</a></h2><p>{escape(item["summary"])}</p></div><div class="post-meta">DOC / 0{i+1}<span aria-hidden="true">↗</span></div></article>'

title = escape(content['title']).replace('\n', '<br>')
intro = escape(content['intro']).replace('\n', '<br>')
if is_glass:
    heading = f'<header class="page-intro intro-row"><div><p class="eyebrow">DESIGN FOUNDATIONS</p><h1>{title}</h1></div><p>{intro}</p></header>'
    search = '<label class="search-field glass-strong"><span aria-hidden="true">⌕</span><span class="g-sr">디자인 문서 찾기</span><input type="search" aria-label="디자인 문서 찾기" placeholder="색상, 글자, 레이아웃 찾기" data-search></label>'
    extra = '<section class="next-panel glass"><div><h2>정보 위계를,<br>본문 레이아웃에서도.</h2><p>제목·문단·코드·표를 같은 규칙으로 구성합니다.</p></div><a class="g-button" href="article.html">본문 레이아웃 보기 ↗</a></section>'
else:
    heading = f'<header class="blog-intro"><div><p class="eyebrow">DESIGN FOUNDATIONS</p><h1>{title}</h1></div><p>{intro}</p></header>'
    search = '<label class="search-field"><span aria-hidden="true">⌕</span><span class="p-sr">디자인 문서 찾기</span><input type="search" aria-label="디자인 문서 찾기" placeholder="색상, 글자, 레이아웃 찾기" data-search></label>'
    extra = '<section class="next-band"><h2>명확한 위계를,<br>본문 레이아웃에서도.</h2><a href="article.html">본문 레이아웃 보기 →</a></section>'
listing = f'{heading}<p class="sample-note">색상·타이포그래피·레이아웃을 설명하는 디자인 문서 예시입니다.</p><section aria-label="디자인 문서 목록"><div class="blog-toolbar"><div class="{ "filters" if is_glass else "blog-filters" }" role="group" aria-label="디자인 문서 분류">{filters}</div>{search}</div><p class="search-summary" data-search-summary role="status" aria-live="polite">디자인 문서 3개</p><div class="{ "post-grid" if is_glass else "document-list" }">{rows}</div><div class="empty-state{ " glass-strong" if is_glass else "" }" data-empty hidden><h2>일치하는 문서가 없습니다.</h2><p>검색어를 바꾸거나 전체 디자인 문서를 확인하세요.</p><button class="{prefix}-button" type="button" data-reset-search>전체 문서 보기</button></div></section>{extra}'
page('blog.html', '디자인 문서', listing)

for i, item in enumerate(articles):
    next_item = articles[(i+1) % len(articles)]
    toc = ''.join(f'<li><a href="#{section["id"]}">{escape(section["heading"])}</a></li>' for section in item['sections'])
    parts = []
    for section in item['sections']:
        html = section['html'].replace('class="table-scroll"', 'class="'+prefix+'-table-wrap"').replace('<table>', '<table class="'+prefix+'-table">')
        parts.append('<h2 id="'+section['id']+'">'+escape(section['heading'])+'</h2>'+html)
    body = ''.join(parts)
    intro = f'<header class="article-header"><span class="{prefix}-tag {prefix}-tag--accent">{escape(item["category"])}</span><h1>{escape(item["title"])}</h1><div class="article-meta"><span>DESIGN FOUNDATION / 0{i+1}</span><span>{escape(entry["name"])} {entry["version"]}</span></div></header><p class="article-lead">{escape(item["summary"])}</p>'
    ending = f'<p class="article-end">{escape(entry["name"])} · 색상 / 타이포그래피 / 컴포넌트 / 레이아웃</p><section class="article-next"><p>다음 디자인 문서</p><a href="{next_item["file"]}">{escape(next_item["title"])} →</a></section>'
    if is_glass:
        output = f'<a class="back-link" href="blog.html">← 디자인 문서 목록</a><div class="article-layout"><article class="article-surface glass-strong">{intro}<div class="prose">{body}</div>{ending}</article><aside class="article-aside glass"><strong>문서 구성</strong><ol>{toc}</ol></aside></div>'
    else:
        output = f'<div class="article-layout"><article><a class="back-link" href="blog.html">← 디자인 문서 목록</a>{intro}<div class="prose">{body}</div>{ending}</article><aside class="article-aside"><strong>문서 구성</strong><ol>{toc}</ol></aside></div>'
    page(item['file'], item['title'], output)
print(entry['name'] + ': 디자인 문서 목록과 본문 3종 생성 완료')
