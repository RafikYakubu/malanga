import Image from "next/image";
import { MapPin } from "lucide-react";
import { projects, statusLabels } from "@/data/projects";

export const metadata = {
  title: "Projects | Malanga 1 Company Limited",
  description:
    "See completed and ongoing building projects by Malanga 1 Company Limited in Tamale, Ghana.",
};

export default function ProjectsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Projects
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">
            Our work, from foundation to finish.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            A look at what Malanga 1 has built and what we’re building now.
          </p>
        </div>
      </section>

      {/* Project cards */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li
                key={project.id}
                className="flex flex-col overflow-hidden rounded border border-navy/15 bg-white"
              >
                <div className="relative aspect-[4/3] bg-navy/10">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-navy/60">
                      Photo coming soon
                    </div>
                  )}

                  <span
                    className={`absolute left-3 top-3 rounded px-2 py-1 text-xs font-semibold ${
                      project.status === "completed"
                        ? "bg-navy text-white"
                        : "bg-white text-navy"
                    }`}
                  >
                    {statusLabels[project.status]}
                  </span>
                </div>

                <div className="p-5">
                  <h2 className="font-serif text-xl font-bold text-navy">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex items-center gap-2 text-charcoal/80">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {project.location}
                  </p>
                  <p className="mt-3 leading-relaxed text-charcoal/85">
                    {project.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing strip */}
      <section className="bg-navy/5">
        <div className="mx-auto max-w-3xl px-6 py-14 text-center">
          <h2 className="font-serif text-2xl font-bold text-navy md:text-3xl">
            Planning to build?
          </h2>
          <p className="mt-3 text-lg text-charcoal/85">
            Tell us about your project and we’ll get back to you.
          </p>
          <a
            href="https://wa.me/233534007070?text=Hello%20Malanga%201%2C%20I%27d%20like%20to%20request%20a%20construction%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded bg-brand-red px-6 py-3 font-semibold text-white hover:bg-brand-red/90"
          >
            Request a construction quote
          </a>
        </div>
      </section>
    </main>
  );
}