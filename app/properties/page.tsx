import { properties } from "@/data/properties";
import PropertyBrowser from "@/components/PropertyBrowser";

export const metadata = {
  title: "Properties | Malanga 1 Company Limited",
  description:
    "Browse land and plots, homes for sale and houses for rent from Malanga 1 Company Limited in Tamale, Ghana.",
};

export default function PropertiesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Properties
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">
            Find your next plot, home or rental.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Browse what’s available from Malanga 1, and message us on WhatsApp
            about anything that catches your eye.
          </p>
        </div>
      </section>

      {/* Listings */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <PropertyBrowser properties={properties} />
        </div>
      </section>

      {/* Not finding it */}
      <section className="bg-navy/5">
        <div className="mx-auto max-w-3xl px-6 py-14 text-center">
          <h2 className="font-serif text-2xl font-bold text-navy md:text-3xl">
            Can’t find what you’re looking for?
          </h2>
          <p className="mt-3 text-lg text-charcoal/85">
            Tell us what you need and we’ll help you find it.
          </p>
          <a
            href="https://wa.me/233534007070?text=Hello%20Malanga%201%2C%20I%27m%20looking%20for%20a%20property."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded bg-brand-red px-6 py-3 font-semibold text-white hover:bg-brand-red/90"
          >
            Message us on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}