import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToReview, ReviewRequest } from "../dtos/review.dto.js";
import { reviewAdd } from "../services/review.service.js";

export const handleAddReview = async (req: Request, res: Response, next: NextFunction) => {
  console.log("리뷰 추가를 요청했습니다!");
  const review = await reviewAdd(bodyToReview(req.body as ReviewRequest));
  res.status(StatusCodes.OK).json({ result: review });
};