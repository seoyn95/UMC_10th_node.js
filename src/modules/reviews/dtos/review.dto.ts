export interface ReviewRequest {
  /** 리뷰를 작성하는 회원 ID */
  member_id: number;
  /** 리뷰 대상 가게 ID */
  store_id: number;
  /** 리뷰 내용 */
  body: string;
  /** 평점 (1~5) */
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
