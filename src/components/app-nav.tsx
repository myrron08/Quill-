"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PublicUser } from "@/lib/types";

export function AppNav({ user }: { user: PublicUser }) {
  const router = useRouter();

  async function logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Still leave the client session even if the network call fails.
    }
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/dashboard" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "px-3")}>
            Dashboard
          </Link>
          <Link href="/pricing" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}>
            Upgrade
          </Link>
          <Link href="/profile" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "px-3")}>
            <span className="sm:hidden">Profile</span>
            <span className="hidden sm:inline">{user.name.split(" ")[0]}</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "px-3")}
          >
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
}
