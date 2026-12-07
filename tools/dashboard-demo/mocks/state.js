// 제품 화면 데모의 표본 데이터(synthetic)와 재생 시나리오. 실제 운영값이 아니다.
// 설비는 제품의 공정 모델(refinery-model.js)에서 그대로 뽑고, 알람은 제품 다크 모드 캡처(알람 목록)에 있던 10건을 옮겼다.
import { reactive } from 'vue'
import { kindLabel, shapeOf } from '@app/src/workspace/plant3d/catalog.js'

const model = window.refineryModel
export const equipment = Object.entries(model).flatMap(([plant, m]) => Object.entries(m.nodes).filter(([, node]) => node.group).map(([id, node]) => ({
  plant, equipmentId: id, equipmentKey: `${plant}_${id}`, name: node.name,
  metadata: { '설비 유형': kindLabel(shapeOf(id, node)) }, // 유형 이름은 제품의 3D 분류표(catalog.js) 그대로
  tags: (node.sensors || []).map(s => ({ tagId: s.id, label: s.name, unit: s.unit, value: 0 })),
  sensors: (node.sensors || []).map(s => ({ sensorId: s.id, label: s.name })),
})))

// [공장, 설비, 탐지 근거]. 등급은 캡처대로 없음(미분류, 화면에는 00점).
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

// full: 알람 목록·설비 현황·트렌드에서는 재생 없이 10건을 모두 보인다(main.js 가 화면을 옮길 때 정한다).
export const demo = reactive({ alarms: [], round: 0, full: false })
let timer = null
function alarmAt(i, at) {
  const [plant, equip_id, evidence] = SAMPLE[i]
  // priority_score 1: 알람 목록이 점수 1 미만인 알람을 숨겨서 넣은 값. 등급이 없어 화면에는 나오지 않는다.
  return { plant, alarm_id: `demo-${demo.round}-${i + 1}`, equip_id, status: 'OPENED', evidence: [evidence], priority_score: 1,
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
function showAll() {
  pause(); demo.round = 0
  const now = Date.now()
  demo.alarms = SAMPLE.map((_, i) => alarmAt(i, now - (SAMPLE.length - i) * 60000))
}
export function play() { if (demo.full) showAll(); else if (!timer) restart() }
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
const baseOf = tagId => 1 + seeded(tagId)() * 40
const unitOf = tagId => equipment.flatMap(eq => eq.tags).find(tag => tag.tagId === tagId)?.unit ?? ''
// bucket_seconds 는 트렌드 화면이 보낸다(구간 길이). 대시보드의 알람 추이는 max_points 만 보낸다.
// 구간마다 표본 한 점을 만든 것으로 쳐서 min = max = mean, 원본 표본 수 = 값이 있는 구간 수다.
export function series({ tag_id, start_at, end_at, max_points = 120, bucket_seconds }) {
  const rand = seeded(tag_id), base = 1 + rand() * 40
  const start = Date.parse(start_at + '+09:00'), end = Date.parse(end_at + '+09:00'), now = Date.now()
  const count = bucket_seconds ? Math.max(2, Math.round((end - start) / 1000 / bucket_seconds)) : max_points
  // 트렌드는 태그마다 흔들림 폭과 한 번의 짧은 솟음을 달리해 선이 겹치지 않게 한다(트렌드 차트는 기간 최댓값 대비 %로 그린다).
  const swing = base * (bucket_seconds ? .0008 + rand() * .0012 : .0022)
  // 트렌드: 태그마다 폭·주기·위상이 다른 느린 물결을 더해 선이 서로 떨어져 보이게 한다(차트는 조회 기간 평균 대비 %로 그린다).
  const wave = bucket_seconds ? { size: base * (.004 + rand() * .01), turns: 1 + rand() * 3, phase: rand() * Math.PI * 2 } : null
  const points = Array.from({ length: count }, (_, i) => {
    const timestamp = start + (end - start) * i / (count - 1)
    const mean = timestamp > now ? null : base + (rand() - .5) * 2 * swing
      + (wave ? wave.size * Math.sin(wave.phase + i / count * wave.turns * Math.PI * 2) : timestamp > (start + end) / 2 ? swing * .7 : 0)
    return { timestamp, mean, min: mean, max: mean, missingCount: 0 }
  })
  // 구간 길이와 기간은 제품의 트렌드 차트가 '이웃한 점인지'를 판단하는 데 쓴다. 없으면 점을 선으로 잇지 않는다.
  return { points, unit: unitOf(tag_id), sourceRows: points.filter(point => point.mean != null).length,
    bucketSeconds: bucket_seconds ?? null, startMs: start, endMs: end, maxPoints: count }
}
// 설비 현황 '센서 기준' 탭의 마지막 측정값 표본: 추이와 같은 기준값.
export const currentValues = plant => equipment.filter(eq => eq.plant === plant.toUpperCase()).flatMap(eq =>
  eq.tags.map(tag => ({ equip_id: eq.equipmentId, tag_id: tag.tagId, value: baseOf(tag.tagId), measured_at: new Date().toISOString() })))
