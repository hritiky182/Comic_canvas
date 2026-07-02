import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import type { Comic, Paginated } from "@/types";

export interface ComicQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  genre?: string;
  status?: string;
  sort?: "trending" | "popular" | "recent" | "rating";
}

export const comicApi = {
  list: (params: ComicQuery = {}) =>
    apiClient.get<Paginated<Comic>>(ENDPOINTS.comics.list, { params }),
  trending: () => apiClient.get<Comic[]>(ENDPOINTS.comics.trending),
  popular: () => apiClient.get<Comic[]>(ENDPOINTS.comics.popular),
  recent: () => apiClient.get<Comic[]>(ENDPOINTS.comics.recent),
  recommended: () => apiClient.get<Comic[]>(ENDPOINTS.comics.recommended),
  byId: (id: string) => apiClient.get<Comic>(ENDPOINTS.comics.byId(id)),
  like: (id: string) => apiClient.post(ENDPOINTS.comics.like(id)),
  subscribe: (id: string) => apiClient.post(ENDPOINTS.comics.subscribe(id)),
  save: (id: string) => apiClient.post(ENDPOINTS.comics.save(id)),
};