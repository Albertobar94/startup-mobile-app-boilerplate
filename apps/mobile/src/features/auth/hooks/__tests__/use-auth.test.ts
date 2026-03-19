import { beforeEach, describe, expect, it } from "vitest";
import { createTestSession } from "@/test/factories/session";
import { useAuthStore } from "../../stores/auth-store";

describe("useAuth", () => {
  beforeEach(() => {
    useAuthStore.setState({
      session: null,
      isLoading: false,
    });
  });

  it("returns unauthenticated when no session", () => {
    const state = useAuthStore.getState();
    expect(state.session).toBeNull();
    expect(state.isLoading).toBe(false);
  });

  it("returns session when authenticated", () => {
    const session = createTestSession();
    useAuthStore.setState({ session, isLoading: false });

    const state = useAuthStore.getState();
    expect(state.session).toEqual(session);
    expect(state.session?.user.email).toBe("test@example.com");
  });

  it("clears session on clearSession", () => {
    const session = createTestSession();
    useAuthStore.setState({ session, isLoading: false });

    useAuthStore.getState().clearSession();

    const state = useAuthStore.getState();
    expect(state.session).toBeNull();
  });
});
