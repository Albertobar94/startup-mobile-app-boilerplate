import { describe, expect, it } from "vitest";
import { err, isErr, isOk, ok } from "../result";

describe("Result utilities", () => {
  describe("ok", () => {
    it("creates a success result", () => {
      const result = ok(42);
      expect(result).toEqual({ ok: true, value: 42 });
    });
  });

  describe("err", () => {
    it("creates an error result", () => {
      const result = err("something went wrong");
      expect(result).toEqual({ ok: false, error: "something went wrong" });
    });
  });

  describe("isOk", () => {
    it("returns true for success results", () => {
      expect(isOk(ok("value"))).toBe(true);
    });

    it("returns false for error results", () => {
      expect(isOk(err("error"))).toBe(false);
    });
  });

  describe("isErr", () => {
    it("returns true for error results", () => {
      expect(isErr(err("error"))).toBe(true);
    });

    it("returns false for success results", () => {
      expect(isErr(ok("value"))).toBe(false);
    });
  });
});
