import Link from "next/link";
import { Check } from "lucide-react";
import { divisions } from "@/data/divisions";
import CallToAction from "@/components/CallToAction";

import HeroSlideshow from "@/components/HeroSlideshow";
import ImageGallery from "@/components/ImageGallery";

export const metadata = {
  title: "Services | Malanga 1 Company Limited",
  description:
    "House construction, land and plots, homes for sale, rentals and sea sand delivery from Malanga 1 Company Limited in Tamale, Ghana.",
};

const whatsapp = "https://wa.me/233534007070";

const actions: Record<
  string,
  { label: string; href: string; external?: boolean }
> = {
  construction: {
    label: "Request a construction quote",
    href: `${whatsapp}?text=Hello%20Malanga%201%2C%20I%27d%20like%20to%20request%20a%20construction%20quote.`,
    external: true,
  },
  "real-estate": {
    label: "Browse available properties",
    href: "/properties",
  },
  materials: {
    label: "Request sea sand delivery",
    href: `${whatsapp}?text=Hello%20Malanga%201%2C%20I%27d%20like%20to%20request%20sea%20sand%20delivery.`,
    external: true,
  },
};

const buttonClass =
  "mt-8 inline-block rounded bg-navy px-6 py-3 font-semibold text-white hover:bg-navy/90";

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      {/* Hero */}
<section className="relative isolate flex min-h-svh items-center overflow-hidden text-white">
  <HeroSlideshow
  images={[
    "/images/flagship.jpg",
    "/images/sitereview.jpg",
    "/images/completed.jpg",
  ]}
/>

  <div className="absolute inset-0 -z-10 bg-navy/65" aria-hidden="true" />

  <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
    <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
      Our services
    </p>
    <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">
      Everything you need to buy, build and rent property, all under one roof.
    </h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
      Based in Tamale, we sell land and homes, build houses and supply sea
      sand, so you deal with one company from start to finish.
    </p>
  </div>
</section>

      {divisions.map(({ id, icon: Icon, title, text, items, images }, index) => {
        const action = actions[id];
        const flip = index % 2 === 1;

        return (
          <section
            key={id}
            id={id}
            className={index % 2 === 0 ? "bg-white" : "bg-navy/5"}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
              <div className={flip ? "md:order-2" : ""}>
                <Icon className="h-9 w-9 text-navy" aria-hidden="true" />
                <h2 className="mt-4 font-serif text-3xl font-bold text-navy md:text-4xl">
                  {title}
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal/85">
                  {text}
                </p>

                <ul className="mt-6 space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-charcoal/85">
                      <Check
                        className="mt-1 h-5 w-5 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {action.external ? (
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass}
                  >
                    {action.label}
                  </a>
                ) : (
                  <Link href={action.href} className={buttonClass}>
                    {action.label}
                  </Link>
                )}
              </div>

              <ImageGallery images={images} className={flip ? "md:order-1" : ""} />
            </div>
          </section>
        );
      })}

      <CallToAction />
    </main>
  );
}