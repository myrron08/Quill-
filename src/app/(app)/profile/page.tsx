import Link from "next/link";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth/session";
import { FREE_DAILY_LIMIT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const remaining =
    user.plan === "pro" ? "Unlimited" : `${Math.max(0, FREE_DAILY_LIMIT - user.generationsToday)} left today`;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-4xl text-ink">Profile</h1>
      <p className="mt-2 text-muted">A small account page with plan, usage, and a way out.</p>
      <Card className="mt-6 space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs tracking-wide text-muted uppercase">Name</p>
            <p className="mt-1 text-lg font-medium">{user.name}</p>
          </div>
          <Badge className={user.plan === "pro" ? "border-sage/20 bg-sage/10 text-sage" : ""}>
            {user.plan === "pro" ? "Pro" : "Free"}
          </Badge>
        </div>
        <div>
          <p className="text-xs tracking-wide text-muted uppercase">Email</p>
          <p className="mt-1">{user.email}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs tracking-wide text-muted uppercase">Member since</p>
            <p className="mt-1">{new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-xs tracking-wide text-muted uppercase">Usage</p>
            <p className="mt-1">{remaining}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          {user.plan === "free" ? (
            <Link href="/pricing" className={cn(buttonVariants())}>
              Upgrade
            </Link>
          ) : (
            <Link href="/dashboard" className={cn(buttonVariants())}>
              Back to dashboard
            </Link>
          )}
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            Home
          </Link>
        </div>
      </Card>
    </div>
  );
}
