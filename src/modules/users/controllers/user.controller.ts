import {
  Body,
  Controller,
  Get,
  Middlewares,
  Path,
  Post,
  Query,
  Request,
  Response,
  Route,
  Tags,
} from "tsoa";
import { UserSignUpRequest, UserSignUpResponse } from "../dtos/user.dto.js";
import { userSignUp, listMemberReviews, listMemberMissions } from "../services/user.service.js";
import { authorizeUser } from "../../../common/middlewares/auth.middleware.js";
import { ApiResponse, success } from "../../../common/responses/response.js";
import { Request as ExpressRequest } from "express";

@Route("users")
@Tags("Users")
export class UserController extends Controller {
  /**
   * 회원가입 API
   * @summary 새로운 유저를 등록합니다.
   */
  @Post("signup")
  @Response<ApiResponse<UserSignUpResponse>>(200, "회원가입 성공")
  @Response<ApiResponse<null>>(409, "중복된 이메일 에러")
  public async handleUserSignUp(
    @Body() body: UserSignUpRequest,
  ): Promise<ApiResponse<UserSignUpResponse>> {
    const user = await userSignUp(body);
    return success(user);
  }

  /**
   * 내 리뷰 목록 조회 API
   * @summary 특정 회원이 작성한 리뷰 목록을 커서 기반 페이지네이션으로 조회합니다.
   */
  @Get("{memberId}/reviews")
  @Response<ApiResponse<any>>(200, "리뷰 목록 조회 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 회원")
  public async handleListMemberReviews(
    @Path() memberId: number,
    /** 마지막으로 조회한 리뷰 ID (첫 요청 시 0) */
    @Query() cursor: number = 0,
  ): Promise<ApiResponse<any>> {
    const result = await listMemberReviews(memberId, cursor);
    return success(result);
  }

  /**
   * 내 미션 목록 조회 API
   * @summary 특정 회원의 진행 중인 미션 목록을 커서 기반 페이지네이션으로 조회합니다.
   */
  @Get("{memberId}/missions")
  @Response<ApiResponse<any>>(200, "미션 목록 조회 성공")
  @Response<ApiResponse<null>>(404, "존재하지 않는 회원")
  public async handleListMemberMissions(
    @Path() memberId: number,
    /** 마지막으로 조회한 미션 ID (첫 요청 시 0) */
    @Query() cursor: number = 0,
  ): Promise<ApiResponse<any>> {
    const result = await listMemberMissions(memberId, cursor);
    return success(result);
  }

  @Get("guest")
  public async handleGuestPage(): Promise<String> {
    return `
            <h1>게스트 페이지</h1>
            <p>이 페이지는 로그인이 필요 없습니다.</p>
            <ul>
                <li><a href="/api/v1/users/mypage">마이페이지 (로그인 필요)</a></li>
            </ul>
        `;
  }

  @Get("login")
  public async handleLoginPage(): Promise<String> {
    return "<h1>로그인 페이지</h1><p>로그인이 필요한 페이지에서 튕겨나오면 여기로 옵니다.</p>";
  }

  @Get("mypage")
  @Middlewares(authorizeUser())
  public async handleMypage(@Request() req: ExpressRequest): Promise<String> {
    return `
            <h1>마이페이지</h1>
            <p>환영합니다, ${req.cookies.username}님!</p>
            <p>이 페이지는 로그인한 사람만 볼 수 있습니다.</p>
        `;
  }

  @Get("set-login")
  public async handleSetLogin(@Request() req: ExpressRequest): Promise<String> {
    req.res!.cookie("username", "UMC10th", { maxAge: 3600000 });
    return '로그인 쿠키(username=UMC10th) 생성 완료! <a href="/api/v1/users/mypage">마이페이지로 이동</a>';
  }

  @Get("set-logout")
  public async handleSetLogout(
    @Request() req: ExpressRequest,
  ): Promise<String> {
    req.res!.clearCookie("username");
    return '로그아웃 완료 (쿠키 삭제). <a href="/api/v1/users/guest">메인으로</a>';
  }
}
