import { useQuery } from "@tanstack/react-query";
import Purchases from "react-native-purchases";

export function useSubscriptionStatus() {
  return useQuery({
    queryKey: ["subscription-status"],
    queryFn: async () => {
      const customerInfo = await Purchases.getCustomerInfo();
      const activeEntitlements = customerInfo.entitlements.active;
      const isPro = "pro" in activeEntitlements;

      return {
        isPro,
        customerInfo,
        activeEntitlements,
      };
    },
  });
}
