import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MapPin, Phone } from "lucide-react";
import { properties, typeLabels } from "@/data/properties";
import PropertyGallery from "@/components/PropertyGallery";

type PageProps = { params: Promise<{ id: string }> };

// Tells Next which listing pages to build: one per property in the data file
export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;  
  const property = properties.find((item) => item.id === id);

  if (!property) {
    return { title: "Property not found | Malanga 1 Company Limited" };
  }

  return {
    title: `${property.title} | Malanga 1 Company Limited`,
    description: `${typeLabels[property.type]} in ${property.location}. ${property.price}.`,
  };
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "details", label: "Details" },
  { id: "location", label: "Location" },
];

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);

  if (!property) notFound();

  const sources =
    property.gallery ?? (property.image ? [property.image] : []);
  const photos = sources.map((src, index) => ({
    src,
    alt: `${property.title}, photo ${index + 1}`,
  }));

  const statusLabel = property.available
    ? "Available"
    : property.type === "rental"
      ? "Rented"
      : "Sold";

  const message = property.available
    ? `Hello Malanga 1, I'm interested in "${property.title}" (${property.location}).`
    : `Hello Malanga 1, I saw "${property.title}" is no longer available. Do you have something similar?`;
  const whatsappLink = `https://wa.me/233534007070?text=${encodeURIComponent(message)}`;

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${property.location}, Ghana`
  )}&output=embed`;

  return (
    <main className="bg-white">
      {/* Title and photos */}
      <div className="mx-auto max-w-6xl px-6 pb-6 pt-8">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 font-semibold text-navy hover:text-brand-red"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All properties
        </Link>

        <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          {property.title}
        </h1>
        <p className="mt-2 flex items-center gap-2 text-charcoal/80">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {property.location}
        </p>

        <div className="mt-6">
          <PropertyGallery photos={photos} />
        </div>
      </div>

      {/* Section tabs */}
      <nav
        aria-label="Property sections"
        className="sticky top-0 z-30 border-b border-navy/15 bg-white"
      >
        <div className="mx-auto flex max-w-6xl gap-6 px-6">
          {tabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="border-b-2 border-transparent py-4 font-semibold text-navy/70 hover:border-navy hover:text-navy"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Content and price card */}
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-3">
        {/* Price card (first on phones, right-hand side on desktop) */}
        <aside className="lg:col-start-3 lg:row-start-1 lg:self-start">
          <div className="rounded border border-navy/15 bg-white p-6 shadow-sm lg:sticky lg:top-20">
            <div className="flex items-start justify-between gap-3">
              <p className="font-serif text-3xl font-bold text-navy">
                {property.price}
              </p>
              <span
                className={`shrink-0 rounded px-2 py-1 text-xs font-semibold ${
                  property.available
                    ? "bg-navy/10 text-navy"
                    : "bg-charcoal text-white"
                }`}
              >
                {statusLabel}
              </span>
            </div>

            {property.priceNote && (
              <p className="mt-2 text-charcoal/80">{property.priceNote}</p>
            )}

            <div className="mt-6 space-y-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded bg-brand-red px-6 py-3 text-center font-semibold text-white hover:bg-brand-red/90"
              >
                {property.available
                  ? "Enquire on WhatsApp"
                  : "Ask about similar properties"}
              </a>
              <a
                href="tel:+233534007070"
                className="flex items-center justify-center gap-2 rounded border border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call 053 400 7070
              </a>
            </div>

            <p className="mt-5 text-sm text-charcoal/70">
              {typeLabels[property.type]} · {property.location}
            </p>
          </div>
        </aside>

        {/* Sections */}
        <div className="space-y-14 lg:col-span-2 lg:col-start-1 lg:row-start-1">
          <section id="overview" className="scroll-mt-20">
            <h2 className="font-serif text-2xl font-bold text-navy">
              Overview
            </h2>
            {property.details && (
              <p className="mt-4 text-lg text-charcoal/85">
                {property.details}
              </p>
            )}
            {property.description && (
              <p className="mt-4 max-w-2xl leading-relaxed text-charcoal/85">
                {property.description}
              </p>
            )}
          </section>

          <section id="details" className="scroll-mt-20">
            <h2 className="font-serif text-2xl font-bold text-navy">
              Details
            </h2>

            <dl className="mt-4 divide-y divide-navy/15 border-y border-navy/15">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-charcoal/70">Type</dt>
                <dd className="font-medium text-navy">
                  {typeLabels[property.type]}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-charcoal/70">Status</dt>
                <dd className="font-medium text-navy">{statusLabel}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-charcoal/70">Location</dt>
                <dd className="text-right font-medium text-navy">
                  {property.location}
                </dd>
              </div>
              {property.details && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-charcoal/70">Details</dt>
                  <dd className="text-right font-medium text-navy">
                    {property.details}
                  </dd>
                </div>
              )}
            </dl>

            {property.features && property.features.length > 0 && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-charcoal/85">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-navy"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section id="location" className="scroll-mt-20">
            <h2 className="font-serif text-2xl font-bold text-navy">
              Location
            </h2>
            <p className="mt-4 text-charcoal/85">{property.location}</p>
            <iframe
              title={`Map of ${property.location}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-4 h-72 w-full rounded border border-navy/15"
            />
            <p className="mt-3 text-sm text-charcoal/70">
              The map shows the general area. Message us for the exact
              location and directions.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}