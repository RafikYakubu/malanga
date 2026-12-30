"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  typeLabels,
  type Property,
  type PropertyType,
} from "@/data/properties";

const filters: { value: "all" | PropertyType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "land", label: "Land & plots" },
  { value: "home", label: "Homes for sale" },
  { value: "rental", label: "Rentals" },
];

const whatsapp = "https://wa.me/233534007070";

function enquiryLink(property: Property) {
  const message = property.available
    ? `Hello Malanga 1, I'm interested in "${property.title}" (${property.location}).`
    : `Hello Malanga 1, I saw "${property.title}" is no longer available. Do you have something similar?`;
  return `${whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function PropertyBrowser({
  properties,
}: {
  properties: Property[];
}) {
  const [filter, setFilter] = useState<"all" | PropertyType>("all");

  const visible =
    filter === "all"
      ? properties
      : properties.filter((property) => property.type === filter);

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
            className={`rounded-full border px-5 py-2 text-sm font-semibold ${
              filter === value
                ? "border-navy bg-navy text-white"
                : "border-navy/30 text-navy hover:border-navy"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Listings */}
      {visible.length === 0 ? (
        <p className="mt-10 max-w-xl text-lg leading-relaxed text-charcoal/85">
          No listings in this category right now. Message us on WhatsApp and
          we’ll help you find what you’re looking for.
        </p>
      ) : (
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((property) => {
            const href = `/properties/${property.id}`;

            return (
              <li
                key={property.id}
                className="flex flex-col overflow-hidden rounded border border-navy/15 bg-white"
              >
                <Link
                  href={href}
                  className="relative block aspect-[4/3] bg-navy/10"
                  aria-label={`View details: ${property.title}`}
                >
                  {property.image ? (
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-navy/60">
                      Photo coming soon
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded bg-navy px-2 py-1 text-xs font-semibold text-white">
                    {typeLabels[property.type]}
                  </span>

                  {!property.available && (
                    <span className="absolute right-3 top-3 rounded bg-charcoal px-2 py-1 text-xs font-semibold text-white">
                      {property.type === "rental" ? "Rented" : "Sold"}
                    </span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-bold text-navy">
                    <Link href={href} className="hover:text-brand-red">
                      {property.title}
                    </Link>
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-charcoal/80">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {property.location}
                  </p>

                  {property.details && (
                    <p className="mt-1 text-charcoal/80">{property.details}</p>
                  )}

                  {property.description && (
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                      {property.description}
                    </p>
                  )}

                  <p className="mt-4 font-semibold text-navy">
                    {property.price}
                  </p>

                  {property.priceNote && (
                    <p className="mt-1 text-sm text-charcoal/80">
                      {property.priceNote}
                    </p>
                  )}

                  <div className="mt-auto space-y-3 pt-5">
                    <Link
                      href={href}
                      className="block rounded border border-navy px-4 py-3 text-center font-semibold text-navy hover:bg-navy hover:text-white"
                    >
                      View details
                    </Link>
                    <a
                      href={enquiryLink(property)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded bg-navy px-4 py-3 text-center font-semibold text-white hover:bg-navy/90"
                    >
                      {property.available
                        ? "Enquire on WhatsApp"
                        : "Ask about similar properties"}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}