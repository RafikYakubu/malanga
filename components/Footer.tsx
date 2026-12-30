import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

const links = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
];

// TODO: confirm these profile links open the right pages
const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/malanga1companyltd",
    icon: FaFacebookF,
    color: "text-[#1877F2]",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/malanga1companyltd",
    icon: FaInstagram,
    color: "text-[#E4405F]",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@malanga1companyltd",
    icon: FaTiktok,
    color: "text-black",
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block rounded bg-white p-2">
            <Image
              src="/images/malanga-logo.png"
              alt="Malanga 1 Company Ltd"
              width={180}
              height={60}
              className="h-auto w-36"
            />
          </Link>
          <p className="mt-4 max-w-xs leading-relaxed">
            Real estate and construction company based in Tamale, Northern
            Region, Ghana.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-serif text-lg font-bold text-white">
            Quick links
          </h3>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-lg font-bold text-white">Contact</h3>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-white"
                aria-hidden="true"
              />
              <address className="not-italic leading-relaxed">
                Naa Luro Estates (Choggu Yapalsi)
                <br />
                Kumbungu Main Road
                <br />
                Tamale, Ghana
              </address>
            </li>
            <li className="flex gap-3">
              <Phone
                className="mt-1 h-5 w-5 shrink-0 text-white"
                aria-hidden="true"
              />
              <a href="tel:+233534007070" className="hover:text-white">
                053 400 7070
              </a>
            </li>
            <li className="flex gap-3">
              <Mail
                className="mt-1 h-5 w-5 shrink-0 text-white"
                aria-hidden="true"
              />
              <a
                href="mailto:Mallanga1ltd@gmail.com"
                className="break-all hover:text-white"
              >
                Mallanga1ltd@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-serif text-lg font-bold text-white">Follow us</h3>
          <ul className="mt-4 flex gap-3">
  {socials.map(({ label, href, icon: Icon, color }) => (
    <li key={label}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:scale-110"
      >
        <Icon className={`h-5 w-5 ${color}`} aria-hidden="true" />
      </a>
    </li>
  ))}
</ul>
          
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-white/60">
          © Malanga 1 Company Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}