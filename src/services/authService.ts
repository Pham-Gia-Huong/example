import { AuthSession } from "@/models/auth";
import axiosInstance from "@/utils/axiosInstance";

export type LoginParams = {
  email: string;
  password: string;
};

export const authService = {
  login: async (params: LoginParams): Promise<AuthSession> => {
    try {
      const response = await axiosInstance.post<AuthSession>("auth/login", params);
      return response.data;
    } catch (error) {
      console.error("[Auth Service] Login error:", error);
      throw new Error("Something went wrong");
    }
  },
  profile: async () => {
    let response = await axiosInstance.get<AuthSession>("auth/profile");
    return response.data;
  },
};
