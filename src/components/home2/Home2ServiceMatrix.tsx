import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ALL_SERVICES } from "@/config/services";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/home2.css";

export function Home2ServiceMatrix() {
  return (
    <section className="h2-matrix-section section-py">
      <div className="container-fluid">
        <h2 className="heading-xl">Complete service directory.</h2>
        <p
          className="lead-copy"
          style={{ marginTop: "0.9rem", color: "var(--ink-muted)" }}
        >
          Every staffing and facility management category offered by KBM
          Manpower Supply in one structured view.
        </p>

        <div className="h2-matrix-grid">
          {ALL_SERVICES.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="h2-matrix-cell"
            >
              <div className="h2-matrix-top">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div className="h2-matrix-thumb">
                <Image
                  src={assetPath(service.image)}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                />
              </div>
              <h3 className="h2-matrix-title">{service.title}</h3>
              <p className="h2-matrix-desc">{service.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
