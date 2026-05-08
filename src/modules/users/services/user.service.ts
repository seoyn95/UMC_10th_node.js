import { UserSignUpRequest } from "../dtos/user.dto.js";
import { addUser, getUser, getReviewsByMemberId, getMemberMissionsInProgress } from "../repositories/user.repositories.js";

export const userSignUp = async (data: UserSignUpRequest) => {
  const joinUserId = await addUser({
    name: data.name,
    email: data.email,
    gender: data.gender,
    birth: data.birth,
    address: data.address,
    detailAddress: data.detailAddress,
    phoneNumber: data.phoneNumber,
  });

  if (joinUserId === null) {
    throw new Error("이미 존재하는 이메일입니다.");
  }

  return await getUser(joinUserId);
};

export const listMemberReviews = async (memberId: number, cursor: number) => {
  const reviews = await getReviewsByMemberId(memberId, cursor);
  const lastItem = reviews[reviews.length - 1];
  return {
    data: reviews,
    pagination: { cursor: lastItem ? lastItem.id : null },
  };
};

export const listMemberMissions = async (memberId: number, cursor: number) => {
  const missions = await getMemberMissionsInProgress(memberId, cursor);
  const lastItem = missions[missions.length - 1];
  return {
    data: missions,
    pagination: { cursor: lastItem ? lastItem.id : null },
  };
};
