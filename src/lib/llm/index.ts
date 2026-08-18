import { MockEmailGenerator } from "@/lib/llm/mock";
import { OpenAIEmailGenerator } from "@/lib/llm/openai";
import type { EmailGenerator } from "@/lib/llm/types";

export function createEmailGenerator(): EmailGenerator {
  const provider = (process.env.LLM_PROVIDER ?? "mock").toLowerCase();

  if (provider === "mock" || provider === "") {
    return new MockEmailGenerator();
  }

  if (provider === "openai") {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error(
        "LLM_PROVIDER is openai, but OPENAI_API_KEY is missing. Set the key or switch back to mock.",
      );
    }
    return new OpenAIEmailGenerator();
  }

  throw new Error(`Unknown LLM_PROVIDER "${provider}". Use mock or openai.`);
}

export type { EmailGenerator } from "@/lib/llm/types";
