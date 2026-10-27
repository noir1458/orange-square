# Orange Square

`catalog.json`에서 사용할 스타일의 ID·버전·상태·경로를 확인한다. 첫 스타일은 `orange-square` / Orange Square 0.1.2이다.

1. 사용자가 고른 스타일의 `styles/<id>/DESIGN.md`를 읽는다. 선택이 없으면 카탈로그의 `default_style`을 사용한다. 여러 스타일을 임의로 섞지 않는다.
2. 적용할 매체의 `guides/` 문서와 `examples/<id>/`, `previews/<id>/`를 확인한다. 정확한 값과 인상은 선택한 스타일 문서를 우선한다.
3. 새 스타일은 `CONTRIBUTING.md`를 따른다. `node scripts/new-style.mjs <id> --name "이름"`으로 별도 draft를 만든다. 기존 스타일을 덮어쓰지 않는다.
4. 정확한 값의 원본은 DESIGN.md의 JSON 형식 YAML front matter와 선택적인 dark-colors 블록이다. 생성된 tokens.css를 직접 수정하지 않는다.
5. `node scripts/export.mjs <id>`로 선택한 스타일만 갱신한다. `--all`은 전체 스타일을 갱신한다. Orange Square 카드뉴스의 구성은 Orange Square 전용 렌더러에서 관리한다.
6. 완료 전 `npm run check`와 `npm test`를 실행한다. 화면을 바꿨다면 라벨·키보드 초점·오류·테마·모바일을 확인한다.
7. 참고 출처와 수정 이유를 남긴다. 사진 원본, 비밀 값, 외부 호스팅 연결 정보는 포함하지 않는다. draft를 완성된 스타일로 소개하지 않는다.

예시 콘텐츠는 색상·타이포그래피·컴포넌트·레이아웃 설명으로 한정한다. 작업 대화나 개인 배경을 예시 글·폼·이미지·README에 반영하지 않는다. 문서 예시의 원본은 examples/orange-square/docs.json이며 scripts/build-docs.py로 생성한다.
