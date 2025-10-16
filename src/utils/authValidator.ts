import { LoginParams } from "@/services/authService";

export const validateLogin = (params: LoginParams) => {
  if (!params?.email) {
    return "Email is required";
  }
  if (!params?.password) {
    return "password is required";
  }
  return null;
};
