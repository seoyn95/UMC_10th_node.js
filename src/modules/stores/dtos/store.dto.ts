export interface StoreRequest {
  /** 가게 이름 */
  name: string;
  /** 가게 주소 */
  address: string;
  /** 초기 평점 (기본값: 0) */
  rating?: number;
  /** 가게 카테고리 ID */
  category_id: number;
  /** 지역 ID */
  region_id: number;
}

export const bodyToStore = (body: StoreRequest): StoreRequest => {
  return {
    name: body.name,
    address: body.address,
    rating: body.rating || 0,
    category_id: body.category_id,
    region_id: body.region_id,
  };
};

export interface ReviewItem {
  id: number;
  body: string;
  store: any;
  member: any;
}

export interface ReviewListResponse {
  data: ReviewItem[];
  pagination: {
    cursor: number | null;
  };
}

export const responseFromReviews = (reviews: ReviewItem[]): ReviewListResponse => {
  const lastReview = reviews[reviews.length - 1];

  return {
    data: reviews,
    pagination: {
      cursor: lastReview ? lastReview.id : null,
    },
  };
};
