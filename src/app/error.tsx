"use client";

import { useEffect } from "react";
import { ErrorDisplay } from "@/components/ui/ErrorDisplay";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <ErrorDisplay
      title="Unexpected Error"
      description="We encountered an error while loading this page. Please try again or return to the homepage."
      onRetry={reset}
    />
  );
}
