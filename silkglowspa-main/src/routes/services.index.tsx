import { ArrowRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { BOOKING_URL } from "@/lib/spa-services";
import { spaCatalog, spaCatalogPath } from "@/lib/spa-catalog";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Facial & Skin Treatments | SilkGlow Spa Madison, WI" },
      {
        name: "description",
        content:
          "Explore personalized facials and skin treatments at SilkGlow Spa in Madison, WI.",
      },
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <main className="service-page">
      <header className="service-page-header">
        <a className="service-page-brand" href="/">
          SILKGLOW <span>SPA</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/services/" aria-current="page">
            Services
          </a>
        </nav>
      </header>

      <div className="service-page-content">
        <a className="service-back-link" href="/">
          <ArrowRight aria-hidden="true" /> Back to SilkGlow Spa
        </a>
        <section className="service-page-intro">
          <p className="eyebrow">PERSONALIZED SKINCARE · MADISON, WI</p>
          <h1>Find the treatment that feels right for you.</h1>
          <p>
            Explore our treatments, learn what each visit offers, and book when
            you are ready.
          </p>
        </section>

        <section className="service-page-grid" aria-label="Available services">
          {spaCatalog.map((service) => {
            const description = service.tag || service.desc;

            return (
              <article className="service-page-card" key={service.slug}>
                {service.img && (
                  <img
                    className="service-page-card-image"
                    src={service.img}
                    alt={service.name}
                    loading="lazy"
                  />
                )}
                <p className="eyebrow">{service.cat}</p>
                <h2>{service.name}</h2>
                <p>{description}</p>
                <strong className="service-page-price">
                  {service.price} · {service.dur}
                </strong>
                <div className="service-page-actions">
                  <a
                    className="service-page-button service-page-button-outline"
                    href={`/services/${spaCatalogPath(service)}`}
                  >
                    Treatment details <ArrowRight aria-hidden="true" />
                  </a>
                  <a
                    className="service-page-book-link"
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book now
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
