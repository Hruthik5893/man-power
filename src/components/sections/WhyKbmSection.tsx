"use client";

import { useState } from "react";
import Image from "next/image";
import { CORE_VALUES } from "@/config/company";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/sections.css";

const VALUE_IMAGES = [
  "/images/service-facility.jpg",
  "/images/about-team.jpg",
  "/images/service-security.jpg",
  "/images/service-industrial.jpg",
];

export function WhyKbmSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="why-kbm" className="surface-mist section-py">
      <div className="container-fluid">
        <div style={{ maxWidth: "44rem" }}>
          <h2 className="heading-xl">Principles that guide every site.</h2>
          <p
            className="lead-copy"
            style={{ marginTop: "1.2rem", color: "var(--ink-muted)" }}
          >
            Modern facility coordination grounded in the four core values that
            define our organization.
          </p>
        </div>

        <div className="values-ledger">
          <div className="values-list">
            {CORE_VALUES.map((value, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={value.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`values-item${isActive ? " is-active" : ""}`}
                >
                  <h3 className="values-item-title">{value.title}</h3>
                  {isActive ? (
                    <p className="values-item-desc">{value.description}</p>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="values-photo">
            <Image
              src={assetPath(VALUE_IMAGES[activeIdx] ?? VALUE_IMAGES[0])}
              alt={CORE_VALUES[activeIdx]?.title ?? "KBM Core Values"}
              fill
              sizes="(max-width: 960px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
