import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

describe("password hashing", () => {
  it("verifies a matching password", async () => {
    const hash = await hashPassword("demo1234");
    await expect(verifyPassword("demo1234", hash)).resolves.toBe(true);
  });

  it("rejects a wrong password", async () => {
    const hash = await hashPassword("demo1234");
    await expect(verifyPassword("nope", hash)).resolves.toBe(false);
  });
});
