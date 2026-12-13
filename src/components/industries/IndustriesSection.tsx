"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { INDUSTRIES_LIST } from "@/config/industries";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/sections.css";

export function IndustriesSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES_LIST[0].id);
  const frameRef = useRef<HTMLDivElement>(null);

  const active =
    INDUSTRIES_LIST.find((item) => item.id === activeId) ?? INDUSTRIES_LIST[0];

  const handleSelect = (id: string) => {
    if (id === activeId) return;
    setActiveId(id);

    if (
      frameRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        frameRef.current,
        { clipPath: "inset(0 12% 0 0)", opacity: 0.6 },
        {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }
  };

  return (
    <section id="industries" className="industries-section section-py">
      <div className="container-fluid">
        <div style={{ maxWidth: "46rem" }}>
          <h2 className="heading-xl">
            Environments where our teams support operations.
          </h2>
          <p className="lead-copy" style={{ marginTop: "1.25rem", color: "var(--ink-muted)" }}>
            Select a sector below to see the kind of operational environments our
            manpower and facility management services are structured to support.
          </p>
        </div>

        <div className="industries-grid">
          <ul className="industry-list" aria-label="Industries we serve">
            {INDUSTRIES_LIST.map((industry, idx) => {
              const isActive = industry.id === activeId;
              return (
                <li key={industry.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(industry.id)}
                    onMouseEnter={() => handleSelect(industry.id)}
                    aria-pressed={isActive}
                    className={`industry-row-btn${isActive ? " is-active" : ""}`}
                  >
                    <span className="industry-row-title">{industry.title}</span>
                    <span className="industry-row-index">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="industry-stage">
            <div ref={frameRef} className="industry-stage-frame">
              <Image
                src={assetPath(active.image)}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 50vw"
              />
            </div>
            <div className="industry-stage-caption">
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
