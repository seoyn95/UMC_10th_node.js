import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { bodyToMission, MissionRequest } from "../dtos/mission.dto.js";
import { missionAdd, memberMissionAdd } from "../services/mission.service.js";


export const handleAddMission = async (req: Request, res: Response, next: NextFunction) => {
  console.log("미션 추가를 요청했습니다!");
  const mission = await missionAdd(bodyToMission(req.body as MissionRequest));
  res.status(StatusCodes.OK).json({ result: mission });
};

export const handleAddMemberMission = async (req: Request, res: Response, next: NextFunction) => {
  console.log("미션 도전을 요청했습니다!");
  const { member_id, mission_id } = req.body;
  const memberMission = await memberMissionAdd(member_id, mission_id);
  res.status(StatusCodes.OK).json({ result: memberMission });
};