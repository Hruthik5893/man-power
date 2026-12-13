"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import "@/styles/internal.css";

interface ErrorDisplayProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorDisplay({
  title = "Something went wrong",
  description = "We encountered an unexpected error while loading this page. Please try again or return home.",
  onRetry,
}: ErrorDisplayProps) {
  return (
    <section className="system-screen">
      <div className="system-box">
        <h1 className="heading-md">{title}</h1>
        <p style={{ marginTop: "0.75rem", color: "var(--ink-muted)" }}>
          {description}
        </p>
        <div className="system-actions">
          {onRetry ? (
            <button type="button" onClick={onRetry} className="btn-brass">
              <RotateCcw size={15} aria-hidden="true" />
              Try Again
            </button>
          ) : null}
          <Link href="/" className="btn-outline-dark">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
