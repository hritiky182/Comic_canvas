export type UserRole = "reader" | "creator" | "admin";

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  subscription: SubscriptionTier;
  createdAt: string;
}

export type SubscriptionTier = "free" | "premium_monthly" | "premium_annual";

export type ComicStatus = "ongoing" | "completed" | "hiatus";

export interface Genre {
  id: string;
  name: string;
  slug: string;
}

export interface Comic {
  id: string;
  slug: string;
  title: string;
  author: string;
  authorId: string;
  description: string;
  coverUrl: string;
  bannerUrl: string;
  genres: string[];
  tags: string[];
  status: ComicStatus;
  totalChapters: number;
  views: number;
  likes: number;
  rating: number;
  isPremium?: boolean;
  updatedAt: string;
  createdAt: string;
}

export interface Chapter {
  id: string;
  comicId: string;
  number: number;
  title: string;
  thumbnailUrl?: string;
  pages: string[];
  isPremium: boolean;
  isDraft: boolean;
  views: number;
  likes: number;
  publishedAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  likes: number;
  liked?: boolean;
  replies?: Comment[];
  createdAt: string;
  parentId?: string;
}

export interface Notification {
  id: string;
  type: "new_chapter" | "comment_reply" | "subscription_expiry" | "comic_update";
  title: string;
  body: string;
  read: boolean;
  href?: string;
  createdAt: string;
}

export interface PlanFeature {
  label: string;
  included: boolean;
}

export interface Plan {
  id: SubscriptionTier;
  name: string;
  price: number;
  period: "forever" | "month" | "year";
  highlighted?: boolean;
  description: string;
  features: PlanFeature[];
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
