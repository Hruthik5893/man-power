import { ArrowRight } from "lucide-react";
import { MagneticLink } from "@/components/animations/MagneticLink";
import "@/styles/sections.css";

export function ContactCtaBand() {
  return (
    <section className="cta-band section-py">
      <div className="container-fluid">
        <div className="cta-layout">
          <div style={{ maxWidth: "46rem" }}>
            <h2 className="heading-xl">
              Let&apos;s build the right workforce for your business.
            </h2>
            <p
              className="lead-copy"
              style={{ marginTop: "1.25rem", color: "var(--light-muted)" }}
            >
              Share your required roles, headcount, shift timing and location in
              Hyderabad or Telangana.
            </p>
          </div>

          <div className="cta-actions">
            <MagneticLink href="/contact" className="btn-brass">
              Request Manpower
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href="/contact" className="btn-outline-light">
              Contact KBM
            </MagneticLink>
          </div>
        </div>
      </div>
    </section>
  );
}
