import { MissionRequest } from "../dtos/mission.dto.js";
import { addMission, checkStoreExists, getMission, checkMissionAlreadyInProgress, addMemberMission, getMemberMission } from "../repositories/mission.repositories.js";


export const missionAdd = async (data: MissionRequest) => {
  const storeExists = await checkStoreExists(data.store_id);
  if (!storeExists) {
    throw new Error("존재하지 않는 가게입니다.");
  }

  const missionId = await addMission(data);
  const mission = await getMission(missionId);
  return mission;
};

export const memberMissionAdd = async (memberId: number, missionId: number) => {
  const alreadyInProgress = await checkMissionAlreadyInProgress(memberId, missionId);
  if (alreadyInProgress) {
    throw new Error("이미 도전 중인 미션입니다.");
  }

  const memberMissionId = await addMemberMission(memberId, missionId);
  const memberMission = await getMemberMission(memberMissionId);
  return memberMission;
};