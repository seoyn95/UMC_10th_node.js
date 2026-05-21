import { Body, Controller, Patch, Post, Path, Response, Route, Tags } from "tsoa";
import { MissionRequest, MemberMissionRequest } from "../dtos/mission.dto.js";
import { missionAdd, memberMissionAdd, memberMissionComplete } from "../services/mission.service.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

@Route("missions")
@Tags("Missions")
export class MissionController extends Controller {
  /**
   * 미션 추가 API
   * @summary 특정 가게에 새로운 미션을 등록합니다.
   */
  @Post()
  @Response<ApiResponse<any>>(200, "미션 등록 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 가게")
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
  /**
   * 미션 도전 API
   * @summary 회원이 특정 미션에 도전합니다.
   */
  @Post()
  @Response<ApiResponse<any>>(200, "미션 도전 성공")
  @Response<ApiResponse<null>>(409, "이미 도전 중인 미션")
  public async handleAddMemberMission(
    @Body() body: MemberMissionRequest,
  ): Promise<ApiResponse<any>> {
    const result = await memberMissionAdd(body.member_id, body.mission_id);
    return success(result);
  }

  /**
   * 미션 완료 처리 API
   * @summary 진행 중인 미션을 완료 상태로 변경합니다.
   */
  @Patch("{memberMissionId}")
  @Response<ApiResponse<any>>(200, "미션 완료 처리 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 미션")
  @Response<ApiResponse<null>>(409, "이미 완료된 미션")
  public async handleCompleteMemberMission(
    @Path() memberMissionId: number,
  ): Promise<ApiResponse<any>> {
    const result = await memberMissionComplete(memberMissionId);
    return success(result);
  }
}
