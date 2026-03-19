import * as Sentry from "@sentry/react-native";
import { env } from "@/config/env";

export function initSentry(): void {
  if (!env.EXPO_PUBLIC_SENTRY_DSN) {
    return;
  }

  Sentry.init({
    dsn: env.EXPO_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0,
    enableAutoSessionTracking: true,
    attachScreenshot: true,
  });
}
