export interface ReviewRequest {
  member_id: number;
  store_id: number;
  body: string;
  rating: number;
}

export const bodyToReview = (body: ReviewRequest): ReviewRequest => {
  return {
    member_id: body.member_id,
    store_id: body.store_id,
    body: body.body,
    rating: body.rating,
  };
};