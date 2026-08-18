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
      title="This page hit a snag"
      message={error.message || "An unexpected error occurred. You can try again without leaving Quill."}
      onRetry={retry}
    />
  );
}
