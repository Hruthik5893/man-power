"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { PRIMARY_NAV_LINKS } from "@/config/navigation";
import { ALL_SERVICES } from "@/config/services";
import { COMPANY } from "@/config/company";
import { MagneticLink } from "@/components/animations/MagneticLink";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const showMinimal = isHome && !scrolled && !mobileOpen;

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      <header
        className={`site-header${scrolled || !isHome ? " is-scrolled" : ""}${showMinimal ? " is-minimal" : ""
          }`}
      >
        <div className="header-inner">
          <Link href="/" className="brand-mark" aria-label="KBM Manpower Supply Home">
            <span className="brand-emblem">KBM</span>
            <span className="brand-wordmark">
              <span className="brand-title">KBM Manpower</span>
              <span className="brand-sub">Est. {COMPANY.foundedYear}</span>
            </span>
          </Link>

          <nav
            className="desktop-nav"
            aria-label="Primary navigation"
            aria-hidden={showMinimal}
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    ref={dropdownRef}
                    className="nav-dropdown-wrap"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      tabIndex={showMinimal ? -1 : 0}
                      className={`nav-link nav-dropdown-btn${isActive ? " is-active" : ""}`}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((prev) => !prev)}
                    >
                      {link.label}
                      <ChevronDown size={15} aria-hidden="true" />
                    </button>

                    {servicesOpen && !showMinimal ? (
                      <div className="nav-dropdown-panel">
                        <div className="nav-dropdown-card">
                          <div className="nav-dropdown-head">
                            <span>Services &amp; Capabilities</span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="text-link"
                            >
                              View all
                            </Link>
                          </div>
                          <div className="nav-dropdown-grid">
                            {ALL_SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="nav-dropdown-item"
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={showMinimal ? -1 : 0}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <MagneticLink
              href="/contact"
              className="btn-brass header-cta"
              ariaLabel="Get a Quote"
            >
              Get a Quote
            </MagneticLink>
            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileOpen}
              aria-controls="kbm-mobile-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div
          id="kbm-mobile-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-label="Mobile menu"
        >
          {PRIMARY_NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <div key={link.href}>
                <button
                  type="button"
                  className="mobile-link"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>Services</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
                {mobileServicesOpen ? (
                  <div className="mobile-sublist">
                    <Link href="/services" onClick={closeMobile} className="mobile-sublink">
                      All Services
                    </Link>
                    {ALL_SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={closeMobile}
                        className="mobile-sublink"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className="mobile-link"
              >
                {link.label}
              </Link>
            )
          )}

          <div className="mobile-cta-wrap">
            <Link href="/contact" onClick={closeMobile} className="btn-brass">
              Get a Quote
            </Link>
            <a href={COMPANY.phoneHref} className="btn-outline-light">
              Call {COMPANY.phones[0]}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
