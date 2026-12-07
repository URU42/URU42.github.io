// 랜딩용 대시보드 데모의 진입점. 제품(sk-clx-diag-agent) 프런트엔드의 대시보드 화면을 그대로 띄우고,
// 서버에서 받던 데이터만 표본(mocks/)으로 바꾼다. 빌드 방법은 tools/dashboard-demo/README.md.
import '@app/public/refinery-model.js' // window.refineryModel (공정 배치)
import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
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

// 제품의 화면 틀(상단 메뉴와 AI Chat 은 빼고 작업 영역만)
const Shell = { render: () => h('div', { class: 'workspace-shell ops-shell' }, h('div', { class: 'workspace-body' }, h('div', { class: 'workspace-main' }, h(DashboardView)))) }
const Blank = { render: () => null }
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/dashboard', component: Shell },
    { path: '/alarms/live/:plant/:alarmId', name: 'live-alarm-detail', component: Blank },
    { path: '/:rest(.*)*', component: Blank },
  ],
})
// 데모는 대시보드 한 화면뿐이다. 다른 화면으로 가는 링크는 막고, 같은 화면 안의 플랜트 바꾸기만 통과시킨다.
router.beforeEach(to => to.path === '/dashboard')
router.replace('/dashboard')

installTips()
createApp({ render: () => h(Shell) }).use(createPinia()).use(router).mount('#app')
