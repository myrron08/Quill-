import { describe, expect, it } from "vitest";
import { safePath } from "@/lib/utils";

describe("safePath", () => {
  it("allows in-app relative paths", () => {
    expect(safePath("/dashboard")).toBe("/dashboard");
    expect(safePath("/pricing/checkout")).toBe("/pricing/checkout");
  });

  it("rejects open redirects", () => {
    expect(safePath("https://evil.example")).toBe("/dashboard");
    expect(safePath("//evil.example")).toBe("/dashboard");
    expect(safePath("\\evil")).toBe("/dashboard");
    expect(safePath(undefined)).toBe("/dashboard");
  });
});
