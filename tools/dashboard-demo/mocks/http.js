// 제품의 api/http(backend)를 대신한다: 서버로 나가는 요청을 모두 여기서 끝낸다.
// 화면이 직접 부르는 두 조회만 표본으로 답하고, 나머지는 404 로 답해 제품이 가진 '미연결·기록 없음' 표시가 그대로 나오게 한다.
import { demo, currentValues } from './state.js'

export class HttpError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code }
}
export const NETWORK_ERROR = '서버에 연결하지 못했습니다. 네트워크를 확인한 뒤 다시 시도하세요.'
export const SERVER_ERROR = '서버가 일시적으로 응답하지 않습니다.'

const none = async () => { throw new HttpError(404, 'DEMO', '데모에는 서버가 없습니다.') }
async function get(path) {
  const url = new URL(path, 'http://demo.local')
  // 설비 현황 '센서 기준' 탭의 마지막 측정값
  const plant = /^\/plants\/([^/]+)\/current-values$/.exec(url.pathname)?.[1]
  if (plant) return { values: currentValues(plant) }
  // 트렌드의 알람 구간: 표본 알람의 근거 태그가 발생 시각부터 지금까지 이상인 것으로 답한다.
  if (url.pathname === '/alarms/ae-tag-intervals') {
    const plantId = url.searchParams.get('plant'), equip = url.searchParams.get('equip_id')
    return { items: demo.alarms.filter(alarm => alarm.plant === plantId && alarm.equip_id === equip).flatMap(alarm => {
      const tag = /^nelson:([^:]+):/.exec(alarm.evidence[0])?.[1]
      return tag ? [{ alarm_id: alarm.alarm_id, tag_id: tag, started_at: alarm.occurred_at, ended_at: null }] : []
    }) }
  }
  return none()
}
export const backend = { get, post: none, put: none, patch: none, delete: none, postFile: none, download: none,
  login: none, signup: none, restore: none, logout: none, stream: async () => {} }
