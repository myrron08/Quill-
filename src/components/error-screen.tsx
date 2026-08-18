"use client";

import { Button } from "@/components/ui/button";

export function ErrorScreen({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="text-xs tracking-[0.2em] text-copper uppercase">Something went wrong</p>
      <h1 className="mt-3 font-serif text-4xl text-ink">{title}</h1>
      <p className="mt-3 text-muted">{message}</p>
      {onRetry ? (
        <Button className="mt-6" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}
