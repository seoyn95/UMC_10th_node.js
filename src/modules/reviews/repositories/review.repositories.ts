import { prisma } from "../../../db.config.js";
import { ReviewRequest } from "../dtos/review.dto.js";

export const checkStoreExists = async (storeId: number): Promise<boolean> => {
  const store = await prisma.store.findUnique({ where: { id: storeId } });
  return store !== null;
};

export const addReview = async (data: ReviewRequest): Promise<number> => {
  const created = await prisma.review.create({
    data: {
      memberId: data.member_id,
      storeId: data.store_id,
      body: data.body,
      rating: data.rating,
    },
  });
  return created.id;
};

export const getReview = async (reviewId: number): Promise<any | null> => {
  return await prisma.review.findUnique({ where: { id: reviewId } });
};

export const getReviewsByStoreId = async (storeId: number): Promise<any[]> => {
  return await prisma.review.findMany({ where: { storeId } });
};
