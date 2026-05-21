import { Body, Controller, Patch, Post, Path, Route, Tags } from "tsoa";
import { MissionRequest, MemberMissionRequest } from "../dtos/mission.dto.js";
import { missionAdd, memberMissionAdd, memberMissionComplete } from "../services/mission.service.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

@Route("missions")
@Tags("Missions")
export class MissionController extends Controller {
  @Post()
  public async handleAddMission(
    @Body() body: MissionRequest,
  ): Promise<ApiResponse<any>> {
    const mission = await missionAdd(body);
    return success(mission);
  }
}

@Route("member-missions")
@Tags("Missions")
export class MemberMissionController extends Controller {
  @Post()
  public async handleAddMemberMission(
    @Body() body: MemberMissionRequest,
  ): Promise<ApiResponse<any>> {
    const result = await memberMissionAdd(body.member_id, body.mission_id);
    return success(result);
  }

  @Patch("{memberMissionId}")
  public async handleCompleteMemberMission(
    @Path() memberMissionId: number,
  ): Promise<ApiResponse<any>> {
    const result = await memberMissionComplete(memberMissionId);
    return success(result);
  }
}
