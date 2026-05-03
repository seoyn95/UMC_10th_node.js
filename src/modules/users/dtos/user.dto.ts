// 1. 회원가입 요청 데이터의 설계도
export interface UserSignUpRequest {
  name: string;
  email: string;
  password: string;
  phoneNum: string;
  nickname: string;
}

// 2. 요청받은 데이터를 우리 시스템에 맞는 데이터로 변환
export const bodyToUser = (body: UserSignUpRequest): UserSignUpRequest => {
  return {
    name: body.name,
    email: body.email,
    password: body.password,
    phoneNum: body.phoneNum,
    nickname: body.nickname,
  };
};

// 3. DB에서 가져온 user 데이터를 응답 형식으로 변환
export const responseFromUser = (user: any) => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phoneNum: user.phoneNum,
    nickname: user.nickname,
    createdAt: user.createdAt,
  };
};