import { useRouter } from "expo-router";
import { useSubscriptionStatus } from "../api/use-subscription-status";

export function usePaywall() {
  const router = useRouter();
  const { data } = useSubscriptionStatus();

  function requirePro(callback?: () => void): void {
    if (data?.isPro) {
      callback?.();
      return;
    }
    router.push("/(app)/settings/subscription");
  }

  return {
    isPro: data?.isPro ?? false,
    requirePro,
  };
}
