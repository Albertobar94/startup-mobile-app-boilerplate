import { describe, expect, it } from "vitest";

describe("SignInForm", () => {
  it("should exist as a module", async () => {
    // Basic smoke test — full component tests need RNTL setup
    const mod = await import("../../components/sign-in-form");
    expect(mod.SignInForm).toBeDefined();
  });
});
