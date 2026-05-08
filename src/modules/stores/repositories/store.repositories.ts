import { prisma } from "../../../db.config.js";
import { StoreRequest } from "../dtos/store.dto.js";

export const addStore = async (data: StoreRequest): Promise<number> => {
  const created = await prisma.store.create({
    data: {
      name: data.name,
      address: data.address,
      rating: data.rating ?? 0,
      categoryId: data.category_id,
      regionId: data.region_id,
    },
  });
  return created.id;
};

export const getStore = async (storeId: number): Promise<any | null> => {
  return await prisma.store.findUnique({ where: { id: storeId } });
};

export const getAllStoreReviews = async (storeId: number, cursor: number) => {
  return await prisma.review.findMany({
    select: { id: true, body: true, storeId: true, memberId: true, store: true, member: true },
    where: { storeId, id: { gt: cursor } },
    orderBy: { id: "asc" },
    take: 5,
  });
};

export const getMissionsByStoreId = async (storeId: number, cursor: number) => {
  return await prisma.mission.findMany({
    where: { storeId, id: { gt: cursor } },
    orderBy: { id: "asc" },
    take: 5,
  });
};
