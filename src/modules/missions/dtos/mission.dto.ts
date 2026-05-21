export interface MissionRequest {
  store_id: number;
  reward: number;
  mission_spec: string;
}

export interface MemberMissionRequest {
  member_id: number;
  mission_id: number;
}
