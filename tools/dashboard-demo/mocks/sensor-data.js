// 제품의 api/sensor-data 를 대신한다: 서버 조회 대신 표본 추이.
import { series } from './state.js'

export const sensorDataApi = {
  status: async () => ({}),
  dashboard: async () => ({ equipment: [] }),
  equipment: async () => ({ items: [] }),
  tags: async () => ({ items: [] }),
  series: async query => series(query),
  trendAnalysis: async () => ({}),
}
