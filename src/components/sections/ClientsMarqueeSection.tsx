import { CLIENTS } from "@/config/company";
import "@/styles/sections.css";

export function ClientsMarqueeSection() {
  const repeated = [...CLIENTS, ...CLIENTS];

  return (
    <section id="clients" className="surface-mist section-py">
      <div className="container-fluid">
        <div style={{ maxWidth: "44rem" }}>
          <h2 className="heading-xl">Organizations listed in our profile.</h2>
          <p
            className="lead-copy"
            style={{ marginTop: "1rem", color: "var(--ink-muted)" }}
          >
            Client names drawn directly from the supplied KBM Manpower Supply
            company profile.
          </p>
        </div>
      </div>

      <div className="clients-marquee-wrap" aria-label="Client showcase">
        <div className="clients-marquee-track">
          {repeated.map((client, idx) => (
            <span key={`${client.id}-${idx}`} className="client-wordmark">
              {client.name}
              <span className="client-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
