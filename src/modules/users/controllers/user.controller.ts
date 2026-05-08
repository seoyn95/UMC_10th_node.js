import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToUser, UserSignUpRequest } from "../dtos/user.dto.js";
import { userSignUp, listMemberReviews, listMemberMissions } from "../services/user.service.js";

export const handleUserSignUp = async (req: Request, res: Response) => {
  const user = await userSignUp(bodyToUser(req.body as UserSignUpRequest));
  res.status(StatusCodes.OK).json({ result: user });
};

export const handleListMemberReviews = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const memberId = parseInt(req.params.memberId, 10);
    const cursor = typeof req.query.cursor === "string" ? parseInt(req.query.cursor, 10) : 0;
    const reviews = await listMemberReviews(memberId, cursor);
    res.status(StatusCodes.OK).json(reviews);
  } catch (err) {
    next(err);
  }
};

export const handleListMemberMissions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const memberId = parseInt(req.params.memberId, 10);
    const cursor = typeof req.query.cursor === "string" ? parseInt(req.query.cursor, 10) : 0;
    const missions = await listMemberMissions(memberId, cursor);
    res.status(StatusCodes.OK).json(missions);
  } catch (err) {
    next(err);
  }
};
