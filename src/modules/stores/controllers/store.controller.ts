import { Body, Controller, Get, Post, Path, Query, Route, Tags } from "tsoa";
import { StoreRequest } from "../dtos/store.dto.js";
import { storeAdd, listStoreReviews, listStoreMissions } from "../services/store.service.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

@Route("stores")
@Tags("Stores")
export class StoreController extends Controller {
  @Post()
  public async handleAddStore(
    @Body() body: StoreRequest,
  ): Promise<ApiResponse<any>> {
    const store = await storeAdd(body);
    return success(store);
  }

  @Get("{storeId}/reviews")
  public async handleListStoreReviews(
    @Path() storeId: number,
    @Query() cursor: number = 0,
  ): Promise<ApiResponse<any>> {
    const result = await listStoreReviews(storeId, cursor);
    return success(result);
  }

  @Get("{storeId}/missions")
  public async handleListStoreMissions(
    @Path() storeId: number,
    @Query() cursor: number = 0,
  ): Promise<ApiResponse<any>> {
    const result = await listStoreMissions(storeId, cursor);
    return success(result);
  }
}
