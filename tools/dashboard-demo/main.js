// 랜딩용 제품 화면 데모의 진입점. 제품(sk-clx-diag-agent) 프런트엔드의 화면 네 개를 그대로 띄우고,
// 서버에서 받던 데이터만 표본(mocks/)으로 바꾼다. 빌드 방법은 tools/dashboard-demo/README.md.
// 화면은 주소의 해시로 고른다: #/dashboard(기본) · #/alarms · #/equip · #/trend
import '@app/public/refinery-model.js' // window.refineryModel (공정 배치)
import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory, RouterView } from 'vue-router'
// 제품 main.js 와 같은 순서의 스타일(글꼴은 데모 index.html 이 랜딩의 것을 불러온다)
import '@app/src/shadcn.css'
import '@app/src/styles.css'
import '@app/src/workspace/workspace.css'
import '@app/src/workspace/redesign.css'
import '@app/src/workspace/compact.css'
import '@app/src/workspace/master.css'
import '@app/src/workspace/taste-dashboard.css'
import '@app/src/workspace/operations.css'
import '@app/src/workspace/typography.css'
import '@app/src/workspace/scrollbar.css'
import '@app/src/workspace/notices.css'
import '@app/src/workspace/glass.css'
import '@app/src/workspace/motion.css'
import { installTips } from '@app/src/workspace/tip.js'
import DashboardView from '@app/src/workspace/DashboardView.vue'
import LiveAlarmsView from '@app/src/workspace/LiveAlarmsView.vue'
import EquipmentMaster from '@app/src/workspace/EquipmentMaster.vue'
import TrendView from '@app/src/workspace/TrendView.vue'
import { useWorkspace } from '@app/src/workspace/store' // 표본 저장소(mocks/store.js)로 바뀐다
import { demo } from './mocks/state.js'

// 트렌드를 조건 없이 열면 제품은 '설비를 선택하세요'만 보인다. 데모는 캡처와 같은 설비·태그 다섯 개로 시작한다(기간은 제품 기본인 최근 7일).
const TREND_START = { equip_id: 'VRDS_C-4101', sensor: 'PI-S-C4101', tags: 'PI-S-C4101,PI-D-C4101,TI-S-C4101,PI-LO-C4101,FI-C4101' }
const Blank = { render: () => null }
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/dashboard', component: DashboardView },
    { path: '/alarms', alias: '/alarms/live', component: LiveAlarmsView }, // 제품 안의 링크는 /alarms/live 로 온다
    { path: '/equip', component: EquipmentMaster },
    { path: '/trend', component: TrendView },
    { path: '/alarms/live/:plant/:alarmId', name: 'live-alarm-detail', component: Blank },
    { path: '/:rest(.*)*', component: Blank },
  ],
})
// 데모에 있는 네 화면 사이의 이동과 같은 화면 안의 조건 바꾸기만 통과시킨다. 그 밖의 링크(알람 상세, 보고서 등)는 막는다.
// 처음 연 주소가 막힌 화면이면 대시보드를 보인다.
router.beforeEach((to, from) => {
  if (to.matched.some(record => record.components?.default === Blank)) return from.matched.length ? false : '/dashboard'
  if (to.path === '/trend' && !to.query.equip_id) return { path: '/trend', query: TREND_START, replace: true }
})
// 알람이 하나씩 늘어나는 재생은 대시보드에서만 한다. 다른 화면은 10건을 모두 보인다.
router.afterEach(to => { demo.full = to.path !== '/dashboard' })

installTips()
// 제품의 화면 틀(상단 메뉴와 AI Chat 은 빼고 작업 영역만). 설비 목록을 읽은 뒤에 띄운다.
const Shell = { render: () => h('div', { class: 'workspace-shell ops-shell' }, h('div', { class: 'workspace-body' }, h('div', { class: 'workspace-main' }, h(RouterView)))) }
useWorkspace().refresh().then(() => createApp(Shell).use(createPinia()).use(router).mount('#app'))
