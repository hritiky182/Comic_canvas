import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import type { Comment } from "@/types";

export const commentApi = {
  listByChapter: (chapterId: string) =>
    apiClient.get<Comment[]>(ENDPOINTS.comments.listByChapter(chapterId)),
  create: (payload: { chapterId: string; parentId?: string; content: string }) =>
    apiClient.post<Comment>(ENDPOINTS.comments.create, payload),
  update: (id: string, content: string) =>
    apiClient.patch<Comment>(ENDPOINTS.comments.update(id), { content }),
  remove: (id: string) => apiClient.delete(ENDPOINTS.comments.delete(id)),
  like: (id: string) => apiClient.post(ENDPOINTS.comments.like(id)),
  report: (id: string) => apiClient.post(ENDPOINTS.comments.report(id)),
};