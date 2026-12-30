"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Ticket, X } from "lucide-react";
import { PhoenixMark } from "./PhoenixMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/archive", label: "Archive" },
  { href: "/merchandise", label: "Merch" },
  { href: "/hackathon", label: "Hackathon" },
  { href: "/members", label: "Crew" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/25 bg-[#14090b]/90 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-md"
            : "bg-gradient-to-b from-black/85 via-black/45 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Phoenix Emblem */}
          <Link href="/" className="group flex items-center gap-2.5">
            <PhoenixMark
              size={44}
              className="drop-shadow-[0_4px_10px_rgba(214,163,75,0.3)] transition duration-300 group-hover:-rotate-6 group-hover:scale-110"
            />
            <div className="leading-none">
              <span className="block font-display text-base tracking-wider text-cream sm:text-lg">
                ABHISARGA
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.28em] text-gold uppercase">
                2027 • IIIT Sri City
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — subtle 35mm chapter index bar */}
          <nav
            className={`hidden items-center gap-0.5 rounded-full px-2 py-1 transition-all duration-500 lg:flex ${
              scrolled ? "border border-gold/20 bg-black/35" : ""
            }`}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link, idx) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-2.5 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? "text-gold-bright"
                      : "text-cream/80 hover:text-champagne"
                  }`}
                >
                  <span className="mr-1 hidden font-mono text-[8px] text-gold/45 xl:inline">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-gold-underline"
                      className="absolute bottom-0 left-2.5 right-2.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold-bright to-transparent shadow-[0_0_8px_rgba(242,201,114,0.85)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/events"
              className="ticket-btn hidden bg-gradient-to-r from-gold via-gold-bright to-gold px-5 py-2.5 text-[11px] text-charcoal shadow-[0_6px_20px_rgba(214,163,75,0.35)] sm:inline-flex"
            >
              <Ticket className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
              Register Now
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gold/40 bg-burgundy/60 text-champagne transition hover:border-gold hover:text-gold-bright lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Cinematic Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#120508]/98 pt-24 backdrop-blur-lg lg:hidden"
          >
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5 bg-black/70 sprocket-strip-h-dark opacity-75" />
            <motion.nav
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex h-full flex-col items-center justify-start gap-2 px-6 pb-12"
            >
              <p className="mb-3 font-hand text-xl text-gold">
                Now Showing • March 11–13, 2027
              </p>
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className="w-full max-w-xs"
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center justify-between border-b border-gold/15 py-3 text-center font-serif text-xl tracking-wide transition ${
                        active ? "text-gold-bright" : "text-cream/85 hover:text-gold"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] tracking-[0.25em] text-gold/60">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}

              <Link
                href="/events"
                className="ticket-btn mt-6 bg-gradient-to-r from-gold via-gold-bright to-gold px-8 py-3.5 text-xs text-charcoal"
              >
                <Ticket className="h-4 w-4" />
                Book Fest Pass
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
