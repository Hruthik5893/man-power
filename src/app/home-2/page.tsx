import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Home2Hero } from "@/components/home2/Home2Hero";
import { Home2ServiceMatrix } from "@/components/home2/Home2ServiceMatrix";
import { Home2Tabs } from "@/components/home2/Home2Tabs";
import { Home2Sectors } from "@/components/home2/Home2Sectors";
import { Home2Motion } from "@/components/home2/Home2Motion";
import { CLIENTS, COMPANY } from "@/config/company";
import { createPageMetadata } from "@/lib/seo/metadata";
import "@/styles/home2.css";
import "@/styles/pages.css";
import "@/styles/internal.css";

export const metadata: Metadata = createPageMetadata({
  title: "KBM Manpower Supply — Home 2 | Hyderabad",
  description:
    "Alternate editorial homepage layout for KBM Manpower Supply presenting all manpower, facility management, and industrial services in Hyderabad.",
  path: "/home-2",
});

export default function Home2Page() {
  return (
    <Home2Motion>
      <Home2Hero />

      <section className="h2-manifesto">
        <p className="h2-manifesto-text">{COMPANY.motto}</p>
      </section>

      <Home2ServiceMatrix />
      <Home2Tabs />
      <Home2Sectors />

      <section className="surface-mist section-py">
        <div className="container-fluid">
          <h2 className="heading-xl">Clients listed in our profile.</h2>
          <div className="clients-grid">
            {CLIENTS.map((client) => (
              <div key={client.id} className="client-card">
                <h3 className="client-card-title">{client.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-contact-strip section-py">
        <div className="container-fluid">
          <div className="h2-contact-row">
            <div>
              <h2 className="heading-xl">Ready to staff your site?</h2>
              <p
                className="lead-copy"
                style={{ marginTop: "0.75rem", color: "var(--ink-muted)" }}
              >
                {COMPANY.address} · {COMPANY.phones[0]} · {COMPANY.email}
              </p>
            </div>
            <Link href="/contact" className="btn-brass">
              Request Manpower
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </Home2Motion>
  );
}
