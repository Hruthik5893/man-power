import Image from "next/image";
import { INDUSTRIES_LIST } from "@/config/industries";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/home2.css";

export function Home2Sectors() {
  return (
    <section className="h2-sectors-band section-py">
      <div className="container-fluid">
        <h2 className="heading-xl">Sectors we support.</h2>
        <p
          className="lead-copy"
          style={{ marginTop: "0.9rem", color: "rgba(255,255,255,0.8)" }}
        >
          Workforce and facility support tailored across industrial, corporate,
          hospitality and residential environments.
        </p>

        <div className="h2-sectors-grid">
          {INDUSTRIES_LIST.map((industry) => (
            <div key={industry.id} className="h2-sector-tile">
              <Image
                src={assetPath(industry.image)}
                alt={industry.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 25vw"
              />
              <div className="h2-sector-scrim" />
              <div className="h2-sector-copy">
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
