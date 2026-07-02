import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import type { Comic, Notification, User } from "@/types";

export const userApi = {
  updateProfile: (data: Partial<User>) =>
    apiClient.patch<User>(ENDPOINTS.user.profile, data),
  uploadAvatar: (file: File) => {
    const fd = new FormData();
    fd.append("avatar", file);
    return apiClient.post(ENDPOINTS.user.avatar, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  changePassword: (current: string, next: string) =>
    apiClient.post(ENDPOINTS.user.password, { current, next }),
  library: () => apiClient.get<Comic[]>(ENDPOINTS.user.library),
  history: () => apiClient.get<Comic[]>(ENDPOINTS.user.history),
  notifications: () =>
    apiClient.get<Notification[]>(ENDPOINTS.user.notifications),
};