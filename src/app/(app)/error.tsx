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
      title="This screen hit a snag"
      message={error.message || "You can retry without losing your account."}
      onRetry={retry}
    />
  );
}
