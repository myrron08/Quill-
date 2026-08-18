"use client";

import { ErrorScreen } from "@/components/error-screen";

export default function AppError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorScreen
      title="Something broke"
      message={error.message || "Try again. Your account is fine."}
      onRetry={retry}
    />
  );
}
