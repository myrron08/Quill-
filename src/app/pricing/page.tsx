import Link from "next/link";
import { Check } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth/session";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pricing" };

const freePerks = ["5 emails per day", "All tones and lengths", "Draft history in the browser", "Mock or OpenAI backend"];
const proPerks = ["Unlimited generations", "Priority-feeling checkout flow", "Pro badge on profile", "Same swap-ready model layer"];

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ upgraded?: string }>;
}) {
  const user = await getCurrentUser();
  const { upgraded } = await searchParams;
  const isPro = user?.plan === "pro";

  return (
    <>
      <SiteHeader user={user} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6">
        {upgraded ? (
          <p className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            You are on Pro. Unlimited drafts are unlocked.
          </p>
        ) : null}
        <p className="text-xs tracking-[0.2em] text-copper uppercase">Pricing</p>
        <h1 className="mt-3 max-w-2xl font-serif text-5xl text-ink">Simple plans for people who write a lot of mail.</h1>
        <p className="mt-4 max-w-xl text-muted">
          Stripe is not required for this MVP. Upgrade still runs a realistic checkout so the premium path is obvious.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card className="p-7">
            <p className="text-sm text-muted">Free</p>
            <p className="mt-2 font-serif text-5xl text-ink">$0</p>
            <ul className="mt-6 space-y-3 text-sm text-ink/80">
              {freePerks.map((perk) => (
                <li key={perk} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-sage" />
                  {perk}
                </li>
              ))}
            </ul>
            <Link href={user ? "/dashboard" : "/register"} className={cn(buttonVariants({ variant: "outline" }), "mt-8 w-full")}>
              {user ? "Go to dashboard" : "Start free"}
            </Link>
          </Card>
          <Card className="border-sage/30 p-7">
            <p className="text-sm text-sage">Pro</p>
            <p className="mt-2 font-serif text-5xl text-ink">
              $12<span className="text-lg text-muted"> / mo</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink/80">
              {proPerks.map((perk) => (
                <li key={perk} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-sage" />
                  {perk}
                </li>
              ))}
            </ul>
            {isPro ? (
              <Link href="/dashboard" className={cn(buttonVariants(), "mt-8 w-full")}>
                You are Pro — write now
              </Link>
            ) : (
              <Link
                href={user ? "/pricing/checkout" : "/login?next=/pricing/checkout"}
                className={cn(buttonVariants({ variant: "copper" }), "mt-8 w-full")}
              >
                Upgrade
              </Link>
            )}
          </Card>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
