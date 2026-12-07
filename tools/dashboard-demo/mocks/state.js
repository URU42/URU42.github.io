// 대시보드 데모의 표본 데이터(synthetic)와 재생 시나리오. 실제 운영값이 아니다.
// 설비는 제품의 공정 모델(refinery-model.js)에서 그대로 뽑고, 알람은 제품 다크 모드 캡처(알람 목록)에 있던 10건을 옮겼다.
import { reactive } from 'vue'

const model = window.refineryModel
export const equipment = Object.entries(model).flatMap(([plant, m]) => Object.entries(m.nodes).filter(([, node]) => node.group).map(([id, node]) => ({
  plant, equipmentId: id, equipmentKey: `${plant}_${id}`, name: node.name,
  tags: (node.sensors || []).map(s => ({ tagId: s.id, label: s.name, unit: s.unit, value: 0 })),
  sensors: (node.sensors || []).map(s => ({ sensorId: s.id, label: s.name })),
})))

// [공장, 설비, 탐지 근거]. 등급·점수는 캡처대로 없음(미분류, 00점).
const SAMPLE = [
  ['CDU', 'P-8101B', 'nelson:PI-P8101B-A:2'],
  ['CDU', 'P-8101A', 'nelson:PI-8101A:2'],
  ['HOU', 'P-2101', 'nelson:PI-2101A:2'],
  ['HOU', 'C-2201', 'nelson:PI-2201B:1'],
  ['RFCC', 'P-1301A', 'nelson:FI-P-1301A:1'],
  ['RFCC', 'P-1101A', 'pca:P-1101A:T2=36.057:Q=7.242'],
  ['RHDS', 'P-3102', 'nelson:TI-F-P3102:2'],
  ['VRDS', 'M-4102', 'nelson:SI-M4102:2'],
  ['VRDS', 'C-4102', 'nelson:SI-C4102:2'],
  ['VRDS', 'C-4101', 'nelson:TI-S-C4101:2'],
]
const START = 4, STEP = 3500, HOLD = 12000 // 처음 4건, 3.5초마다 1건씩, 다 차면 12초 뒤 처음부터

export const demo = reactive({ alarms: [], round: 0 })
let timer = null
function alarmAt(i, at) {
  const [plant, equip_id, evidence] = SAMPLE[i]
  return { plant, alarm_id: `demo-${demo.round}-${i + 1}`, equip_id, status: 'OPENED', evidence: [evidence],
    occurred_at: new Date(at).toISOString(), last_hit_at: new Date(at + 4 * 60000).toISOString(), cleared_at: null }
}
function restart() {
  demo.round++
  const now = Date.now()
  demo.alarms = SAMPLE.slice(0, START).map((_, i) => alarmAt(i, now - (START - i) * 60000))
  step()
}
function step() {
  clearTimeout(timer)
  const next = demo.alarms.length
  if (next >= SAMPLE.length) { timer = setTimeout(restart, HOLD); return }
  timer = setTimeout(() => { demo.alarms = [...demo.alarms, alarmAt(next, Date.now())]; step() }, STEP)
}
export function play() { if (!timer) restart() }
export function pause() { clearTimeout(timer); timer = null }

// 알람 대응 기록 표본: 캡처의 보고서 목록에 있던 초안 2건(조치 중)
export const handlings = () => [['CDU_P-8102A', 60], ['HOU_P-2101', 65]].map(([equipment_id, minutes], i) => ({
  alarm_id: `demo-h${i}`, equipment_id, handling_status: 'IN_PROGRESS', updated_at: new Date(Date.now() - minutes * 60000).toISOString(),
}))

// 태그 추이 표본: 태그 이름에서 정한 기준값 둘레의 잔잔한 흔들림. 지금 이후 시각은 값이 없다.
function seeded(text) {
  let h = 2166136261
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 }
}
export function series({ tag_id, start_at, end_at, max_points = 120 }) {
  const rand = seeded(tag_id), base = 1 + rand() * 40, swing = base * .0022
  const start = Date.parse(start_at + '+09:00'), end = Date.parse(end_at + '+09:00'), now = Date.now()
  const points = Array.from({ length: max_points }, (_, i) => {
    const timestamp = start + (end - start) * i / (max_points - 1)
    return { timestamp, mean: timestamp > now ? null : base + (rand() - .5) * 2 * swing + (timestamp > (start + end) / 2 ? swing * .7 : 0) }
  })
  return { points }
}
