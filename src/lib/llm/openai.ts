import type { GenerateInput, GeneratedEmail } from "@/lib/types";
import type { EmailGenerator } from "@/lib/llm/types";

const SYSTEM_PROMPT = `You are Quill, an expert email copywriter.
Write a complete email for the user.
Return JSON only: {"subject": string, "body": string}.
Rules:
- Match the requested tone and length.
- If the topic is in Russian, write the email in Russian. Otherwise use the language of the topic.
- Body must include a greeting, 1-4 paragraphs, and a sign-off.
- Do not use markdown.
- Do not invent facts the user did not provide.`;

function lengthHint(length: GenerateInput["length"]) {
  if (length === "short") return "about 70-90 words";
  if (length === "long") return "about 250-320 words";
  return "about 140-180 words";
}

export class OpenAIEmailGenerator implements EmailGenerator {
  readonly provider = "openai";

  async generate(input: GenerateInput): Promise<GeneratedEmail> {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured");
    }

    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
    const userPrompt = [
      `Topic: ${input.topic}`,
      `Tone: ${input.tone}`,
      `Length: ${input.length} (${lengthHint(input.length)})`,
      input.recipient ? `Recipient: ${input.recipient}` : null,
      input.extra ? `Extra context: ${input.extra}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error("The AI provider is unavailable right now");
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error("The model returned an empty response");
    }

    let parsed: { subject?: string; body?: string };
    try {
      parsed = JSON.parse(content) as { subject?: string; body?: string };
    } catch {
      throw new Error("The model returned invalid JSON");
    }
    if (!parsed.subject || !parsed.body) {
      throw new Error("The model response was missing subject or body");
    }

    return {
      subject: parsed.subject,
      body: parsed.body,
      provider: this.provider,
    };
  }
}
