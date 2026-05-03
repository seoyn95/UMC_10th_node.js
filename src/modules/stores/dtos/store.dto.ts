export interface StoreRequest {
  name: string;
  address: string;
  rating?: number;
  category_id: number;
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