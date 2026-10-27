# Orange Square

블로그, 개인 웹서비스, 카드뉴스에 골라 쓸 수 있는 디자인 스타일 모음입니다. 스타일별 규칙·디자인 값·공통 UI·적용 예시를 함께 관리합니다.

## 스타일 목록

| 스타일 | 버전 | 상태 | 용도 | 디자인 규칙 |
| --- | --- | --- | --- | --- |
| **Orange Square** (`orange-square`) | 0.1.1 | ready | 블로그·웹서비스·카드뉴스 | [DESIGN.md](styles/orange-square/DESIGN.md) |

GOV.UK의 명료한 구조와 참고 사진의 무채색·주황색 조합을 바탕으로 만든 첫 스타일입니다.

![Orange Square 미리보기](previews/orange-square/first-look.jpg)

[블로그](previews/orange-square/blog-desktop.jpg) · [모바일](previews/orange-square/blog-mobile.jpg) · [카드뉴스](previews/orange-square/carousel-desktop.jpg) · [어두운 테마](previews/orange-square/blog-dark.jpg)

`catalog.json`에서 스타일 ID, 버전, 상태와 경로를 확인합니다. 새 스타일은 별도 폴더에 추가합니다.

## 선택해서 사용하기

1. 카탈로그에서 스타일을 고릅니다.
2. 해당 DESIGN.md와 적용 매체의 가이드를 읽습니다.
3. `examples/<id>/`와 `previews/<id>/`를 함께 확인합니다.
4. 필요한 규칙·공통 UI를 적용하고 소비 프로젝트에 스타일 ID와 버전을 기록합니다.

AI에게는 “`styles/orange-square/DESIGN.md`와 `guides/blog.md`를 읽고 `examples/orange-square/article.html`을 참고해 내 블로그에 적용해줘. 스타일 버전은 0.1.1으로 기록해줘.”처럼 요청할 수 있습니다.

`AGENTS.md`에도 읽기·수정 순서가 있습니다. 실제 사용자의 블로그 저장소·게시글에는 아직 연결하지 않았습니다. 예시 글과 날짜는 샘플입니다.

## 화면 열기

저장소 폴더에서 아래 명령을 실행하고 `http://localhost:8080`을 엽니다. 외부 패키지 설치 없이 정적 HTML/CSS/JavaScript로 동작합니다.

```sh
python3 -m http.server 8080 --directory examples/orange-square
```

예시: `index.html`(스타일), `components.html`(공통 UI), `blog.html`(글 목록), `article.html`(긴 글), `carousel.html`(카드뉴스).

## 새 스타일 추가하기

Node.js 20 이상에서 다음 명령으로 독립된 초안을 만듭니다.

```sh
node scripts/new-style.mjs editorial --name "Editorial"
```

`styles/editorial/`과 카탈로그의 draft 항목이 추가됩니다. 초기 값은 출발점입니다. 규칙·예시·미리보기를 다듬은 뒤 상태를 ready로 바꿉니다. 자세한 절차는 [CONTRIBUTING.md](CONTRIBUTING.md)에 있습니다.

```sh
node scripts/export.mjs editorial  # 선택한 스타일 내보내기
node scripts/export.mjs --all      # 전체 스타일 갱신
npm run check                     # 카탈로그·토큰·경로 확인
npm test                          # 추가·분리 동작 검증
```

## 폴더 구조

```text
catalog.json                 스타일 목록
styles/<id>/DESIGN.md         디자인 값과 사용 규칙의 원본
styles/<id>/components.css    공통 UI 원본
styles/<id>/tokens.css        원본에서 생성한 CSS
examples/<id>/               실행 가능한 예시
previews/<id>/               화면 캡처
guides/                      매체별 적용 가이드
templates/                   새 스타일의 시작점
scripts/                     추가·내보내기·검증 도구
```

정확한 값은 DESIGN.md의 JSON 형식 YAML front matter에 있습니다. 어두운 모드는 같은 문서의 dark-colors 블록에 둡니다. 생성한 CSS 대신 원본을 수정하고 다시 내보냅니다. Google Labs의 DESIGN.md 형식을 참고했으며 전체 명세 호환성을 인증한 것은 아닙니다.

## 출처와 검증

- [GOV.UK Design System](https://design-system.service.gov.uk/): 구성과 시각적 접근 참고
- [Google Labs DESIGN.md](https://github.com/google-labs-code/design.md): 값과 이유를 함께 기록하는 형식 참고
- 사용자 제공 yeol.dev 게시물: Orange Square의 시각적 방향 참고. 사진 원본은 포함하지 않습니다.

Orange Square은 이번 작업에서 작성한 개인용 스타일이며 GOV.UK의 공식 구현이 아닙니다. [검증 기록](VERIFICATION.md)과 [변경 기록](CHANGELOG.md)을 함께 관리합니다.
