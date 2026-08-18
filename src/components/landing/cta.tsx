import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Cta() {
  return (
    <section className="px-4 pb-20 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[32px] bg-ink px-6 py-10 text-paper sm:flex-row sm:items-center sm:px-10">
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl">Your next email is one prompt away.</h2>
          <p className="mt-3 max-w-xl text-paper/70">
            Create an account in under a minute, or jump in with the demo login.
          </p>
        </div>
        <Link href="/register" className={cn(buttonVariants({ variant: "copper", size: "lg" }), "shrink-0")}>
          Generate your first email
        </Link>
      </div>
    </section>
  );
}
