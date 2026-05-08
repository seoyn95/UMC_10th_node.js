import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToMission, MissionRequest } from "../dtos/mission.dto.js";
import { missionAdd, memberMissionAdd, memberMissionComplete } from "../services/mission.service.js";

export const handleAddMission = async (req: Request, res: Response, next: NextFunction) => {
  const mission = await missionAdd(bodyToMission(req.body as MissionRequest));
  res.status(StatusCodes.OK).json({ result: mission });
};

export const handleAddMemberMission = async (req: Request, res: Response, next: NextFunction) => {
  const { member_id, mission_id } = req.body;
  const memberMission = await memberMissionAdd(member_id, mission_id);
  res.status(StatusCodes.OK).json({ result: memberMission });
};

export const handleCompleteMemberMission = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const memberMissionId = parseInt(req.params.memberMissionId, 10);
    const result = await memberMissionComplete(memberMissionId);
    res.status(StatusCodes.OK).json({ result });
  } catch (err) {
    next(err);
  }
};
