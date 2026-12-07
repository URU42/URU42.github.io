// 제품의 stores/ae-alarm-snapshots 를 대신한다: 서버 대신 표본 알람(state.js)을 내준다.
import { reactive } from 'vue'
import { demo, play, pause } from './state.js'

const store = reactive({
  status: 'ready', error: null, connection: 'live',
  get alarms() { return demo.alarms },
  dashboard: {}, traceCache: new Map(),
  hasPlant: () => true,
  activeCount: id => demo.alarms.filter(alarm => alarm.plant === id).length,
  start: play, stop: pause,
})
export const useAeAlarmSnapshots = () => store
export const fetchActiveAeAlarm = async () => null
