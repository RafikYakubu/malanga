import {
  HardHat,
  Building2,
  Boxes,
  SearchCheck,
  MapPinned,
  Landmark,
  ScrollText,
  FileCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { divisions } from "@/data/divisions";
import CallToAction from "@/components/CallToAction";



// TODO: confirm every item below with Malanga 1 (and ideally their lawyer)
// before launch. These read as legal promises to buyers.
const documents = [
  {
    icon: SearchCheck,
    title: "Lands Commission search report",
    text: "Confirms the status of the plot at the Lands Commission, including any government acquisition or competing claims.",
  },
  {
    icon: MapPinned,
    title: "Certified site plan",
    text: "Drawn and signed by a licensed surveyor, with the boundary pillars of your plot marked.",
  },
  {
    icon: Landmark,
    title: "Customary Land Secretariat clearance",
    text: "In Tamale and the Northern Region, the allocation is endorsed and recorded at the Customary Land Secretariat to guard against double sales.",
  },
  {
    icon: ScrollText,
    title: "Solicitor-prepared indenture",
    text: "The lease or assignment agreement is drafted by a licensed Ghanaian property lawyer.",
  },
  {
    icon: FileCheck,
    title: "Deed and land title registration",
    text: "We process registration with the Lands Commission for you: a registered indenture in Tamale, and land title support where title registration applies.",
  },
  {
    icon: HardHat,
    title: "Supervised construction",
    text: "For buildings, structural work is supervised, materials are quality-tested, and you receive milestone photo and video updates wherever you are.",
  },
];

const stats = [
  { value: "50+", label: "Homes delivered" },
  { value: "200+", label: "Plots sold" },
  { value: "16+", label: "Estates sold" },
  { value: "500+", label: "Properties rented out" },
];

export const metadata = {
  title: "About | Malanga 1 Company Limited",
  description:
    "Malanga 1 builds and develops property, sells verified land and homes, and supplies construction materials in Tamale and across Northern Ghana.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
              Land, homes and building materials from one trusted company.
            </h1>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/85">
              <p>
                Malanga 1 Company Limited is a real estate and construction
                company headquartered in Tamale, Northern Region, Ghana. We
                build and develop, sell verified land and homes, and supply
                construction materials, so you deal with one team from the
                first plot to the finished building.
              </p>
              <p>
                Founded on the belief that property ownership should be safe
                and simple, we’ve grown into one of the region’s most trusted
                developers, delivering verified plots and quality homes with
                complete documentation every time.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image
              src="/images/flagship.jpg"
              alt="Malanga 1 flagship development"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three divisions */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="font-serif text-3xl font-bold text-navy">
            Three divisions, one team
          </h2>

          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {divisions.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t-4 border-navy pt-6">
                <Icon className="h-8 w-8 text-navy" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-bold text-navy">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-charcoal">{text}</p>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-10 inline-block font-semibold text-navy underline underline-offset-4 hover:text-brand-red"
          >
            See all services
          </Link>
        </div>
      </section>

      {/* Story */}
      <section className="bg-navy/5">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy">
              One accountable partner, from plot to building
            </h2>
            <div className="mt-6 max-w-xl space-y-5 leading-relaxed">
              <p>
                Whether you are buying land, building a home or sourcing
                materials for your own project, you deal with the same company.
                That means one team that understands your plans, and one place
                to go when you have a question.
              </p>
              <p>
                We started with a simple belief: owning property should be safe
                and simple. Everything we do, from verifying a plot to
                completing a building, is built around that.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded">
              <Image
                src="/images/sitereview.jpg"
                alt="Describe what the photo shows"
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded">
              <Image
                src="/images/completed.jpg"
                alt="Describe what the photo shows"
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
<section className="bg-navy text-white">
  <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
    <h2 className="font-serif text-2xl font-bold">Our track record</h2>

    <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {stats.map(({ value, label }) => (
        <div key={label} className="border-t border-white/25 pt-5">
          <p className="font-serif text-4xl font-bold md:text-5xl">{value}</p>
          <p className="mt-2 text-white/80">{label}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Quality & documentation */}
      <section className="bg-white">
  <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
        Every plot comes with a complete, verifiable legal file.
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
        Every plot and building we deliver across Northern Ghana comes
        with documents you can check yourself, so you can build with
        confidence.
      </p>
    </div>

    <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {documents.map(({ icon: Icon, title, text }) => (
        <li key={title} className="border-t border-navy/20 pt-6">
          <Icon className="h-7 w-7 text-navy" aria-hidden="true" />
          <h3 className="mt-4 font-semibold text-navy">{title}</h3>
          <p className="mt-2 leading-relaxed text-charcoal/85">{text}</p>
        </li>
      ))}
    </ul>
  </div>
</section>

{/* Leadership */}
<section className="bg-navy/5">
  <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-5 md:py-20">
    <div className="md:col-span-2">
      <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded">
  <Image
    src="/images/CEO.jpg"
    alt="Iliasu Wumpini Malanga, Chief Executive Officer of Malanga 1 Company Limited"
    fill
    sizes="(min-width: 768px) 30vw, 100vw"
    className="object-cover object-top"
  />
</div>
    </div>

    <div className="md:col-span-3">
  <p className="text-sm font-semibold uppercase tracking-wide text-blue-200">
    Leadership
  </p>
  <h2 className="mt-2 font-serif text-3xl font-bold text-navy-100 md:text-4xl">
    Iliasu Wumpini Malanga
  </h2>
  <p className="mt-2 text-lg font-semibold text-blue-200">
    Founder &amp; Chief Executive Officer
  </p>

  <blockquote className="mt-6 max-w-xl border-l-4 border-blue-300 pl-5 font-serif text-xl leading-relaxed text-blue-300">
    “I founded Malanga 1 Company Limited to give families in the North a
    straight, honest path to owning land and a home. For too long, buyers
    here have had to worry about double sales, missing documents and broken
    promises. We built this company to change that — one verified plot, one
    delivered home at a time.”
  </blockquote>

  <p className="mt-6 max-w-xl leading-relaxed text-navy-100">
    With over a decade of experience in land acquisition, titling and
    residential development, he has worked across Tamale and the wider
    Northern Region, and has since moved into Accra and Kumasi too. As
    founder, he personally oversees every major project, from the first
    site visit to the final handover.
  </p>

  <ul className="mt-6 max-w-xl divide-y divide-navy/15 border-y border-navy/15">
    <li className="flex justify-between gap-4 py-3">
      <span className="text-blue-200">Education</span>
      <span className="text-right font-medium text-blue-300">
        Master’s in Real Estate, Accra School of Real Estate
      </span>
    </li>
    <li className="flex justify-between gap-4 py-3">
      <span className="text-blue-200">Experience</span>
      <span className="text-right font-medium text-blue-300">
        Over a decade in land and housing
      </span>
    </li>
    <li className="flex justify-between gap-4 py-3">
      <span className="text-blue-200">Active in</span>
      <span className="text-right font-medium text-blue-300">
        Tamale, Accra and Kumasi
      </span>
    </li>
  </ul>
</div>
  </div>
</section>

<CallToAction />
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

    </main>
  );
}