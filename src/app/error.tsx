"use client";

import { ErrorScreen } from "@/components/error-screen";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorScreen
      title="Something broke"
      message={error.message || "Try again."}
      onRetry={retry}
    />
  );
}
