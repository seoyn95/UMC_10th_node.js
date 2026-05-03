import { ReviewRequest } from "../dtos/review.dto.js";
import { addReview, checkStoreExists, getReview } from "../repositories/review.repositories.js";

export const reviewAdd = async (data: ReviewRequest) => {
  const storeExists = await checkStoreExists(data.store_id);
  if (!storeExists) {
    throw new Error("존재하지 않는 가게입니다.");
  }

  const reviewId = await addReview(data);
  const review = await getReview(reviewId);
  return review;
};