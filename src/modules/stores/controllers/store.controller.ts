import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToStore, StoreRequest } from "../dtos/store.dto.js";
import { storeAdd, listStoreReviews, listStoreMissions } from "../services/store.service.js";

export const handleAddStore = async (req: Request, res: Response, next: NextFunction) => {
  const store = await storeAdd(bodyToStore(req.body as StoreRequest));
  res.status(StatusCodes.OK).json({ result: store });
};

export const handleListStoreReviews = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const storeId = parseInt(req.params.storeId, 10);
    const cursor = typeof req.query.cursor === "string" ? parseInt(req.query.cursor, 10) : 0;
    const reviews = await listStoreReviews(storeId, cursor);
    res.status(StatusCodes.OK).json(reviews);
  } catch (err) {
    next(err);
  }
};

export const handleListStoreMissions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const storeId = parseInt(req.params.storeId, 10);
    const cursor = typeof req.query.cursor === "string" ? parseInt(req.query.cursor, 10) : 0;
    const missions = await listStoreMissions(storeId, cursor);
    res.status(StatusCodes.OK).json(missions);
  } catch (err) {
    next(err);
  }
};
