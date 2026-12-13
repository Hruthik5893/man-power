"use client";

import { useState } from "react";
import Image from "next/image";
import { COMPANY, CORE_VALUES } from "@/config/company";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/home2.css";

type TabKey = "vision" | "mission" | "values" | "statutory";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "vision", label: "Vision" },
  { key: "mission", label: "Mission" },
  { key: "values", label: "Core Values" },
  { key: "statutory", label: "Registrations" },
];

export function Home2Tabs() {
  const [active, setActive] = useState<TabKey>("vision");

  return (
    <section className="surface-mist section-py">
      <div className="container-fluid">
        <h2 className="heading-xl">Company profile at a glance.</h2>

        <div className="h2-tabs-bar" style={{ marginTop: "2rem" }} role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active === tab.key}
              onClick={() => setActive(tab.key)}
              className={`h2-tab-btn${active === tab.key ? " is-active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="h2-tabs-grid">
          <div role="tabpanel">
            {active === "vision" ? (
              <div>
                <h3 className="heading-md">Our Vision</h3>
                <p
                  className="lead-copy"
                  style={{ marginTop: "1rem", color: "var(--ink-muted)" }}
                >
                  {COMPANY.vision}
                </p>
              </div>
            ) : null}

            {active === "mission" ? (
              <div>
                <h3 className="heading-md">Our Mission</h3>
                <p
                  className="lead-copy"
                  style={{ marginTop: "1rem", color: "var(--ink-muted)" }}
                >
                  {COMPANY.mission}
                </p>
              </div>
            ) : null}

            {active === "values" ? (
              <div style={{ display: "grid", gap: "1rem" }}>
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.id}
                    style={{
                      paddingBottom: "1rem",
                      borderBottom: "1px solid var(--hairline-dark)",
                    }}
                  >
                    <h3 className="h2-matrix-title">{val.title}</h3>
                    <p
                      style={{
                        marginTop: "0.35rem",
                        color: "var(--ink-muted)",
                        fontSize: "0.94rem",
                      }}
                    >
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {active === "statutory" ? (
              <dl className="statutory-grid" style={{ marginTop: 0 }}>
                {COMPANY.statutory.map((item) => (
                  <div key={item.label} className="statutory-item">
                    <dt className="statutory-key">{item.label}</dt>
                    <dd className="statutory-val">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div className="internal-media">
            <Image
              src={assetPath("/images/about-team.jpg")}
              alt="KBM Manpower Supply supervisors reviewing facility operations"
              fill
              sizes="(max-width: 960px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
