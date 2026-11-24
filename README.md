# vue-pub

Vue 3와 Vuetify 4 기반의 프런트엔드 프로젝트입니다.

## 화면과 게시판

- 메인 화면에서 게시글 수, 분류 수, 최근 게시글과 게시판 바로가기를 확인할 수 있습니다.
- 게시판에서 목업 게시글 검색과 분류 필터를 사용하고, 상세·작성·수정 화면으로 이동할 수 있습니다.
- 게시판 경로는 목록 `/board`, 작성 `/board/new`, 상세 `/board/:id`, 수정 `/board/:id/edit`입니다.
- 공통 헤더, 페이지 제목, 통계 카드, 빈 상태, 게시글 폼, 삭제 확인창을 재사용 컴포넌트로 관리합니다.
- 목업 데이터는 Pinia 메모리에 보관되며, API 연결 전이라 새로고침하면 초기 샘플 데이터로 돌아갑니다.

## Vuetify 학습 예제

- `/examples/accordion`: `v-expansion-panels`로 아코디언과 패널 상태를 다룹니다.
- `/examples/table`: `v-table`로 목업 데이터를 검색하고 반응형 표를 구성합니다.
- `/examples/form`: `v-form`과 입력 규칙으로 검증 및 목업 제출을 연습합니다.

## 기본 도구

- **Vue Router**: URL에 따라 화면을 전환하고 페이지별 라우트를 관리합니다.
- **Pinia**: 여러 화면에서 함께 쓰는 상태를 관리합니다.
- **ESLint + eslint-plugin-vue**: JavaScript와 Vue 코드의 오류와 규칙 위반을 찾습니다.
- **Prettier**: 코드 서식을 일관되게 정리합니다. `eslint-config-prettier`로 포맷 규칙 충돌을 방지합니다.

## 시작하기

```sh
npm install
npm run dev
```

`npm run lint`로 코드 검사를, `npm run format`으로 서식 정리를 실행합니다.
서식 변경 없이 검사하려면 `npm run format:check`를 사용하고, 프로덕션 빌드는 `npm run build`로 실행합니다.
