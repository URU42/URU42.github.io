// 제품의 stores/live-alarms 를 대신한다: 알람 이력은 비워 둔다(대응 현황은 team-handlings 표본으로 그린다).
import { reactive } from 'vue'

const store = reactive({ alarms: [], resolved: {}, status: 'ready', error: null, start() {}, stop() {}, refresh() {} })
export const useLiveAlarms = () => store
