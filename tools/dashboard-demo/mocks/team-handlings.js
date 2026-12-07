// 제품의 workspace/team-handlings 를 대신한다: 서버 조회 대신 표본 처리 기록.
import { handlings } from './state.js'

export const HANDLING_DAYS = 7
export const fetchTeamHandlings = async () => handlings()
