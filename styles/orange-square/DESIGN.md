---
{
  "name": "Orange Square",
  "description": "GOV.UK의 명확한 정보 구조와 참고 이미지의 무채색·주황색을 개인 블로그에 적용한 스타일. 버전 0.1.1.",
  "colors": {
    "background": "#faf9f6",
    "surface": "#ffffff",
    "text": "#191815",
    "muted": "#625f58",
    "line": "#d5d2cc",
    "accent": "#c94712",
    "accent-soft": "#fff7f2",
    "on-accent": "#ffffff",
    "focus": "#ffdd00",
    "danger": "#b42318",
    "success": "#00643a",
    "footer": "#eeece7"
  },
  "typography": {
    "display": { "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif", "fontSize": "72px", "fontWeight": 800, "lineHeight": 1.18, "letterSpacing": "-0.055em" },
    "h1": { "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif", "fontSize": "48px", "fontWeight": 800, "lineHeight": 1.25, "letterSpacing": "-0.045em" },
    "h2": { "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif", "fontSize": "32px", "fontWeight": 700, "lineHeight": 1.35, "letterSpacing": "-0.035em" },
    "body": { "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif", "fontSize": "18px", "fontWeight": 400, "lineHeight": 1.75, "letterSpacing": "-0.02em" },
    "small": { "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif", "fontSize": "14px", "fontWeight": 400, "lineHeight": 1.6 },
    "mono": { "fontFamily": "SFMono-Regular, Consolas, Liberation Mono, monospace", "fontSize": "13px", "fontWeight": 400, "lineHeight": 1.6 }
  },
  "rounded": { "none": "0px" },
  "spacing": { "xs": "5px", "sm": "10px", "md": "15px", "lg": "20px", "xl": "30px", "2xl": "40px", "3xl": "60px", "4xl": "80px" }
}
---

## Overview

Orange Square는 읽기와 선택을 명확하게 만드는 개인 디자인 스타일이다. 큰 제목, 충분한 여백, 직선, 밑줄이 있는 링크를 사용한다. 장식의 역할은 글자와 구분선이 맡는다. 스타일 ID는 `orange-square`, 버전은 `0.1.1`이다.

사용자가 제공한 yeol.dev 게시물 12장의 무채색·주황색 조합과 GOV.UK의 스타일·컴포넌트·패턴 구성을 참고했다. Orange Square의 이름, 예시 글, 레이아웃과 코드는 이번 작업에서 새로 작성했다. GOV.UK의 공식 구현이나 정부 서비스가 아니며 왕관, 정부 워드마크, 전용 서체는 사용하지 않는다.

최초 적용 대상은 한글 블로그다. 이후 개인 웹서비스와 카드뉴스로 확장한다. 먼저 읽는 순서를 정하고, 내용을 넣고, 마지막에 강조색을 적용한다.

## Colors

상단 JSON 블록은 YAML에서도 유효한 구조이며, 정확한 디자인 값의 원본이다. `node scripts/export.mjs`가 이 값을 CSS로 옮긴다. 생성된 `tokens.css`를 직접 고치지 않는다. 숫자와 색을 변경할 때 이 원본을 수정하고 다시 내보낸다.

배경은 따뜻한 흰색, 본문은 거의 검정, 보조 글자는 짙은 회색이다. 주황색은 주요 행동과 선택된 상태에 사용한다. 본문 링크는 기본 글자색과 밑줄로 식별한다. 표면과 구분선의 차이만으로 클릭 가능 여부를 표현하지 않는다.

밝은 모드의 역할: `background` 전체 바탕, `surface` 입력·예시 표면, `text` 본문과 강한 선, `muted` 날짜와 보조 설명, `line` 장식용 구분선, `accent` 주요 행동, `accent-soft` 선택 상태의 배경, `on-accent` 주황색 위의 글자, `focus` 키보드 초점, `danger` 오류, `success` 완료.

### Dark mode

아래 JSON 블록은 같은 역할의 어두운 모드 값이다. 내보내기 스크립트가 `data-theme="dark"` 선택자로 옮긴다. 어두운 모드에서 주황색 위 글자는 검정으로 바꾼다.

```json dark-colors
{
  "background": "#11110f", "surface": "#1c1c19", "text": "#f8f7f2",
  "muted": "#b7b3a9", "line": "#45433e", "accent": "#ff8a4c",
  "accent-soft": "#382014", "on-accent": "#17140f", "focus": "#ffdd00",
  "danger": "#ff9c90", "success": "#8cd2aa", "footer": "#1b1b18"
}
```

## Typography

외부 폰트 요청 없이 시스템 서체를 사용한다. 영문과 숫자는 Arial, 한글은 설치된 한글 고딕으로 표시한다. 서체를 바꾸면 한글 본문, 영문, 숫자, 코드, 긴 제목을 함께 확인한다.

큰 화면의 전시 제목은 72px, 페이지 제목은 48px, 절 제목은 32px, 본문은 18px다. 640px 이하에서는 전시 제목 42px, 페이지 제목 34px, 절 제목 26px로 줄인다. 블로그 본문은 18px와 행간 1.85를 유지한다. 메타 정보는 14px 이상이다. 단어 중간에서 억지로 끊지 않되 긴 주소는 줄바꿈한다.

## Layout

전체 콘텐츠 최대 너비는 1120px다. 본문 읽기 영역은 최대 720px다. 좌우 여백은 큰 화면 40px, 작은 화면 20px다. 글 목록은 세로 목록을 기본으로 하고 행 사이를 선으로 구분한다. 글 상세는 한 개의 읽기 열을 기본으로 한다.

간격은 5, 10, 15, 20, 30, 40, 60, 80px의 크기를 사용한다. 640px 이하에서는 큰 절 사이의 80px 간격을 50px로, 60px 간격을 40px로 줄인다. 문단 간격은 본문 기준 1.25em이다. 모바일에서 가로 넘침을 만들지 않는다. 코드와 넓은 표는 해당 영역 안에서만 스크롤한다.

## Elevation & Depth

기본 그림자는 없다. 배경색, 구분선, 문서의 순서로 깊이를 표현한다. 고정형 헤더나 겹치는 패널을 기본으로 추가하지 않는다.

## Shapes

모서리는 0px다. 조작 요소의 테두리는 2px, 일반 구분선은 1px, 중요한 절의 시작은 3px다. 키보드 초점은 노란 바탕·검정 글자·검정 외곽선으로 표시한다. 주황색이 들어간 네모가 스타일의 표식이다.

## Components

- 버튼: 기본은 글자색 2px 테두리, 주요 행동은 주황색 테두리. 채운 버튼은 주황색과 `on-accent`를 조합한다. 글자 라벨을 제공하고, 최소 높이 44px를 확보한다.
- 링크: 본문에서 항상 밑줄을 표시한다. 호버 때 주황색과 두꺼운 밑줄을 사용한다.
- 입력: 배경 `surface`, 글자 `text`, 테두리 `text` 2px. 라벨을 입력 위에 두고, 도움말과 오류를 텍스트로 연결한다.
- 오류: 오류 문구와 테두리를 함께 제공하고 첫 오류로 초점을 이동한다. 색만으로 오류를 전달하지 않는다.
- 선택: 네이티브 라디오·체크박스 또는 `aria-pressed` 버튼을 사용한다. 선택 여부는 선·채움·문구로도 식별한다.
- 글 목록: 분류·제목·설명·날짜 순서다. 제목은 실제 상세 페이지로 이동한다. 샘플 콘텐츠는 샘플임을 표시한다.
- 인용: 왼쪽 굵은 선과 여백으로 구분한다. 참고 상자는 좌측 주황 선과 옅은 배경을 쓴다.
- 코드: 고정폭 글꼴, 영역 안 가로 스크롤, 명시적인 복사 버튼과 결과 안내를 제공한다.
- 테마 전환: 밝게·어둡게 두 가지를 사용한다. 선택을 현재 브라우저에 저장하며 저장이 불가능해도 화면은 동작한다.

## Do's and Don'ts

Do: 실제 한글 긴 글을 넣어 확인한다. 새 화면에서는 선택한 스타일과 해당 매체 가이드만 읽는다. 원본 토큰을 재사용한다. 기본·선택·초점·오류 상태를 확인한다. 예시 화면과 글 목록·본문의 스타일을 함께 유지한다.

Don't: 불필요한 그라데이션·유리 효과·둥근 카드를 추가하지 않는다. 모든 문장을 강조색으로 표시하지 않는다. 비활성 버튼을 실제 행동처럼 보이게 하지 않는다. 기존 공통 요소와 같은 기능을 새 이름으로 중복 구현하지 않는다. 블로그 본문 크기를 카드뉴스에 그대로 적용하지 않는다.

## Medium adaptations

- 블로그: `guides/blog.md`를 읽는다. 읽기 너비와 긴 문장의 리듬을 우선한다.
- 웹서비스: `guides/webapp.md`를 읽는다. 라벨, 초점, 선택, 오류와 결과를 우선한다.
- 카드뉴스: `guides/carousel.md`를 읽는다. 큰 제목과 짧은 정보 단위, 페이지 번호를 사용한다.

## References

- 사용자 제공 Photos-1-001.zip 내 yeol.dev 게시물 12장: 시각 방향과 개인 시스템 운영 방식 참고.
- https://design-system.service.gov.uk/ : 스타일·컴포넌트·패턴의 구성 참고.
- https://design-system.service.gov.uk/styles/spacing/ : 5px 기반 간격과 반응형 간격의 접근 참고.
- https://design-system.service.gov.uk/styles/colour/ : 역할에 따른 색과 초점 표시의 접근 참고.
- https://github.com/google-labs-code/design.md : 디자인 값과 이유를 함께 기록하는 형식 참고. 명세는 alpha이며 Orange Square의 dark-colors와 매체 가이드는 자체 확장이다.
