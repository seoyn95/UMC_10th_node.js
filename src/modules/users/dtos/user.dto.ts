export interface UserSignUpRequest {
  name: string;
  email: string;
  gender: string;
  birth: Date;
  address: string;
  detailAddress?: string;
  phoneNumber: string;
}

export const bodyToUser = (body: UserSignUpRequest): UserSignUpRequest => {
  return {
    name: body.name,
    email: body.email,
    gender: body.gender,
    birth: new Date(body.birth),
    address: body.address,
    detailAddress: body.detailAddress,
    phoneNumber: body.phoneNumber,
  };
};

export interface UserSignUpResponse {
  email: string;
  name: string;
  preferCategory: string[];
}

export const responseFromUser = (data: { user: any; preferences: any[] }): UserSignUpResponse => {
  const preferCategory = data.preferences.map((p) => p.foodCategory.name);
  return {
    email: data.user.email,
    name: data.user.name,
    preferCategory,
  };
};
