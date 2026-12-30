import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <h2 className="font-serif text-3xl font-bold leading-tight md:text-4xl">
          Ready to buy land, build or order materials?
        </h2>
        <p className="mt-4 text-lg text-white/85">
          Tell us what you need and we’ll take it from there.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/properties"
            className="rounded bg-brand-red px-6 py-3 font-semibold text-white hover:bg-brand-red/90"
          >
            Browse available properties
          </Link>

          <a
            href="https://wa.me/233534007070?text=Hello%20Malanga%201%2C%20I%27d%20like%20to%20request%20a%20construction%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-navy"
          >
            Request a construction quote
          </a>

          <a
            href="https://wa.me/233534007070?text=Hello%20Malanga%201%2C%20I%27d%20like%20to%20order%20building%20materials."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-navy"
          >
            Order building materials
          </a>
        </div>
      </div>
    </section>
  );
}