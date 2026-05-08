import { StoreRequest, responseFromReviews } from "../dtos/store.dto.js";
import { addStore, getStore, getAllStoreReviews, getMissionsByStoreId } from "../repositories/store.repositories.js";

export const storeAdd = async (data: StoreRequest) => {
  const storeId = await addStore(data);
  return await getStore(storeId);
};

export const listStoreReviews = async (storeId: number, cursor: number) => {
  const reviews = await getAllStoreReviews(storeId, cursor);
  return responseFromReviews(reviews);
};

export const listStoreMissions = async (storeId: number, cursor: number) => {
  const missions = await getMissionsByStoreId(storeId, cursor);
  const lastItem = missions[missions.length - 1];
  return {
    data: missions,
    pagination: { cursor: lastItem ? lastItem.id : null },
  };
};
