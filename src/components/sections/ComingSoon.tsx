import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import "@/styles/internal.css";

interface ComingSoonProps {
  title: string;
}

export function ComingSoon({ title }: ComingSoonProps) {
  return (
    <section className="system-screen">
      <div className="system-box">
        <p className="system-code" style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)", letterSpacing: "0.08em", color: "var(--brass)" }}>
          COMING SOON
        </p>
        <h1 className="heading-md" style={{ marginTop: "0.85rem", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          {title}
        </h1>
        <p style={{ marginTop: "1rem", color: "var(--ink-muted)", lineHeight: 1.65 }}>
          This page is currently being prepared by {COMPANY.name}. For immediate
          manpower or facility management enquiries, call{" "}
          <a href={COMPANY.phoneHref} style={{ color: "var(--silk)", fontWeight: 600 }}>
            {COMPANY.phones[0]}
          </a>
          .
        </p>
        <div className="system-actions">
          <Link href="/" className="btn-brass">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <a href={COMPANY.phoneHref} className="btn-outline-dark">
            <Phone size={15} aria-hidden="true" />
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
