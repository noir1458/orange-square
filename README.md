# Orange Square

따뜻한 흰 바탕·짙은 글자·주황색 강조·직선으로 구성한 디자인 시스템입니다. 큰 제목과 반복되는 간격, 구분선으로 정보 위계를 만듭니다.

`orange-square` · **v0.1.2** · 정적 HTML / CSS / JavaScript

![Orange Square — 색상·형태·컴포넌트 소개](previews/orange-square/v0.1.2/overview-desktop.jpg)

[모바일 소개](previews/orange-square/v0.1.2/overview-mobile.jpg) · [문서 목록](previews/orange-square/v0.1.2/documents-desktop.jpg) · [모바일 문서](previews/orange-square/v0.1.2/documents-mobile.jpg) · [어두운 테마](previews/orange-square/v0.1.2/documents-dark.jpg) · [컴포넌트](previews/orange-square/v0.1.2/components-desktop.jpg) · [카드뉴스](previews/orange-square/v0.1.2/carousel-desktop.jpg)

## 디자인 기준

| 요소 | 기본값과 규칙 |
| --- | --- |
| 바탕 / 글자 | `#FAF9F6` / `#191815` |
| 강조 / 초점 | `#C94712` / `#FFDD00` |
| 보조 글자 / 구분선 | `#625F58` / `#D5D2CC` |
| 글자 크기 | 전시 72px · 제목 48px · 절 32px · 본문 18px |
| 본문 행간 | 기본 UI 1.75 · 긴 문서 1.85 |
| 간격 | 5 · 10 · 15 · 20 · 30 · 40 · 60 · 80px |
| 모서리 / 선 | 모서리 0px · 구분선 1px · 조작 요소 테두리 2px |
| 깊이 | 기본 그림자 없음, 선·바탕·여백으로 구분 |
| 너비 / 바깥 여백 | 전체 1120px · 읽기 열 720px / 데스크톱 40px · 모바일 20px |

모서리는 직각으로 유지하고 본문 링크에는 밑줄을 제공합니다. 주황색은 주요 행동과 선택 상태에 사용합니다. 밝은·어두운 테마를 제공하며 키보드 초점은 노란색과 짙은 외곽선으로 표시합니다.

정확한 밝은·어두운 테마 값과 사용 규칙은 [DESIGN.md](styles/orange-square/DESIGN.md)에 있습니다. 시스템 서체를 사용하며 외부 폰트 요청은 없습니다.

## 화면과 구성 요소

예시 콘텐츠는 색상·타이포그래피·표면·컴포넌트·레이아웃을 설명합니다.

| 화면 | 확인할 내용 |
| --- | --- |
| [스타일 소개](examples/orange-square/index.html) | 팔레트·글자·간격·형태 |
| [문서 목록](examples/orange-square/blog.html) | 목록 위계·검색·분류·빈 결과 |
| [디자인 문서](examples/orange-square/article.html) | 색상 역할과 대비 기준, 문단·목차·코드·표 |
| [타이포그래피](examples/orange-square/article-typography.html) | 글자 크기·행간·읽기 너비 |
| [레이아웃](examples/orange-square/article-layout.html) | 간격·경계·반응형 구성 |
| [컴포넌트](examples/orange-square/components.html) | 버튼·라벨·입력·선택·초점·오류·완료 |
| [카드뉴스](examples/orange-square/carousel.html) | 1080 × 1350 비율의 디자인 원칙 3장과 SVG |

폼은 컴포넌트 이름·분류·표시 범위·상태 라벨을 조작하는 데모입니다. 입력값과 테마 선택은 현재 브라우저에 저장합니다.

![Orange Square — 디자인 문서의 본문 구성](previews/orange-square/v0.1.2/article-desktop.jpg)

## 실행과 수정

저장소에서 다음 명령을 실행하고 `http://localhost:8080`을 엽니다.

```sh
python3 -m http.server 8080 --directory examples/orange-square
```

색상·글자·간격 값은 DESIGN.md에서, 공통 UI는 `styles/orange-square/components.css`에서 수정합니다. 문서 예시의 원본은 `examples/orange-square/docs.json`입니다.

```sh
node scripts/export.mjs orange-square
python3 scripts/build-docs.py
npm run check
npm test
```

내보내기·검증에는 Node.js 20 이상, 문서 생성에는 Python 3를 사용합니다. 생성된 CSS와 다운로드용 DESIGN.md는 원본에서 다시 만듭니다.

## 파일 안내

| 경로 | 내용 |
| --- | --- |
| [DESIGN.md](styles/orange-square/DESIGN.md) | 디자인 값과 사용 이유의 원본 |
| [공통 UI](styles/orange-square/components.css) | 컴포넌트와 상태 스타일 |
| [문서 콘텐츠](examples/orange-square/docs.json) | 디자인 설명과 본문 구조 |
| `examples/orange-square/assets/site.css` | 예시 화면의 배치 |
| `previews/orange-square/v0.1.2/` | 현재 버전의 실제 화면 캡처 |
| [catalog.json](catalog.json) | 스타일 ID·버전·경로 |
| [guides](guides/) | 문서·웹 UI·카드뉴스 적용 가이드 |

다른 화면에 적용할 때는 DESIGN.md와 해당 매체 가이드를 함께 사용하고 스타일 ID·버전을 기록합니다. 새 스타일 추가는 [CONTRIBUTING.md](CONTRIBUTING.md), 수정 순서는 [AGENTS.md](AGENTS.md)를 따릅니다.

## 참고

- [GOV.UK Design System](https://design-system.service.gov.uk/): 명료한 구조와 컴포넌트 구성
- [GOV.UK spacing](https://design-system.service.gov.uk/styles/spacing/): 5px 기반 간격의 접근
- [GOV.UK colour](https://design-system.service.gov.uk/styles/colour/): 색상 역할과 초점 표현
- [Google Labs DESIGN.md](https://github.com/google-labs-code/design.md): 디자인 값과 이유를 함께 기록하는 형식

dark-colors 등 일부 블록은 이 저장소의 확장입니다. Orange Square는 GOV.UK의 공식 구현이 아닙니다. [검증 기록](VERIFICATION.md)과 [변경 기록](CHANGELOG.md)을 관리합니다.
