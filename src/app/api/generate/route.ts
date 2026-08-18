import { NextResponse } from "next/server";
import { FREE_DAILY_LIMIT } from "@/lib/constants";
import { createSession, readSession, userFromSession } from "@/lib/auth/session";
import { canGenerate, findUserByEmail, incrementGeneration } from "@/lib/auth/store";
import { apiError, clientErrorMessage, readJsonBody } from "@/lib/http";
import { createEmailGenerator } from "@/lib/llm";
import { formatZodError, generateSchema } from "@/lib/validators";
import type { Plan, SessionPayload, UserRecord } from "@/lib/types";

function mergeRecord(session: SessionPayload, stored: Awaited<ReturnType<typeof findUserByEmail>>): UserRecord {
  if (!stored) return userFromSession(session);

  const plan: Plan = session.plan === "pro" || stored.plan === "pro" ? "pro" : "free";
  const sameDay =
    stored.generationsDate === session.generationsDate && Boolean(session.generationsDate);

  return {
    ...stored,
    plan,
    name: session.name || stored.name,
    generationsToday: sameDay
      ? Math.max(stored.generationsToday, session.generationsToday ?? 0)
      : stored.generationsToday,
  };
}

export async function POST(request: Request) {
  try {
    const session = await readSession();
    if (!session) {
      return apiError("Please log in to generate emails", 401);
    }

    const body = await readJsonBody(request);
    if (!body.ok) {
      return apiError("Send a JSON body with topic, tone, and length", 400);
    }

    const parsed = generateSchema.safeParse(body.data);
    if (!parsed.success) {
      return apiError(formatZodError(parsed.error), 400);
    }

    const stored = await findUserByEmail(session.email);
    const record = mergeRecord(session, stored);
    const access = canGenerate(record, FREE_DAILY_LIMIT);
    if (!access.ok) {
      return NextResponse.json(
        {
          error: "Free plan includes 5 emails per day. Upgrade to Pro for unlimited drafts.",
          remaining: 0,
        },
        { status: 402 },
      );
    }

    const generator = createEmailGenerator();
    const result = await generator.generate(parsed.data);
    const updated = await incrementGeneration(access.user);
    await createSession(updated);

    return NextResponse.json({
      result,
      remaining: updated.plan === "pro" ? null : Math.max(0, FREE_DAILY_LIMIT - updated.generationsToday),
    });
  } catch (error) {
    return apiError(clientErrorMessage(error, "Generation failed"), 500);
  }
}
