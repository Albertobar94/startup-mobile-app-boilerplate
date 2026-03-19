import type { Session } from "@repo/types";
import { createTestUser } from "./user";

export function createTestSession(overrides: Partial<Session> = {}): Session {
  return {
    accessToken: "test-access-token",
    refreshToken: "test-refresh-token",
    expiresAt: Date.now() + 3600000,
    user: createTestUser(),
    ...overrides,
  };
}
