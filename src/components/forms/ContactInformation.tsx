import { FileCheck2, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import "@/styles/internal.css";
import "@/styles/contact.css";

export function ContactInformation() {
  return (
    <div className="contact-info-stack">
      <div className="contact-card">
        <h2 className="heading-md">Registered Office</h2>
        <ul className="contact-info-list">
          <li className="contact-info-row">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <p className="contact-info-key">Address</p>
              <p className="contact-info-val">{COMPANY.address}</p>
            </div>
          </li>
          <li className="contact-info-row">
            <Phone size={18} aria-hidden="true" />
            <div>
              <p className="contact-info-key">Phone Numbers</p>
              <div className="contact-info-val">
                {COMPANY.phones.map((phone) => (
                  <div key={phone}>
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
                  </div>
                ))}
              </div>
            </div>
          </li>
          <li className="contact-info-row">
            <Mail size={18} aria-hidden="true" />
            <div>
              <p className="contact-info-key">Email</p>
              <a href={COMPANY.emailHref} className="contact-info-val">
                {COMPANY.email}
              </a>
            </div>
          </li>
        </ul>
      </div>

      <div className="contact-card">
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <FileCheck2 size={18} aria-hidden="true" />
          <h2 className="heading-md">Statutory Details</h2>
        </div>
        <dl className="statutory-grid" style={{ marginTop: "1.25rem" }}>
          {COMPANY.statutory.map((item) => (
            <div key={item.label} className="statutory-item">
              <dt className="statutory-key">{item.label}</dt>
              <dd className="statutory-val" style={{ fontSize: "0.9rem" }}>
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
