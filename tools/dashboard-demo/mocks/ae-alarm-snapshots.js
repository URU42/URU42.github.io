// 제품의 stores/ae-alarm-snapshots 를 대신한다: 서버 대신 표본 알람(state.js)을 내준다.
// 처리 기록·해소된 알람은 없다(모두 '미확인', 진행 중).
import { reactive } from 'vue'
import { demo, play, pause } from './state.js'

const store = reactive({
  status: 'ready', error: null, connection: 'live',
  get alarms() { return demo.alarms },
  clearedAlarms: {}, retainedAlarms: [], clearedAlarm: () => undefined,
  handling: () => ({ key: 'NONE', owner: undefined, mine: false }), reportFor: () => undefined,
  dashboard: {}, traceCache: new Map(),
  hasPlant: () => true, receivedAge: () => 0,
  activeCount: id => demo.alarms.filter(alarm => alarm.plant === id).length,
  start: play, stop: pause, refresh() {},
})
export const useAeAlarmSnapshots = () => store
export const fetchActiveAeAlarm = async () => null
