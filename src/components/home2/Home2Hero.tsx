import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { ALL_SERVICES } from "@/config/services";
import { INDUSTRIES_LIST } from "@/config/industries";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/home2.css";

export function Home2Hero() {
  return (
    <section className="h2-hero">
      <div className="h2-hero-grid">
        <div>
          <h1 className="h2-hero-title">
            Workforce Built for <em>Everyday</em> Operations.
          </h1>
          <p className="h2-hero-lead">
            {COMPANY.name} supplies organized manpower, housekeeping, security,
            electrical, plumbing, and facility management across Hyderabad and
            Telangana.
          </p>

          <div className="h2-hero-actions">
            <Link href="/services" className="btn-brass">
              Explore Services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-outline-dark">
              Request a Quote
            </Link>
          </div>

          <dl className="h2-hero-meta">
            <div>
              <dt className="h2-meta-label">Founded</dt>
              <dd className="h2-meta-num">{COMPANY.foundedYear}</dd>
            </div>
            <div>
              <dt className="h2-meta-label">Services</dt>
              <dd className="h2-meta-num">{ALL_SERVICES.length}</dd>
            </div>
            <div>
              <dt className="h2-meta-label">Sectors</dt>
              <dd className="h2-meta-num">{INDUSTRIES_LIST.length}</dd>
            </div>
          </dl>
        </div>

        <div className="h2-hero-media">
          <div className="h2-main-img">
            <Image
              src={assetPath("/images/hero-industrial.jpg")}
              alt="KBM Manpower Supply industrial supervisors and technicians"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 46vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
