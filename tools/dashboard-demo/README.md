# 제품 화면 데모

랜딩 페이지의 첫 화면(대시보드)과 실제 화면 구간(알람 목록, 설비 현황, 트렌드)에는 제품(sk-clx-diag-agent) 프런트엔드의 화면이 그대로 들어간다.
화면 코드는 제품의 것이고, 서버에서 받던 데이터만 표본(synthetic)으로 바꿔 끼웠다. 실제 운영값이 아니다.

## 화면

한 앱에 네 화면이 있고 주소의 해시로 고른다. 해시가 없으면 대시보드다. 밖에서 `location.hash` 만 바꾸면 다시 불러오지 않고 화면이 바뀐다.

| 해시 | 제품 화면 |
|---|---|
| `#/dashboard` | `src/workspace/DashboardView.vue` |
| `#/alarms` | `src/workspace/LiveAlarmsView.vue` |
| `#/equip` | `src/workspace/EquipmentMaster.vue` |
| `#/trend` | `src/workspace/TrendView.vue` (조건 없이 열면 VRDS · C-4101, 태그 다섯 개, 최근 7일로 시작) |

- 진입점 `main.js` 가 제품과 같은 화면 틀·스타일로 띄운다. 상단 메뉴와 AI Chat 은 없다.
- 네 화면 사이의 이동과 같은 화면 안의 조건 바꾸기만 된다. 알람 상세, 보고서 등 다른 화면으로 가는 링크는 막았다.

## 바꿔 끼운 제품 모듈 (`vite.config.mjs` 의 `SWAPS`)

| 제품 모듈 | 대신하는 파일 | 하는 일 |
|---|---|---|
| `src/api/http.js` | `mocks/http.js` | 서버로 나가는 요청을 모두 여기서 끝낸다. 설비의 마지막 측정값과 트렌드의 알람 구간만 표본으로 답하고, 나머지는 404 로 답해 제품의 '미연결·기록 없음' 표시가 그대로 나온다. |
| `src/api/sensor-data.js` | `mocks/sensor-data.js` | 표본 설비 목록과 표본 추이. 추이 해석(서버 기능)은 404 로 답한다. |
| `src/api/history.js` | `mocks/history.js` | 과거 고장·조치 사례는 없다(제품의 준비 중 안내가 나온다). |
| `src/stores/ae-alarm-snapshots.js` | `mocks/ae-alarm-snapshots.js` | 표본 알람. 처리 기록과 해소된 알람은 없다. |
| `src/stores/live-alarms.js` | `mocks/live-alarms.js` | 알람 이력은 비어 있다. |
| `src/workspace/store.js` | `mocks/store.js` | 대화·보고서·저장 기능은 빼고 설비 목록만 내준다. 목록은 제품의 `workspaceData.overview()` 가 표본 응답으로 만든다. |
| `src/workspace/team-handlings.js` | `mocks/team-handlings.js` | 표본 처리 기록 2건. |
| `src/workspace/AnalysisTools.vue` | `mocks/AnalysisTools.js` | 트렌드 화면이 불러오기만 하는 부품이라 비웠다. 그대로 두면 PDF 보기 기능이 딸려 와 결과물이 1MB 넘게 커진다. |

## 표본 데이터 (`mocks/state.js`)

- 설비 52대와 센서 태그: 제품의 공정 모델(`public/refinery-model.js`)에서 그대로 뽑는다. 설비 유형 이름은 제품의 3D 분류표(`plant3d/catalog.js`)를 쓴다.
- 알람 10건: 제품 다크 모드 캡처(알람 목록)에 있던 것을 옮겼다. 대시보드에서는 4건에서 3.5초마다 1건씩 늘고, 다 차면 12초 뒤 처음부터 다시 재생한다. 다른 화면에서는 10건을 모두 보인다.
- 알람 대응 기록 2건(조치 중): 캡처의 보고서 목록에 있던 초안 2건에 맞췄다.
- 태그 추이와 마지막 측정값: 태그 이름에서 정한 기준값 둘레의 흔들림과 느린 물결로 만든 값이다. 의미 있는 측정값이 아니다.

## 결과물

`assets/dashboard-demo/demo.js`, `demo.css`. `index.html` 은 손으로 쓴 파일이다.

## 다시 만들기

제품의 화면이 바뀌면 다시 만든다. `<제품>` 은 제품 저장소, `<랜딩>` 은 이 저장소다.

```sh
cd <제품>/apps/frontend
npx vite build --config <랜딩>/tools/dashboard-demo/vite.config.mjs
```

제품 쪽에서 위 모듈들이 내보내는 이름이나 화면이 읽는 필드가 바뀌면 `mocks/` 도 맞춰 고쳐야 한다.
빌드 뒤에는 네 화면을 열어 콘솔 오류가 없는지 확인한다.
