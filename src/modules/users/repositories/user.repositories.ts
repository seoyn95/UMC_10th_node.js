import { prisma } from "../../../db.config.js";

export const addUser = async (data: any): Promise<number | null> => {
  const existing = await prisma.user.findFirst({ where: { email: data.email } });
  if (existing) {
    return null;
  }

  const created = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      gender: data.gender,
      birth: data.birth,
      address: data.address ?? "",
      detailAddress: data.detailAddress,
      phoneNumber: data.phoneNumber,
    },
  });
  return created.id;
};

export const getUser = async (userId: number) => {
  return await prisma.user.findUnique({ where: { id: userId } });
};

export const setPreference = async (userId: number, foodCategoryId: number): Promise<void> => {
  await prisma.userFavorCategory.create({
    data: { userId, foodCategoryId },
  });
};

export const getUserPreferencesByUserId = async (userId: number) => {
  return await prisma.userFavorCategory.findMany({
    where: { userId },
    include: { foodCategory: true },
  });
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
