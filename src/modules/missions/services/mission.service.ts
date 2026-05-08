import { MissionRequest } from "../dtos/mission.dto.js";
import {
  addMission, checkStoreExists, getMission,
  checkMissionAlreadyInProgress, addMemberMission, getMemberMission,
  completeMemberMission,
} from "../repositories/mission.repositories.js";

export const missionAdd = async (data: MissionRequest) => {
  const storeExists = await checkStoreExists(data.store_id);
  if (!storeExists) {
    throw new Error("존재하지 않는 가게입니다.");
  }

  const missionId = await addMission(data);
  return await getMission(missionId);
};

export const memberMissionAdd = async (memberId: number, missionId: number) => {
  const alreadyInProgress = await checkMissionAlreadyInProgress(memberId, missionId);
  if (alreadyInProgress) {
    throw new Error("이미 도전 중인 미션입니다.");
  }

  const memberMissionId = await addMemberMission(memberId, missionId);
  return await getMemberMission(memberMissionId);
};

export const memberMissionComplete = async (memberMissionId: number) => {
  const memberMission = await getMemberMission(memberMissionId);
  if (!memberMission) {
    throw new Error("존재하지 않는 미션입니다.");
  }
  if (memberMission.missionStatus === "완료") {
    throw new Error("이미 완료된 미션입니다.");
  }

  return await completeMemberMission(memberMissionId);
};
