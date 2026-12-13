"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { PRIMARY_NAV_LINKS } from "@/config/navigation";
import { ALL_SERVICES } from "@/config/services";

export function DesktopNavigation() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
      {PRIMARY_NAV_LINKS.map((link) => {
        const isActive =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        if (link.hasDropdown) {
          return (
            <div
              key={link.href}
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${isActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
                  }`}
              >
                {link.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen ? (
                <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3">
                  <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-2xl shadow-slate-900/12 backdrop-blur-xl">
                    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Our 13 Services
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setServicesOpen(false)}
                        className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600 transition-colors hover:text-blue-600"
                      >
                        View All →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {ALL_SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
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
            className={`py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${isActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
              }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
