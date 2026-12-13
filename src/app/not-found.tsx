import Link from "next/link";
import "@/styles/internal.css";

export default function NotFound() {
  return (
    <section className="system-screen">
      <div className="system-box">
        <p className="system-code">404</p>
        <h1 className="heading-md" style={{ marginTop: "1rem" }}>
          Page Not Found
        </h1>
        <p style={{ marginTop: "0.75rem", color: "var(--ink-muted)" }}>
          The page you are looking for may have been moved or does not exist.
        </p>
        <div className="system-actions">
          <Link href="/" className="btn-brass">
            Back to Home
          </Link>
          <Link href="/services" className="btn-outline-dark">
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
