// 제품의 workspace/store(useWorkspace)를 대신한다: 대화·보고서·저장 기능은 빼고 설비 목록만 내준다.
// 설비 목록은 제품의 workspaceData.overview()(source-data.js)가 표본 응답(sensor-data.js)으로 만든 것이라
// 설비 현황·트렌드가 쓰는 제품의 master·series·기본 기간 계산이 그대로 돈다.
import { reactive } from 'vue'
import { workspaceData, registerEquipmentAliases } from '@app/src/workspace/data.js'

const store = reactive({
  snapshot: null, equipment: [], dataSource: '', asOf: '', loaded: false, refreshError: '', panelOpen: false,
  reports: [], alarms: [], monitoringAlarms: [], sessions: [], session: undefined,
  // 표본은 바뀌지 않으므로 한 번만 읽는다(대시보드가 주기적으로 다시 부른다).
  async refresh() {
    if (store.loaded) return
    const data = await workspaceData.overview()
    Object.assign(store, { snapshot: data.snapshot, equipment: data.equipment, dataSource: data.dataSource, asOf: data.asOf })
    registerEquipmentAliases(store.equipment)
    store.loaded = true
  },
  selectContext() {}, selectAlarmContext() {}, markStep() {},
})
export const useWorkspace = () => store
