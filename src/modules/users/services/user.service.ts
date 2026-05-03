import bcrypt from "bcrypt";
import { UserSignUpRequest } from "../dtos/user.dto.js";
import { addUser, getUser } from "../repositories/user.repositories.js";

export const userSignUp = async (data: UserSignUpRequest) => {
  // 비밀번호 해싱
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const joinUserId = await addUser({
    name: data.name,
    email: data.email,
    password: hashedPassword, // 해싱된 비밀번호 저장
    phoneNum: data.phoneNum,
    nickname: data.nickname,
  });

  if (joinUserId === null) {
    throw new Error("이미 존재하는 이메일입니다.");
  }

  const user = await getUser(joinUserId);
  return user;
};
