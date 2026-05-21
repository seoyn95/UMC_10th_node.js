// 요청 DTO
export interface UserSignUpRequest {
  /** 유저 이메일 (로그인 시 사용) */
  email: string;
  /** 유저 이름 */
  name: string;
  /** 유저 성별 */
  gender: string;
  /** 유저 생년월일 */
  birth: Date;
  /** 주소 */
  address?: string;
  /** 상세 주소 */
  detailAddress?: string;
  /** 전화번호 */
  phoneNumber: string;
  /** 선호 카테고리 ID 배열 (예: [1, 2]) */
  preferences?: number[];
}

// 응답 DTO
export interface UserSignUpResponse {
  userId: number;
  preferences: string[];
}
