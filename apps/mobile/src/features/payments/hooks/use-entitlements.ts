import { useSubscriptionStatus } from "../api/use-subscription-status";

export function useEntitlements() {
  const { data, isLoading } = useSubscriptionStatus();

  return {
    isPro: data?.isPro ?? false,
    isLoading,
    activeEntitlements: data?.activeEntitlements ?? {},
  };
}
