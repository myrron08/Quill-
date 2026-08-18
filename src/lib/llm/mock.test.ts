import { describe, expect, it } from "vitest";
import { MockEmailGenerator } from "@/lib/llm/mock";

describe("MockEmailGenerator", () => {
  const generator = new MockEmailGenerator();

  it("returns a subject, body, and mock provider", async () => {
    const result = await generator.generate({
      topic: "follow up after the product demo",
      tone: "professional",
      length: "medium",
      recipient: "Sam",
    });

    expect(result.provider).toBe("mock");
    expect(result.subject.toLowerCase()).toContain("demo");
    expect(result.body).toContain("Sam");
    expect(result.body.length).toBeGreaterThan(80);
  });

  it("writes Russian when the topic is in Russian", async () => {
    const result = await generator.generate({
      topic: "напоминание о встрече в четверг",
      tone: "friendly",
      length: "short",
    });

    expect(result.subject).toMatch(/[а-яё]/i);
    expect(result.body).toMatch(/[а-яё]/i);
  });
});
