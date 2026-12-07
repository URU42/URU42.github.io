# 대시보드 데모

랜딩 페이지 첫 화면의 대시보드 틀에는 제품(sk-clx-diag-agent) 프런트엔드의 대시보드 화면이 그대로 들어간다.
화면 코드는 제품의 것이고, 서버에서 받던 데이터만 표본(synthetic)으로 바꿔 끼웠다. 실제 운영값이 아니다.

- 진입점: `main.js` (제품의 `src/workspace/DashboardView.vue` 를 제품과 같은 화면 틀·스타일로 띄운다)
- 표본 데이터와 재생 시나리오: `mocks/state.js`
  - 설비 52대: 제품의 공정 모델(`public/refinery-model.js`)에서 그대로 뽑는다.
  - 알람 10건: 제품 다크 모드 캡처(알람 목록)에 있던 것을 옮겼다. 처음 4건에서 3.5초마다 1건씩 늘고, 다 차면 12초 뒤 처음부터 다시 재생한다.
  - 알람 대응 기록 2건(조치 중), 태그 추이: 표본으로 만든 값이다.
- 바꿔 끼운 제품 모듈(`vite.config.mjs` 의 `SWAPS`): `stores/ae-alarm-snapshots`, `stores/live-alarms`, `workspace/store`, `workspace/team-handlings`, `api/sensor-data`
- 결과물: `assets/dashboard-demo/demo.js`, `demo.css` (`index.html` 은 손으로 쓴 파일)
- 다른 화면으로 가는 링크(트렌드 보기, 설비 현황 등)는 데모에서 동작하지 않게 막았다.

## 다시 만들기

제품의 대시보드가 바뀌면 다시 만든다. `<제품>` 은 제품 저장소, `<랜딩>` 은 이 저장소다.

```sh
cd <제품>/apps/frontend
npx vite build --config <랜딩>/tools/dashboard-demo/vite.config.mjs
```

제품 쪽에서 위 모듈들이 내보내는 이름이나 대시보드가 읽는 필드가 바뀌면 `mocks/` 도 맞춰 고쳐야 한다.
