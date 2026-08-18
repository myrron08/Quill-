"use client";

import "./globals.css";
import { ErrorScreen } from "@/components/error-screen";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-ink">
        <ErrorScreen
          title="Quill could not load"
          message={error.message || "Try again. If it keeps happening, refresh the page."}
          onRetry={retry}
        />
      </body>
    </html>
  );
}
