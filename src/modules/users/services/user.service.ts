import { UserSignUpRequest, UserSignUpResponse } from "../dtos/user.dto.js";
import {
  addUser,
  getUser,
  getUserPreferencesByUserId,
  setPreference,
  getReviewsByMemberId,
  getMemberMissionsInProgress,
} from "../repositories/user.repositories.js";
import { DuplicateUserEmailError } from "../../../common/errors/error.js";

export const userSignUp = async (
  data: UserSignUpRequest,
): Promise<UserSignUpResponse> => {
  const joinUserId = await addUser({
    email: data.email,
    name: data.name,
    gender: data.gender,
    birth: new Date(data.birth),
    address: data.address,
    detailAddress: data.detailAddress,
    phoneNumber: data.phoneNumber,
  });

  if (joinUserId === null) {
    throw new DuplicateUserEmailError("이미 존재하는 이메일입니다.", data);
  }

  for (const preference of data.preferences ?? []) {
    await setPreference(joinUserId, preference);
  }

  const user = await getUser(joinUserId);
  const userId = user!.id;
  const preferences = (await getUserPreferencesByUserId(joinUserId)).map(
    (obj) => obj.foodCategory.name,
  );

  return {
    userId,
    preferences,
  };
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
