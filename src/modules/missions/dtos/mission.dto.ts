export interface MissionRequest {
  /** 미션을 등록할 가게 ID */
  store_id: number;
  /** 미션 달성 시 지급할 포인트 */
  reward: number;
  /** 미션 내용 (예: 아메리카노 2잔 주문하기) */
  mission_spec: string;
}

export interface MemberMissionRequest {
  /** 미션에 도전할 회원 ID */
  member_id: number;
  /** 도전할 미션 ID */
  mission_id: number;
}
