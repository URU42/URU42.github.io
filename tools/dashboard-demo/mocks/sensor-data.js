// 제품의 api/sensor-data 를 대신한다: 서버 조회 대신 표본 설비 목록과 표본 추이.
// dashboard() 의 응답은 제품의 source-data.js 가 그대로 받아 설비 목록·조회 기간·태그 추이를 만든다.
import { equipment, series } from './state.js'
import { HttpError } from './http.js'

const endMs = Date.now() // 자료의 마지막 시각 = 데모를 연 시각. 트렌드의 기본 기간(최근 7일)이 여기서 나온다.
export const sensorDataApi = {
  status: async () => ({}),
  dashboard: async () => ({ datasetId: 'demo', endMs, equipment }),
  equipment: async () => ({ items: [] }),
  tags: async () => ({ items: [] }),
  series: async query => series(query),
  // 태그별 추이 해석은 서버 기능이라 만들지 않는다. 404 로 답하면 제품이 '미연결'로 보인다.
  trendAnalysis: async () => { throw new HttpError(404, 'DEMO', '데모에는 추이 해석이 없습니다.') },
}
