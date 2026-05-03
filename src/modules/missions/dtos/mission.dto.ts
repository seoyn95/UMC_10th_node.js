export interface MissionRequest {
  store_id: number;
  reward: number;
  mission_spec: string;
}

export const bodyToMission = (body: MissionRequest): MissionRequest => {
  return {
    store_id: body.store_id,
    reward: body.reward,
    mission_spec: body.mission_spec,
  };
};