import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { PhoenixMark } from "./PhoenixMark";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0e0708] text-cream">
      {/* Animated horizontal film strip border */}
      <div className="relative border-y-2 border-gold/40 bg-[#191211] py-2.5">
        <div className="sprocket-strip-h-dark h-3 w-full opacity-80" />
        <div className="mt-2 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-display text-xs tracking-[0.3em] text-champagne/80 uppercase">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="flex items-center gap-10">
                <span>★ ABHISARGA 2027</span>
                <span className="text-gold">RETRO &amp; INDIAN CINEMA</span>
                <span>MARCH 11–13, 2027</span>
                <span className="text-gold">IIIT SRI CITY</span>
              </span>
            ))}
          </div>
        </div>
        <div className="sprocket-strip-h-dark mt-2 h-3 w-full opacity-80" />
      </div>

      {/* Main Ending-Credits Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <PhoenixMark size={52} className="drop-shadow-[0_4px_12px_rgba(214,163,75,0.28)]" />
              <div>
                <h2 className="font-display text-2xl tracking-wider gold-text-gradient">
                  {SITE_CONFIG.name}
                </h2>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-champagne/80 uppercase">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md font-serif text-sm leading-relaxed text-cream/70">
              Annual techno-cultural fest of the {SITE_CONFIG.institute} — an
              Institute of National Importance under an Act of Parliament.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-champagne">
              <MapPin className="h-4 w-4 text-gold" />
              <span>{SITE_CONFIG.location}</span>
            </div>
            <p className="mt-2 font-hand text-2xl text-gold">
              Three days. Endless stories. One unforgettable celebration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-bold tracking-[0.25em] text-gold uppercase">
              Showtimes &amp; Pages
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 text-sm text-cream/75">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Events", href: "/events" },
                { label: "Sponsors", href: "/sponsors" },
                { label: "Hackathon", href: "/hackathon" },
                { label: "Archive", href: "/archive" },
                { label: "Merchandise", href: "/merchandise" },
                { label: "Crew", href: "/members" },
                { label: "FAQs", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:text-gold-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4">
            <h3 className="mb-4 text-xs font-bold tracking-[0.25em] text-gold uppercase">
              Box Office &amp; Sponsorship
            </h3>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-2.5 text-sm text-champagne transition hover:text-gold-bright"
            >
              <Mail className="h-4 w-4 text-gold" />
              <span>{SITE_CONFIG.email}</span>
            </a>

            <div className="mt-4 space-y-1.5 text-xs text-cream/70">
              {SITE_CONFIG.contacts.map((c) => (
                <div key={c.phone} className="flex items-center justify-between border-b border-gold/10 pb-1">
                  <span>
                    {c.name} <span className="text-gold/70">({c.role})</span>
                  </span>
                  <a
                    href={`tel:+91${c.phone}`}
                    className="inline-flex items-center gap-1 text-champagne hover:text-gold-bright"
                  >
                    <Phone className="h-3 w-3" />
                    {c.phone}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne transition hover:border-gold hover:bg-gold/15 hover:text-gold-bright"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.x}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne transition hover:border-gold hover:bg-gold/15 hover:text-gold-bright"
                aria-label="X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne transition hover:border-gold hover:bg-gold/15 hover:text-gold-bright"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Ending Credits Bar */}
        <div className="mt-14 border-t border-gold/20 pt-6 text-center">
          <p className="text-xs text-cream/45">
            © 2027 Abhisarga, IIIT Sri City. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
