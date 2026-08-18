import { NextResponse } from "next/server";

export async function readJsonBody(request: Request) {
  try {
    return { ok: true as const, data: await request.json() };
  } catch {
    return { ok: false as const };
  }
}

export function apiError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export function clientErrorMessage(error: unknown, fallback: string) {
  if (!(error instanceof Error)) return fallback;
  const message = error.message;
  if (/openai|anthropic|api key|fetch failed|econnrefused/i.test(message)) {
    return "The AI provider is unavailable right now. Try again, or set LLM_PROVIDER=mock.";
  }
  return message || fallback;
}
