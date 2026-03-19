import { Platform } from "react-native";
import Purchases from "react-native-purchases";
import { env } from "@/config/env";

export function initRevenueCat(userId?: string): void {
  const apiKey =
    Platform.OS === "ios"
      ? env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS
      : env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID;

  if (!apiKey) {
    return;
  }

  Purchases.configure({ apiKey, appUserID: userId });
}
