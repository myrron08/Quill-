import { afterEach, describe, expect, it } from "vitest";
import { createEmailGenerator } from "@/lib/llm";

const originalProvider = process.env.LLM_PROVIDER;
const originalKey = process.env.OPENAI_API_KEY;

afterEach(() => {
  process.env.LLM_PROVIDER = originalProvider;
  process.env.OPENAI_API_KEY = originalKey;
});

describe("createEmailGenerator", () => {
  it("returns the mock provider by default", () => {
    delete process.env.LLM_PROVIDER;
    expect(createEmailGenerator().provider).toBe("mock");
  });

  it("throws if openai is selected without a key", () => {
    process.env.LLM_PROVIDER = "openai";
    delete process.env.OPENAI_API_KEY;
    expect(() => createEmailGenerator()).toThrow(/OPENAI_API_KEY/);
  });

  it("throws on an unknown provider", () => {
    process.env.LLM_PROVIDER = "gemini";
    expect(() => createEmailGenerator()).toThrow(/Unknown LLM_PROVIDER/);
  });
});
