// 제품의 workspace/store(useWorkspace)를 대신한다: 설비 목록만 표본으로 내준다.
import { reactive } from 'vue'
import { equipment } from './state.js'

const store = reactive({ snapshot: { equipment, datasetId: 'demo' }, equipment, refreshError: '', panelOpen: false, refresh() {}, selectAlarmContext() {} })
export const useWorkspace = () => store
