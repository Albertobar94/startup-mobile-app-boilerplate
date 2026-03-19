import PostHog from "posthog-react-native";
import { env } from "@/config/env";

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, unknown>;
}

class Analytics {
  private client: PostHog | null = null;

  async init(): Promise<void> {
    if (!env.EXPO_PUBLIC_POSTHOG_API_KEY) {
      return;
    }
    const client = new PostHog(env.EXPO_PUBLIC_POSTHOG_API_KEY, {
      host: env.EXPO_PUBLIC_POSTHOG_HOST || undefined,
    });
    await client.ready;
    this.client = client;
  }

  track({ name, properties }: AnalyticsEvent): void {
    if (!this.client) {
      return;
    }
    // Properties are asserted to JSON-serializable values; analytics callers are responsible for JSON-safe data.
    this.client.capture(name, properties as Parameters<PostHog["capture"]>[1]);
  }

  identify(userId: string, traits?: Record<string, unknown>): void {
    if (!this.client) {
      return;
    }
    // Traits are asserted to JSON-serializable values; analytics callers are responsible for JSON-safe data.
    this.client.identify(userId, traits as Parameters<PostHog["identify"]>[1]);
  }

  reset(): void {
    if (!this.client) {
      return;
    }
    this.client.reset();
  }
}

export const analytics = new Analytics();
