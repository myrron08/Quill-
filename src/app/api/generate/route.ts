import { NextResponse } from "next/server";
import { FREE_DAILY_LIMIT } from "@/lib/constants";
import { createSession, readSession } from "@/lib/auth/session";
import { canGenerate, findUserByEmail, incrementGeneration } from "@/lib/auth/store";
import { createEmailGenerator } from "@/lib/llm";
import { formatZodError, generateSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const session = await readSession();
    if (!session) {
      return NextResponse.json({ error: "Please log in to generate emails" }, { status: 401 });
    }

    const parsed = generateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: formatZodError(parsed.error) }, { status: 400 });
    }

    const record = await findUserByEmail(session.email);
    if (!record) {
      return NextResponse.json({ error: "Account not found. Please log in again." }, { status: 401 });
    }

    const access = canGenerate({ ...record, plan: session.plan ?? record.plan }, FREE_DAILY_LIMIT);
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
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
