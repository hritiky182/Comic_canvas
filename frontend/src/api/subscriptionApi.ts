import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import type { Plan, SubscriptionTier } from "@/types";

export const subscriptionApi = {
  plans: () => apiClient.get<Plan[]>(ENDPOINTS.subscription.plans),
  current: () => apiClient.get(ENDPOINTS.subscription.current),
  upgrade: (tier: SubscriptionTier) =>
    apiClient.post(ENDPOINTS.subscription.upgrade, { tier }),
  cancel: () => apiClient.post(ENDPOINTS.subscription.cancel),
};