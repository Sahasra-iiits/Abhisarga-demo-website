"use client";

import Image from "next/image";
import { useState } from "react";
import { Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Sponsorship & Partnerships");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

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
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <MarqueeHeading title="CONTACT THE BOX OFFICE" subtitle="IIIT Sri City" />
          <p className="mx-auto mt-5 max-w-2xl font-serif text-base text-cream/75">
            For sponsorship inquiries, collaborations, media partnerships, or fest
            questions, reach out directly to the Abhisarga 2027 organizing desk.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Official Brochure Contact Directory */}
          <div className="space-y-6 rounded-sm border-2 border-gold/40 bg-burgundy-textured p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-gold-bright">
                Official Channels
              </h2>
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
                Key Contacts
              </h3>
              <ul className="mt-3 space-y-3 text-sm">
                {SITE_CONFIG.contacts.map((c) => (
                  <li
                    key={c.phone}
                    className="flex items-center justify-between border-b border-gold/15 pb-2"
                  >
                    <div>
                      <p className="font-bold text-cream">{c.name}</p>
                      <p className="text-[11px] text-champagne/75">{c.role}</p>
                    </div>
                    <a
                      href={`tel:+91${c.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-gold/35 px-2.5 py-1 text-xs text-gold-bright hover:bg-gold hover:text-charcoal"
                    >
                      <Phone className="h-3 w-3" />
                      {c.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs text-champagne hover:border-gold-bright"
              >
                <Instagram className="h-3.5 w-3.5" /> {SITE_CONFIG.instagramHandle}
              </a>
              <a
                href={SITE_CONFIG.x}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs text-champagne hover:border-gold-bright"
              >
                <Twitter className="h-3.5 w-3.5" /> {SITE_CONFIG.xHandle}
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs text-champagne hover:border-gold-bright"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Email Inquiry Form */}
          <div className="rounded-sm border-2 border-gold/40 bg-parchment-textured p-6 text-charcoal sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-burgundy">
              Send an Email
            </h2>
            <p className="mt-1 text-xs text-charcoal/70">
              Opens your email app pre-filled to {SITE_CONFIG.email}.
            </p>

            {sent ? (
              <div className="mt-8 rounded-sm border-2 border-dashed border-burgundy/50 bg-cream p-8 text-center">
                <p className="font-hand text-3xl font-bold text-burgundy">
                  Email Draft Ready!
                </p>
                <p className="mt-2 text-sm text-charcoal/80">
                  Your mail client should have opened. If not,{" "}
                  <a
                    href={buildMailtoUrl()}
                    className="font-bold text-burgundy underline"
                  >
                    click here to open the pre-filled email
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
                  className="mt-5 rounded-sm border border-burgundy/40 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-burgundy uppercase transition hover:bg-burgundy hover:text-cream"
                >
                  Send Another Email
                </button>
              </div>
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
                    <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3 py-2.5 text-sm outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3 py-2.5 text-sm outline-none focus:border-burgundy"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                    Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3 py-2.5 text-sm outline-none focus:border-burgundy"
                  >
                    <option>Sponsorship &amp; Partnerships</option>
                    <option>Event Registration</option>
                    <option>Hackathon</option>
                    <option>Media &amp; Press</option>
                    <option>General Query</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3 py-2.5 text-sm outline-none focus:border-burgundy"
                  />
                </div>
                <button
                  type="submit"
                  className="ticket-btn bg-burgundy px-8 py-3.5 text-xs text-cream hover:bg-maroon"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
