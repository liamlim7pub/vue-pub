# vue-pub

Vue 3와 Vuetify 4 기반의 프런트엔드 프로젝트입니다.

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
