import { ArrowLeft, ArrowRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { BOOKING_URL } from "@/lib/spa-services";
import { getSpaService } from "@/lib/service-routes";
import { spaCatalog, spaCatalogPath } from "@/lib/spa-catalog";

export const Route = createFileRoute("/services/$serviceSlug")({
  head: ({ params }) => {
    const catalogService = spaCatalog.find(
      (item) => spaCatalogPath(item) === params.serviceSlug || item.slug === params.serviceSlug,
    );
    const service = catalogService
      ? {
          name: catalogService.name,
          description: catalogService.desc,
        }
      : getSpaService(params.serviceSlug);

    return {
      meta: [
        {
          title: service
            ? `${service.name} | SilkGlow Spa Madison, WI`
            : "Service not found | SilkGlow Spa",
        },
        {
          name: "description",
          content:
            service?.description ??
            "Explore personalized skin treatments at SilkGlow Spa in Madison, WI.",
        },
      ],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { serviceSlug } = Route.useParams();
  const catalogService = spaCatalog.find(
    (item) => spaCatalogPath(item) === serviceSlug || item.slug === serviceSlug,
  );
  const baseService = getSpaService(serviceSlug);
  const service = catalogService
    ? {
        name: catalogService.name,
        description: catalogService.desc,
        price: catalogService.price,
        duration: catalogService.dur,
        image: catalogService.img,
      }
    : baseService;

  if (!service) {
    return (
      <main className="service-page">
        <ServiceHeader />
        <section className="service-page-content service-not-found">
          <p className="eyebrow">SILKGLOW SPA</p>
          <h1>We could not find that treatment.</h1>
          <a className="service-page-button" href="/services/">
            Browse all services <ArrowRight aria-hidden="true" />
          </a>
        </section>
      </main>
    );
  }

  const price = "price" in service ? service.price : undefined;
  const image = "image" in service ? service.image : undefined;

  return (
    <main className="service-page">
      <ServiceHeader />
      <div className="service-page-content">
        <a className="service-back-link" href="/services/">
          <ArrowLeft aria-hidden="true" /> All services
        </a>
        <section className="service-detail-hero">
          <div className="service-detail-copy">
            <p className="eyebrow">PERSONALIZED TREATMENT · MADISON, WI</p>
            <h1>{service.name}</h1>
            <p>{service.description}</p>
            {price && <p className="service-detail-price">From {price}</p>}
            <div className="service-page-actions">
              <a
                className="service-page-button"
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
              >
                Book this treatment <ArrowRight aria-hidden="true" />
              </a>
              <a className="service-page-button service-page-button-outline" href="/services/">
                Explore all services
              </a>
            </div>
          </div>
          {image && (
            <img className="service-detail-image" src={image} alt={service.name} />
          )}
        </section>
        {catalogService && (
          <>
            <section className="service-detail-note">
              <p className="eyebrow">TREATMENT OVERVIEW</p>
              <h2>{catalogService.sub}</h2>
              {catalogService.long.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
            <section className="service-detail-note">
              <p className="eyebrow">TREATMENT INCLUDES</p>
              <h2>What your visit includes</h2>
              <ul className="service-detail-list">
                {catalogService.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="service-detail-section">
              <p className="eyebrow">BENEFITS</p>
              <h2>What this treatment may help</h2>
              <ul className="service-detail-benefits">
                {catalogService.ben.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </section>
            <section className="service-detail-section">
              <p className="eyebrow">YOUR VISIT</p>
              <h2>What to expect</h2>
              <ol className="service-detail-steps">
                {catalogService.steps.map(([step, description], index) => (
                  <li key={step}>
                    <span>{index + 1}</span>
                    <div>
                      <h3>{step}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="service-detail-section">
              <p className="eyebrow">AFTERCARE</p>
              <h2>Care for your glow</h2>
              <ul className="service-detail-list">
                {catalogService.after.map((instruction) => (
                  <li key={instruction}>{instruction}</li>
                ))}
              </ul>
            </section>
            <section className="service-detail-faq">
              <p className="eyebrow">COMMON QUESTIONS</p>
              <h2>Frequently asked questions</h2>
              {catalogService.faq.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          </>
        )}
        <section className="service-detail-note">
          <p className="eyebrow">YOUR VISIT</p>
          <h2>Care tailored to your skin.</h2>
          <p>
            Every appointment is personalized. Contact SilkGlow Spa if you have
            questions or would like help choosing the right treatment.
          </p>
          <a className="service-page-book-link" href="tel:+16085138264">
            Call (608) 513-8264
          </a>
        </section>
      </div>
    </main>
  );
}

function ServiceHeader() {
  return (
    <header className="service-page-header">
      <a className="service-page-brand" href="/">
        SILKGLOW <span>SPA</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/services/">Services</a>
      </nav>
    </header>
  );
}
