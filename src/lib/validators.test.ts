import { describe, expect, it } from "vitest";
import { formatZodError, generateSchema, registerSchema } from "@/lib/validators";

describe("validators", () => {
  it("accepts a valid generation payload", () => {
    const parsed = generateSchema.safeParse({
      topic: "Request a refund for last week's invoice",
      tone: "professional",
      length: "short",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects a topic that is too short", () => {
    const parsed = generateSchema.safeParse({
      topic: "Hi",
      tone: "friendly",
      length: "medium",
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(formatZodError(parsed.error)).toMatch(/about/i);
    }
  });

  it("rejects a short password on register", () => {
    const parsed = registerSchema.safeParse({
      name: "Ada",
      email: "ada@example.com",
      password: "123",
    });
    expect(parsed.success).toBe(false);
  });
});
