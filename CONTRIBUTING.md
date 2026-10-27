# 스타일 추가와 관리

## 새 초안 만들기

저장소 루트에서 `node scripts/new-style.mjs <id> --name "표시 이름"`을 실행한다. ID는 영문 소문자로 시작하는 영문·숫자·단일 하이픈으로 정한다. 이미 있는 ID는 덮어쓰지 않는다.

생성되는 DESIGN.md는 구조와 예시 토큰을 가진 초안이다. 이름과 색만 바꾼 상태를 완성된 스타일로 취급하지 않는다. 용도와 시각적 기준, 값을 선택한 이유를 기록한다.

## 규칙과 예시 다듬기

1. `styles/<id>/DESIGN.md`에서 색·글자·간격·형태와 사용 규칙을 정한다.
2. 공통 UI가 필요하면 같은 폴더의 components.css에 작성한다.
3. `node scripts/export.mjs <id>`로 토큰 CSS를 갱신한다.
4. `examples/<id>/index.html`에서 실제 콘텐츠를 넣은 화면을 만든다. 내보내기 도구는 예시의 assets/tokens.css, assets/ui.css, downloads/DESIGN.md를 동기화한다.
5. `previews/<id>/`에 캡처를 남긴다. 모바일, 긴 문장, 초점과 오류를 확인하고 어두운 모드를 제공하면 함께 확인한다.

## 카탈로그 등록 완료

catalog.json의 설명·버전·media·example·preview를 채우고 status를 `ready`로 바꾼다. example은 예시 폴더, preview는 실제 이미지 파일 경로다. 매체는 `blog`, `webapp`, `carousel` 중 실제 예시가 있는 것을 선택한다.

README의 스타일 표와 미리보기, CHANGELOG를 갱신한다. `npm run check`와 `npm test`를 통과시킨다. 다른 스타일과 비교할 때 같은 내용을 사용하면 차이를 파악하기 쉽다.

## 기존 스타일 수정

다른 인상을 만들려면 새 ID를 쓴다. 같은 스타일의 보완이라면 버전과 수정 이유를 기록한다. 규칙·코드·예시·캡처가 함께 맞는지 확인한다. 소비 프로젝트에는 사용하는 스타일 ID와 버전을 남긴다.

특정 시점이 필요하면 `style/<id>/vX.Y.Z`, 저장소 전체의 기준점이 필요하면 `library-vX.Y.Z` 같은 태그 이름을 사용할 수 있다. 태그나 배포는 필요할 때 별도로 수행한다.
