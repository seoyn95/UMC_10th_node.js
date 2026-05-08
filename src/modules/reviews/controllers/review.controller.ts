import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToReview, ReviewRequest } from "../dtos/review.dto.js";
import { reviewAdd } from "../services/review.service.js";

export const handleAddReview = async (req: Request, res: Response, next: NextFunction) => {
  const review = await reviewAdd(bodyToReview(req.body as ReviewRequest));
  res.status(StatusCodes.OK).json({ result: review });
};
