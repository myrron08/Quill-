import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)}>
      <span className="grid h-9 w-9 place-items-center rounded-2xl bg-ink text-paper shadow-sm transition group-hover:rotate-[-8deg]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 19c4-1 7.5-6.5 14-14-2.5 6-6 11-11 14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M8 20h11"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </span>
      <span className="font-serif text-2xl leading-none tracking-tight text-ink">Quill</span>
    </Link>
  );
}
