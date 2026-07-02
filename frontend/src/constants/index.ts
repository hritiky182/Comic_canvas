import type { Genre } from "@/types";

export const APP_NAME = "Panelverse";
export const APP_TAGLINE = "Vertical comics, endlessly scrolling.";

export const GENRES: Genre[] = [
  { id: "1", name: "Romance", slug: "romance" },
  { id: "2", name: "Action", slug: "action" },
  { id: "3", name: "Fantasy", slug: "fantasy" },
  { id: "4", name: "Sci-Fi", slug: "sci-fi" },
  { id: "5", name: "Horror", slug: "horror" },
  { id: "6", name: "Comedy", slug: "comedy" },
  { id: "7", name: "Slice of Life", slug: "slice-of-life" },
  { id: "8", name: "Thriller", slug: "thriller" },
  { id: "9", name: "Drama", slug: "drama" },
  { id: "10", name: "Mystery", slug: "mystery" },
];

export const COMIC_STATUSES = [
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "hiatus", label: "Hiatus" },
] as const;

export const SORT_OPTIONS = [
  { value: "trending", label: "Trending" },
  { value: "popular", label: "Most Popular" },
  { value: "recent", label: "Recently Updated" },
  { value: "rating", label: "Top Rated" },
] as const;