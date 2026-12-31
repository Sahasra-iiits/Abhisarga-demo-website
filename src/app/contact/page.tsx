"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, MapPin, Phone, Radio, Send, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";

/**
 * CONTACT — VINTAGE TELEGRAM / FILM PRODUCTION DISPATCH DESK
 * - Left: Backstage Box Office Switchboard ledger with warm signal lamps
 * - Right: Perforated airmail production telegram sheet; typing illuminates the compose lamp,
 *          and submitting slams down an animated red rubber "DISPATCHED" stamp!
 */
export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Sponsorship & Partnerships");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [keyPulse, setKeyPulse] = useState(0);

  const isComposing = name.length > 0 || email.length > 0 || message.length > 0;
  const isReady = name.trim().length > 0 && email.trim().length > 0 && message.trim().length > 0;

  const buildMailtoUrl = () => {
    const subject = `[Abhisarga 2027 — ${topic}] Inquiry from ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Topic: ${topic}`,
      "",
      message.trim(),
    ].join("\n");
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle burgundy velvet theatre backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[460px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/50 via-[#140f0d]/70 to-[#140f0d]" />
      </div>

      {/* Warm overhead desk lamp spotlight */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(242,201,114,0.16) 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <MarqueeHeading title="CONTACT THE BOX OFFICE" subtitle="Production Dispatch Desk · IIIT Sri City" />
          <p className="mx-auto mt-5 max-w-2xl font-serif text-base text-cream/75">
            For sponsorship inquiries, collaborations, media partnerships, or fest
            questions, send an official dispatch directly to the Abhisarga 2027 desk.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12" style={{ perspective: 1200 }}>
          {/* LEFT — Backstage Switchboard Directory */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotateY: 4 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 rounded-sm border-2 border-gold/45 bg-burgundy-textured p-6 shadow-[0_24px_60px_rgba(0,0,0,0.68)] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-gold-bright">
                  Official Switchboard
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/35 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-gold-bright">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]" />
                  LINE OPEN
                </span>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-4 flex items-center gap-3 text-sm text-cream transition hover:text-gold-bright"
              >
                <Mail className="h-5 w-5 text-gold" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <p className="mt-3 flex items-start gap-3 text-sm text-cream/80">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  {SITE_CONFIG.institute}, Sri City, Andhra Pradesh, India
                </span>
              </p>
            </div>

            <div className="border-t border-gold/25 pt-5">
              <h3 className="text-xs font-bold tracking-[0.22em] text-gold uppercase">
                Direct Extensions
              </h3>
              <ul className="mt-3 space-y-3 text-sm">
                {SITE_CONFIG.contacts.map((c, idx) => (
                  <li
                    key={c.phone}
                    className="group flex items-center justify-between border-b border-gold/15 pb-2.5 transition hover:border-gold/50"
                  >
                    <div>
                      <p className="font-mono text-[8px] font-bold tracking-widest text-gold/65">
                        EXT 0{idx + 1}
                      </p>
                      <p className="font-bold text-cream group-hover:text-gold-bright">{c.name}</p>
                      <p className="text-[11px] text-champagne/75">{c.role}</p>
                    </div>
                    <a
                      href={`tel:+91${c.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-gold/40 bg-black/30 px-2.5 py-1 text-xs text-gold-bright transition hover:bg-gold hover:text-charcoal"
                    >
                      <Phone className="h-3 w-3" />
                      {c.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs text-champagne transition hover:border-gold-bright hover:bg-gold/10"
              >
                <Instagram className="h-3.5 w-3.5" /> {SITE_CONFIG.instagramHandle}
              </a>
              <a
                href={SITE_CONFIG.x}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs text-champagne transition hover:border-gold-bright hover:bg-gold/10"
              >
                <Twitter className="h-3.5 w-3.5" /> {SITE_CONFIG.xHandle}
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs text-champagne transition hover:border-gold-bright hover:bg-gold/10"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Physical Vintage Production Telegram Dispatch Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotateY: -4 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-sm border-2 border-[#a87e45] bg-parchment-textured text-charcoal shadow-[0_32px_74px_rgba(0,0,0,0.75)] lg:col-span-7"
          >
            {/* Vintage airmail diagonal border strip along top */}
            <div
              className="h-2.5 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #7c111e 0px, #7c111e 14px, #f5ebd7 14px, #f5ebd7 24px, #1e5f6b 24px, #1e5f6b 38px, #f5ebd7 38px, #f5ebd7 48px)",
              }}
              aria-hidden="true"
            />

            <div className="p-6 sm:p-8">
              {/* Telegraph status header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-double border-burgundy/40 pb-4">
                <div>
                  <p className="font-mono text-[9px] font-black tracking-[0.28em] text-maroon uppercase">
                    ABHISARGA STUDIOS • CABLE / TELEGRAM
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-extrabold text-burgundy sm:text-3xl">
                    Send a Dispatch
                  </h2>
                </div>
                <div className="flex items-center gap-2 rounded-sm border border-burgundy/35 bg-cream/85 px-3 py-1.5 font-mono text-[9px] font-bold tracking-widest text-burgundy uppercase">
                  <motion.span
                    key={keyPulse}
                    initial={{ scale: 1.5, opacity: 1 }}
                    animate={{ scale: 1, opacity: isComposing ? 1 : 0.45 }}
                    transition={{ duration: 0.2 }}
                    className={`h-2 w-2 rounded-full ${
                      sent ? "bg-teal-phoenix" : isReady ? "bg-gold-bright shadow-[0_0_8px_#d6a34b]" : "bg-burgundy"
                    }`}
                  />
                  <Radio className="h-3 w-3" />
                  <span>{sent ? "DISPATCHED" : isReady ? "READY TO SEAL" : isComposing ? "COMPOSING" : "STANDBY"}</span>
                </div>
              </div>

              <p className="mt-2.5 text-xs text-charcoal/70">
                Opens your email client pre-addressed to {SITE_CONFIG.email}.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative mt-8 overflow-hidden rounded-sm border-2 border-dashed border-burgundy/55 bg-cream p-8 text-center"
                >
                  {/* Physical red rubber stamp slam */}
                  <motion.div
                    initial={{ scale: 2.5, rotate: -18, opacity: 0 }}
                    animate={{ scale: 1, rotate: -8, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 16 }}
                    className="mx-auto mb-5 inline-flex flex-col items-center rounded-sm border-[3px] border-double border-[#8b1423] px-6 py-2 font-mono text-sm font-black tracking-[0.28em] text-[#8b1423] uppercase shadow-sm"
                  >
                    <span>★ DISPATCHED ★</span>
                    <span className="text-[8px] tracking-[0.2em]">IIIT SRI CITY · 2027</span>
                  </motion.div>

                  <p className="font-hand text-3xl font-bold text-burgundy">
                    Telegram Draft Ready!
                  </p>
                  <p className="mt-2 text-sm text-charcoal/80">
                    Your mail client should have opened. If not,{" "}
                    <a
                      href={buildMailtoUrl()}
                      className="font-bold text-burgundy underline"
                    >
                      open the pre-filled dispatch here
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-6 cursor-pointer rounded-sm border border-burgundy/40 px-5 py-2 text-[11px] font-bold tracking-[0.18em] text-burgundy uppercase transition hover:bg-burgundy hover:text-cream"
                  >
                    Draft Another Dispatch
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.location.href = buildMailtoUrl();
                    setSent(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="font-mono text-[10px] font-bold tracking-[0.2em] text-burgundy uppercase">
                        Sender Name
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setKeyPulse((p) => p + 1);
                        }}
                        placeholder="Your name"
                        className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream/90 px-3 py-2.5 font-serif text-sm outline-none transition focus:border-burgundy focus:bg-white focus:shadow-[0_0_0_3px_rgba(105,13,28,0.12)]"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] font-bold tracking-[0.2em] text-burgundy uppercase">
                        Return Address (Email)
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setKeyPulse((p) => p + 1);
                        }}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream/90 px-3 py-2.5 font-serif text-sm outline-none transition focus:border-burgundy focus:bg-white focus:shadow-[0_0_0_3px_rgba(105,13,28,0.12)]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-[10px] font-bold tracking-[0.2em] text-burgundy uppercase">
                      Department / Reel Desk
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => {
                        setTopic(e.target.value);
                        setKeyPulse((p) => p + 1);
                      }}
                      className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream/90 px-3 py-2.5 font-serif text-sm outline-none transition focus:border-burgundy focus:bg-white"
                    >
                      <option>Sponsorship &amp; Partnerships</option>
                      <option>Event Registration</option>
                      <option>Hackathon</option>
                      <option>Media &amp; Press</option>
                      <option>General Query</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-mono text-[10px] font-bold tracking-[0.2em] text-burgundy uppercase">
                      Telegram Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setKeyPulse((p) => p + 1);
                      }}
                      placeholder="Write your message here..."
                      className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream/90 px-3 py-2.5 font-serif text-sm outline-none transition focus:border-burgundy focus:bg-white focus:shadow-[0_0_0_3px_rgba(105,13,28,0.12)]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-charcoal/55 uppercase">
                      {message.length} CHARS • PRIORITY CABLE
                    </span>
                    <button
                      type="submit"
                      className="ticket-btn cursor-pointer bg-burgundy px-8 py-3.5 text-xs text-cream hover:bg-maroon"
                    >
                      <Send className="h-4 w-4" />
                      Stamp &amp; Dispatch
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
