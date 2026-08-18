"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, LoaderCircle, Sparkles } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FREE_DAILY_LIMIT, LENGTHS, TONES } from "@/lib/constants";
import { readResponseJson } from "@/lib/utils";
import type { GeneratedEmail, PublicUser } from "@/lib/types";

type HistoryItem = GeneratedEmail & { topic: string; createdAt: string };

const HISTORY_KEY = "quill_history";

export function GeneratorForm({ user }: { user: PublicUser }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [copied, setCopied] = useState<"subject" | "body" | null>(null);
  const [result, setResult] = useState<GeneratedEmail | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [remaining, setRemaining] = useState(
    user.plan === "pro" ? null : Math.max(0, FREE_DAILY_LIMIT - user.generationsToday),
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      // Restore client-only draft history after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is not available during SSR
      if (raw) setHistory(JSON.parse(raw) as HistoryItem[]);
    } catch {
      setHistory([]);
    }
  }, []);

  const limitReached = remaining === 0;

  async function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: data.topic,
          tone: data.tone,
          length: data.length,
          recipient: data.recipient || undefined,
          extra: data.extra || undefined,
        }),
      });
      const json = await readResponseJson<{
        error?: string;
        remaining?: number | null;
        result?: GeneratedEmail;
      }>(response);
      if (!json || !response.ok || !json.result) {
        throw new Error(json?.error ?? "Generation failed");
      }
      setResult(json.result);
      if ("remaining" in json) setRemaining(json.remaining ?? null);
      const item: HistoryItem = {
        ...json.result,
        topic: String(data.topic),
        createdAt: new Date().toISOString(),
      };
      const next = [item, ...history].slice(0, 8);
      setHistory(next);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        // Private browsing can block storage; the current session still works.
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate the email");
    } finally {
      setPending(false);
    }
  }

  async function copy(kind: "subject" | "body", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1400);
    } catch {
      setError("Could not copy. Select the text and copy it manually.");
    }
  }

  const usageLabel = useMemo(() => {
    if (user.plan === "pro") return "Pro · unlimited";
    return `${remaining ?? 0} free generations left today`;
  }, [remaining, user.plan]);

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <Card className="p-5 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl text-ink">Compose</h1>
            <p className="mt-1 text-sm text-muted">{usageLabel}</p>
          </div>
          {user.plan === "free" ? (
            <Link href="/pricing" className="text-sm text-copper underline">
              Upgrade
            </Link>
          ) : (
            <Badge className="border-sage/20 bg-sage/10 text-sage">Pro</Badge>
          )}
        </div>

        {error ? <Alert tone="error" className="mb-4">{error}</Alert> : null}
        {limitReached ? (
          <Alert tone="info" className="mb-4">
            Free plan limit reached.{" "}
            <Link href="/pricing" className="underline">
              Upgrade to Pro
            </Link>{" "}
            for unlimited drafts.
          </Alert>
        ) : null}

        <form onSubmit={generate} className="space-y-4">
          <div>
            <Label htmlFor="topic">Email topic</Label>
            <Input
              id="topic"
              name="topic"
              required
              placeholder="Follow up after yesterday’s demo"
              disabled={pending || limitReached}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="tone">Tone</Label>
              <Select id="tone" name="tone" defaultValue="professional" disabled={pending || limitReached}>
                {TONES.map((tone) => (
                  <option key={tone.value} value={tone.value}>
                    {tone.label}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="length">Length</Label>
              <Select id="length" name="length" defaultValue="medium" disabled={pending || limitReached}>
                {LENGTHS.map((length) => (
                  <option key={length.value} value={length.value}>
                    {length.label} · {length.hint}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="recipient">Recipient name (optional)</Label>
            <Input id="recipient" name="recipient" placeholder="Sam" disabled={pending || limitReached} />
          </div>
          <div>
            <Label htmlFor="extra">Extra context (optional)</Label>
            <Textarea
              id="extra"
              name="extra"
              placeholder="We promised a revised quote by Friday."
              disabled={pending || limitReached}
            />
          </div>
          <Button type="submit" className="w-full" disabled={pending || limitReached}>
            {pending ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate
              </>
            )}
          </Button>
        </form>
      </Card>

      <Card className="flex min-h-[420px] flex-col p-5 sm:p-6">
        {!result ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="font-serif text-3xl text-ink">Your draft will land here</p>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Add a topic, choose a tone, and press Generate. Subject and body appear together.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-serif text-2xl text-ink">Result</h2>
              <Badge>Provider: {result.provider}</Badge>
            </div>
            <div className="mb-4 rounded-2xl bg-paper-2/80 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs tracking-wide text-muted uppercase">Subject</p>
                <button
                  type="button"
                  className="text-muted hover:text-ink"
                  onClick={() => copy("subject", result.subject)}
                  aria-label="Copy subject"
                >
                  {copied === "subject" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <p className="font-medium text-ink">{result.subject}</p>
            </div>
            <div className="relative flex-1 rounded-2xl bg-white p-4">
              <button
                type="button"
                className="absolute top-4 right-4 text-muted hover:text-ink"
                onClick={() => copy("body", result.body)}
                aria-label="Copy body"
              >
                {copied === "body" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
              <pre className="font-sans text-sm leading-7 whitespace-pre-wrap text-ink/90">{result.body}</pre>
            </div>
          </div>
        )}
      </Card>

      {history.length > 0 ? (
        <div className="lg:col-span-2">
          <h2 className="mb-3 font-serif text-2xl text-ink">Recent drafts</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {history.map((item) => (
              <button
                key={item.createdAt + item.subject}
                type="button"
                onClick={() => setResult(item)}
                className="rounded-3xl border border-line bg-white/60 p-4 text-left transition hover:border-sage/40"
              >
                <p className="text-sm font-medium text-ink">{item.subject}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{item.topic}</p>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
