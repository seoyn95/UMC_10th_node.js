import { prisma } from "../../../db.config.js";

export const addUser = async (data: any) => {
  const user = await prisma.user.findFirst({ where: { email: data.email } });

  if (user) {
    return null;
  }

  const created = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      gender: data.gender,
      birth: data.birth,
      address: data.address,
      detailAddress: data.detailAddress,
      phoneNumber: data.phoneNumber,
    },
  });

  return created.id;
};

export const getUser = async (userId: number) => {
  return await prisma.user.findUnique({ where: { id: userId } });
};

export const getReviewsByMemberId = async (memberId: number, cursor: number) => {
  return await prisma.review.findMany({
    where: { memberId, id: { gt: cursor } },
    include: { store: true },
    orderBy: { id: "asc" },
    take: 5,
  });
};

export const getMemberMissionsInProgress = async (memberId: number, cursor: number) => {
  return await prisma.memberMission.findMany({
    where: { memberId, missionStatus: "진행중", id: { gt: cursor } },
    include: { mission: { include: { store: true } } },
    orderBy: { id: "asc" },
    take: 5,
  });
};

export const checkMissionAlreadyInProgress = async (memberId: number, missionId: number): Promise<boolean> => {
  const result = await prisma.memberMission.findFirst({
    where: { memberId, missionId, missionStatus: "진행중" },
  });
  return result !== null;
};

export const addMemberMission = async (memberId: number, missionId: number): Promise<number> => {
  const created = await prisma.memberMission.create({
    data: { memberId, missionId, missionStatus: "진행중" },
  });
  return created.id;
};

export const getMemberMission = async (memberMissionId: number): Promise<any | null> => {
  return await prisma.memberMission.findUnique({ where: { id: memberMissionId } });
};
