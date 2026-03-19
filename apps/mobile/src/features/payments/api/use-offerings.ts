import { useQuery } from "@tanstack/react-query";
import Purchases from "react-native-purchases";

export function useOfferings() {
  return useQuery({
    queryKey: ["offerings"],
    queryFn: async () => {
      const offerings = await Purchases.getOfferings();
      return offerings.current;
    },
  });
}
