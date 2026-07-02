import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import type { Chapter } from "@/types";

export const chapterApi = {
  listByComic: (comicId: string) =>
    apiClient.get<Chapter[]>(ENDPOINTS.chapters.listByComic(comicId)),
  byId: (id: string) => apiClient.get<Chapter>(ENDPOINTS.chapters.byId(id)),
  like: (id: string) => apiClient.post(ENDPOINTS.chapters.like(id)),
};