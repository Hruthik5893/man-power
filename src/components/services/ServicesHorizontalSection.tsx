"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { ALL_SERVICES } from "@/config/services";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/services.css";

export function ServicesHorizontalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 65%",
                end: "bottom 75%",
                scrub: true,
              },
            }
          );
        }

        const rows = gsap.utils.toArray<HTMLElement>(".service-parallax-row");
        rows.forEach((row) => {
          const img = row.querySelector("img");

          // Vertical scroll fade + lift animation
          gsap.fromTo(
            row,
            { opacity: 0, y: 42 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 86%",
                end: "top 52%",
                scrub: 0.4,
              },
            }
          );

          // Vertical parallax movement on each image
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12, yPercent: -7 },
              {
                scale: 1.02,
                yPercent: 7,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section section-py"
    >
      <div className="services-head">
        <div>
          <h2 className="heading-xl">Capabilities built for daily operations.</h2>
        </div>
        <div className="services-head-copy">
          <p>
            From facility management and housekeeping to electrical maintenance,
            security guarding and boiler erection support. Select any service to
            review its scope.
          </p>
        </div>
      </div>

      <div className="container-fluid">
        <div className="services-progress-rail" aria-hidden="true">
          <div ref={progressRef} className="services-progress-fill" />
        </div>
      </div>

      <div className="services-parallax-list">
        {ALL_SERVICES.map((service, idx) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={`service-parallax-row${idx % 2 === 1 ? " is-reversed" : ""}`}
          >
            <div className="service-parallax-media">
              <Image
                src={assetPath(service.image)}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
              />
            </div>

            <div className="service-parallax-content">
              <span className="service-index">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-summary">{service.summary}</p>
              <span className="service-link-row">
                Explore service
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
