import { prisma } from "../../../db.config.js";
import { MissionRequest } from "../dtos/mission.dto.js";

export const checkStoreExists = async (storeId: number): Promise<boolean> => {
  const store = await prisma.store.findUnique({ where: { id: storeId } });
  return store !== null;
};

export const addMission = async (data: MissionRequest): Promise<number> => {
  const created = await prisma.mission.create({
    data: {
      storeId: data.store_id,
      reward: data.reward,
      missionSpec: data.mission_spec,
    },
  });
  return created.id;
};

export const getMission = async (missionId: number): Promise<any | null> => {
  return await prisma.mission.findUnique({ where: { id: missionId } });
};

export const checkMissionAlreadyInProgress = async (memberId: number, missionId: number): Promise<boolean> => {
  const result = await prisma.memberMission.findFirst({
    where: { memberId, missionId, missionStatus: "진행중" },
  });
  return result !== null;
};

export const addMemberMission = async (memberId: number, missionId: number): Promise<number> => {
  const created = await prisma.$transaction(async (tx) => {
    const aggregate = await tx.memberMission.aggregate({
      where: { memberId },
      _max: { missionNo: true },
    });
    const nextNo = (aggregate._max.missionNo ?? 0) + 1;
    return tx.memberMission.create({
      data: { memberId, missionId, missionStatus: "진행중", missionNo: nextNo },
    });
  });
  return created.id;
};

export const getMemberMission = async (memberMissionId: number): Promise<any | null> => {
  return await prisma.memberMission.findUnique({ where: { id: memberMissionId } });
};

export const completeMemberMission = async (memberMissionId: number): Promise<any> => {
  return await prisma.memberMission.update({
    where: { id: memberMissionId },
    data: { missionStatus: "완료" },
  });
};
