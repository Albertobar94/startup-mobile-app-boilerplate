import { describe, expect, it } from "vitest";
import { generateId, generateShortId } from "../id";

describe("ID generation", () => {
  describe("generateId", () => {
    it("generates a string of default length", () => {
      const id = generateId();
      expect(id).toHaveLength(21);
    });

    it("generates unique IDs", () => {
      const ids = new Set(Array.from({ length: 100 }, () => generateId()));
      expect(ids.size).toBe(100);
    });

    it("accepts custom size", () => {
      const id = generateId(10);
      expect(id).toHaveLength(10);
    });
  });

  describe("generateShortId", () => {
    it("generates a 12-character string", () => {
      const id = generateShortId();
      expect(id).toHaveLength(12);
    });
  });
});
