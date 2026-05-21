import { Body, Controller, Post, Route, Tags } from "tsoa";
import { ReviewRequest } from "../dtos/review.dto.js";
import { reviewAdd } from "../services/review.service.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

@Route("reviews")
@Tags("Reviews")
export class ReviewController extends Controller {
  @Post()
  public async handleAddReview(
    @Body() body: ReviewRequest,
  ): Promise<ApiResponse<any>> {
    const review = await reviewAdd(body);
    return success(review);
  }
}
