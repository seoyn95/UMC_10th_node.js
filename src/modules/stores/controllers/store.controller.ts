import { Body, Controller, Get, Post, Path, Query, Response, Route, Tags } from "tsoa";
import { StoreRequest } from "../dtos/store.dto.js";
import { storeAdd, listStoreReviews, listStoreMissions } from "../services/store.service.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

@Route("stores")
@Tags("Stores")
export class StoreController extends Controller {
  /**
   * 가게 추가 API
   * @summary 새로운 가게를 등록합니다.
   */
  @Post()
  @Response<ApiResponse<any>>(200, "가게 등록 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 지역 또는 카테고리")
  public async handleAddStore(
    @Body() body: StoreRequest,
  ): Promise<ApiResponse<any>> {
    const store = await storeAdd(body);
    return success(store);
  }

  /**
   * 가게 리뷰 목록 조회 API
   * @summary 특정 가게의 리뷰 목록을 커서 기반 페이지네이션으로 조회합니다.
   */
  @Get("{storeId}/reviews")
  @Response<ApiResponse<any>>(200, "리뷰 목록 조회 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 가게")
  public async handleListStoreReviews(
    @Path() storeId: number,
    /** 마지막으로 조회한 리뷰 ID (첫 요청 시 0) */
    @Query() cursor: number = 0,
  ): Promise<ApiResponse<any>> {
    const result = await listStoreReviews(storeId, cursor);
    return success(result);
  }

  /**
   * 가게 미션 목록 조회 API
   * @summary 특정 가게의 미션 목록을 커서 기반 페이지네이션으로 조회합니다.
   */
  @Get("{storeId}/missions")
  @Response<ApiResponse<any>>(200, "미션 목록 조회 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 가게")
  public async handleListStoreMissions(
    @Path() storeId: number,
    /** 마지막으로 조회한 미션 ID (첫 요청 시 0) */
    @Query() cursor: number = 0,
  ): Promise<ApiResponse<any>> {
    const result = await listStoreMissions(storeId, cursor);
    return success(result);
  }
}
