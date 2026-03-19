import { describe, expect, it, vi } from "vitest";
import { appRouter } from "../trpc/router";
import type { TRPCContext } from "../trpc/trpc";
import { createCallerFactory, mapSupabaseError } from "../trpc/trpc";

const createCaller = createCallerFactory(appRouter);

// Build a fluent Supabase query chain mock that resolves `single()` and `rpc()` to `result`.
function mockSupabase(result: { data?: unknown; error?: unknown } = {}) {
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "update", "upsert", "insert", "filter", "order", "limit"]) {
    builder[method] = vi.fn().mockReturnValue(builder);
  }
  builder.single = vi.fn().mockResolvedValue(result);
  return {
    from: vi.fn().mockReturnValue(builder),
    rpc: vi.fn().mockResolvedValue(result),
    auth: {},
  } as unknown as TRPCContext["supabase"];
}

function authedCtx(supabase: TRPCContext["supabase"]): TRPCContext {
  return { supabase, userId: "user-1" };
}

const PROFILE = {
  id: "user-1",
  email: "user@example.com",
  full_name: "Test User",
  avatar_url: null,
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
};

const SUBSCRIPTION = {
  id: "sub-1",
  user_id: "user-1",
  revenuecat_id: "rc-1",
  product_id: "prod-1",
  status: "active",
  expires_at: null,
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
};

describe("protectedProcedure", () => {
  it("rejects unauthenticated calls with UNAUTHORIZED", async () => {
    const caller = createCaller({ supabase: mockSupabase(), userId: null });
    await expect(caller.user.me()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });
});

describe("user.me", () => {
  it("returns the profile row for an authenticated user", async () => {
    const caller = createCaller(authedCtx(mockSupabase({ data: PROFILE, error: null })));
    const result = await caller.user.me();
    expect(result).toEqual(PROFILE);
  });

  it("throws INTERNAL_SERVER_ERROR when Supabase returns a 500 error", async () => {
    const caller = createCaller(
      authedCtx(mockSupabase({ data: null, error: { status: 500, message: "DB error" } })),
    );
    await expect(caller.user.me()).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR" });
  });
});

describe("user.updateProfile", () => {
  it("returns the updated profile row", async () => {
    const updated = { ...PROFILE, full_name: "New Name" };
    const caller = createCaller(authedCtx(mockSupabase({ data: updated, error: null })));
    const result = await caller.user.updateProfile({ fullName: "New Name" });
    expect(result).toEqual(updated);
  });
});

describe("user.deleteAccount", () => {
  it("returns success on successful deletion", async () => {
    const caller = createCaller(authedCtx(mockSupabase({ error: null })));
    const result = await caller.user.deleteAccount();
    expect(result).toEqual({ success: true });
  });
});

describe("payments.getSubscription", () => {
  it("returns the subscription row when one exists", async () => {
    const caller = createCaller(authedCtx(mockSupabase({ data: SUBSCRIPTION, error: null })));
    const result = await caller.payments.getSubscription();
    expect(result).toEqual(SUBSCRIPTION);
  });

  it("returns null when no subscription row exists (PGRST116)", async () => {
    const noRowError = { code: "PGRST116", status: 406, message: "no rows" };
    const caller = createCaller(authedCtx(mockSupabase({ data: null, error: noRowError })));
    const result = await caller.payments.getSubscription();
    expect(result).toBeNull();
  });

  it("throws INTERNAL_SERVER_ERROR on a non-PGRST116 Supabase error", async () => {
    const caller = createCaller(
      authedCtx(mockSupabase({ data: null, error: { status: 500, message: "DB error" } })),
    );
    await expect(caller.payments.getSubscription()).rejects.toMatchObject({
      code: "INTERNAL_SERVER_ERROR",
    });
  });
});

describe("payments.syncSubscription", () => {
  it("upserts and returns the subscription row", async () => {
    const caller = createCaller(authedCtx(mockSupabase({ data: SUBSCRIPTION, error: null })));
    const result = await caller.payments.syncSubscription({
      revenueCatId: "rc-1",
      productId: "prod-1",
      status: "active",
      expiresAt: null,
    });
    expect(result).toEqual(SUBSCRIPTION);
  });
});

describe("mapSupabaseError", () => {
  it("maps status 400 to BAD_REQUEST", () => {
    const err = mapSupabaseError({ status: 400 });
    expect(err.code).toBe("BAD_REQUEST");
  });

  it("maps status 401 to UNAUTHORIZED", () => {
    const err = mapSupabaseError({ status: 401 });
    expect(err.code).toBe("UNAUTHORIZED");
  });

  it("maps status 403 to FORBIDDEN", () => {
    const err = mapSupabaseError({ status: 403 });
    expect(err.code).toBe("FORBIDDEN");
  });

  it("maps status 404 to NOT_FOUND", () => {
    const err = mapSupabaseError({ status: 404 });
    expect(err.code).toBe("NOT_FOUND");
  });

  it("maps status 422 to UNPROCESSABLE_CONTENT", () => {
    const err = mapSupabaseError({ status: 422 });
    expect(err.code).toBe("UNPROCESSABLE_CONTENT");
  });

  it("maps status 429 to TOO_MANY_REQUESTS", () => {
    const err = mapSupabaseError({ status: 429 });
    expect(err.code).toBe("TOO_MANY_REQUESTS");
  });

  it("maps an unmapped numeric status to INTERNAL_SERVER_ERROR", () => {
    const err = mapSupabaseError({ status: 500 });
    expect(err.code).toBe("INTERNAL_SERVER_ERROR");
  });

  it("maps a non-number status to INTERNAL_SERVER_ERROR", () => {
    const err = mapSupabaseError({ status: "400" });
    expect(err.code).toBe("INTERNAL_SERVER_ERROR");
  });

  it("maps null to INTERNAL_SERVER_ERROR", () => {
    const err = mapSupabaseError(null);
    expect(err.code).toBe("INTERNAL_SERVER_ERROR");
  });

  it("maps a plain string to INTERNAL_SERVER_ERROR", () => {
    const err = mapSupabaseError("some error");
    expect(err.code).toBe("INTERNAL_SERVER_ERROR");
  });
});
