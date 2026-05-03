import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToStore, StoreRequest } from "../dtos/store.dto.js";
import { storeAdd } from "../services/store.service.js";

export const handleAddStore = async (req: Request, res: Response, next: NextFunction) => {
  console.log("가게 추가를 요청했습니다!");
  const store = await storeAdd(bodyToStore(req.body as StoreRequest));
  res.status(StatusCodes.OK).json({ result: store });
};