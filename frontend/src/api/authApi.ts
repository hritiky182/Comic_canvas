import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import type { User } from "@/types";

export interface LoginPayload { email: string; password: string }
export interface RegisterPayload { username: string; email: string; password: string }

export const authApi = {
  login: (data: LoginPayload) =>
    apiClient.post<{ user: User; token: string }>(ENDPOINTS.auth.login, data),
  register: (data: RegisterPayload) =>
    apiClient.post<{ user: User; token: string }>(ENDPOINTS.auth.register, data),
  logout: () => apiClient.post(ENDPOINTS.auth.logout),
  me: () => apiClient.get<User>(ENDPOINTS.auth.me),
  forgotPassword: (email: string) =>
    apiClient.post(ENDPOINTS.auth.forgotPassword, { email }),
  resetPassword: (token: string, password: string) =>
    apiClient.post(ENDPOINTS.auth.resetPassword, { token, password }),
};