"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/sections.css";

export function CompanyIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 960px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
        () => {
          const chapters = gsap.utils.toArray<HTMLElement>(".intro-chapter");
          chapters.forEach((chapter) => {
            gsap.from(chapter, {
              opacity: 0.25,
              y: 28,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: chapter,
                start: "top 80%",
                end: "top 45%",
                scrub: 0.4,
              },
            });
          });
        }
      );
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="introduction"
      className="intro-section section-py"
    >
      <div className="container-fluid">
        <div className="intro-grid">
          <div className="intro-sticky">
            <p className="intro-year">{COMPANY.foundedYear}</p>
            <div className="intro-media" style={{ marginTop: "1.5rem" }}>
              <Image
                src={assetPath("/images/about-team.jpg")}
                alt="Industrial engineers and site supervisors reviewing operations"
                fill
                sizes="(max-width: 960px) 100vw, 42vw"
              />
            </div>
          </div>

          <div>
            <h2 className="heading-xl">
              Dependable people, organized for real operational demands.
            </h2>

            <div className="intro-chapters" style={{ marginTop: "2.5rem" }}>
              <div className="intro-chapter">
                <h3 className="heading-md">Founded in Hyderabad</h3>
                <p>
                  Established in {COMPANY.foundedYear} in Ravirala, Maheshwaram,
                  Rangareddy, {COMPANY.name} provides structured manpower and
                  facility management solutions for industrial, corporate,
                  commercial and residential environments.
                </p>
              </div>

              <div className="intro-chapter">
                <h3 className="heading-md">Breadth of Operational Support</h3>
                <p>
                  From housekeeping, sanitation and office support to skilled
                  electricians, plumbers, security personnel, loading crews and
                  boiler erection assistance, we organize teams around each
                  site&apos;s daily workflow.
                </p>
              </div>

              <div className="intro-chapter">
                <h3 className="heading-md">Transparent Coordination</h3>
                <p>
                  Clear commercial dealings, documented statutory registrations
                  and responsive day-to-day supervision form the backbone of
                  every partnership we maintain.
                </p>
              </div>
            </div>

            <div className="intro-meta-row">
              <div>
                <p className="intro-meta-key">Registered Location</p>
                <p className="intro-meta-val">Ravirala, Maheshwaram</p>
              </div>
              <div>
                <p className="intro-meta-key">Registration No.</p>
                <p className="intro-meta-val">{COMPANY.statutory[0].value}</p>
              </div>
              <div>
                <p className="intro-meta-key">GSTIN</p>
                <p className="intro-meta-val">{COMPANY.statutory[1].value}</p>
              </div>
            </div>

            <div style={{ marginTop: "2.25rem" }}>
              <Link href="/about" className="btn-outline-dark">
                Read company profile
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
