import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { ABOUT_SUB_LINKS, LEGAL_LINKS } from "@/config/navigation";
import { FEATURED_SERVICES } from "@/config/services";
import { FooterAnimatedSvg } from "@/components/footer/FooterAnimatedSvg";
import "@/styles/footer.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="brand-mark" aria-label="KBM Manpower Supply Home">
            <span className="brand-emblem">KBM</span>
            <span className="brand-wordmark">
              <span className="brand-title">KBM Manpower</span>
              <span className="brand-sub">Est. {COMPANY.foundedYear}</span>
            </span>
          </Link>
          <p className="footer-brand-desc">{COMPANY.motto}</p>
        </div>

        <div>
          <h3 className="footer-col-title">Navigation</h3>
          <ul className="footer-links">
            {ABOUT_SUB_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/clients" className="footer-link">
                Clients
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Services</h3>
          <ul className="footer-links">
            {FEATURED_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="footer-link">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="footer-link">
                View all services
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Contact</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{COMPANY.address}</span>
            </li>
            <li className="footer-contact-item">
              <Phone size={16} aria-hidden="true" />
              <div>
                {COMPANY.phones.map((phone) => (
                  <div key={phone}>
                    <a
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="footer-link"
                    >
                      {phone}
                    </a>
                  </div>
                ))}
              </div>
            </li>
            <li className="footer-contact-item">
              <Mail size={16} aria-hidden="true" />
              <a href={COMPANY.emailHref} className="footer-link">
                {COMPANY.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} {COMPANY.name}. All rights reserved.</p>
        <div className="footer-legal">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <FooterAnimatedSvg />
    </footer>
  );
}
