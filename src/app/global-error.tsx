"use client";

import { ErrorDisplay } from "@/components/ui/ErrorDisplay";
import "@/styles/tokens.css";
import "@/styles/reset.css";
import "@/styles/layout.css";
import "@/styles/internal.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body>
        <ErrorDisplay
          title="Application Error"
          description="A critical error occurred. Please reload or try again."
          onRetry={reset}
        />
      </body>
    </html>
  );
}
