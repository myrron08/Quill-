"use client";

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
      <body className="min-h-screen bg-[#f4efe6] text-[#161412]">
        <ErrorScreen
          title="Quill could not load"
          message={error.message || "A top-level error stopped the app. Retry to recover."}
          onRetry={retry}
        />
      </body>
    </html>
  );
}
