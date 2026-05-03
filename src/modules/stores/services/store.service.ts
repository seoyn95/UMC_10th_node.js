import { StoreRequest } from "../dtos/store.dto.js";
import { addStore, getStore } from "../repositories/store.repositories.js";

export const storeAdd = async (data: StoreRequest) => {
  const storeId = await addStore(data);
  const store = await getStore(storeId);
  return store;
};