"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/properties", label: "Properties" },
  { href: "/projects", label: "Projects" },
];

const whatsapp = "https://wa.me/233534007070";

export default function Header() {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image
            src="/images/malanga-logo.png"
            alt="Malanga 1 Company Ltd"
            width={180}
            height={60}
            className="h-auto w-36 md:w-44"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
  {links.map((link) => {
    const active =
      pathname === link.href || pathname.startsWith(`${link.href}/`);

    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? "page" : undefined}
        className={`border-b-2 py-1 font-medium text-navy ${
          active
            ? "border-brand-red"
            : "border-transparent hover:border-navy/30"
        }`}
      >
        {link.label}
      </Link>
    );
  })}
</nav>

        {/* Desktop button */}
        <a
          href={whatsapp}
          className="hidden rounded bg-brand-red px-4 py-2 text-sm font-semibold text-white md:inline-block"
        >
          Book a site visit
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded p-2 text-navy md:hidden"
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {/* Mobile menu panel */}
{open && (
  <div className="absolute inset-x-0 top-full z-50 bg-navy text-white shadow-xl md:hidden">
    <nav className="mx-auto flex max-w-6xl flex-col px-6 pb-8 pt-2">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`flex items-center justify-between border-b border-white/15 py-4 font-serif text-2xl font-bold ${
              active ? "text-white" : "text-white/80"
            }`}
          >
            <span className="flex items-center gap-3">
              {active && (
                <span
                  className="h-2 w-2 rounded-full bg-brand-red"
                  aria-hidden="true"
                />
              )}
              {link.label}
            </span>
            <ArrowRight className="h-5 w-5 text-white/50" aria-hidden="true" />
          </Link>
        );
      })}

      <a
        href={whatsapp}
        className="mt-6 rounded bg-brand-red px-4 py-3 text-center font-semibold text-white"
      >
        Book a site visit
      </a>

      <a
        href="tel:+233534007070"
        className="mt-4 flex items-center justify-center gap-2 text-white/80"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call 053 400 7070
      </a>
    </nav>
  </div>
)}
    </header>
  );
}