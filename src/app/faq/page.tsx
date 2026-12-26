"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Ticket } from "lucide-react";
import { FAQ_ITEMS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";

const FAQ_CATS = ["All", "General", "Registration", "Events", "Hackathon", "Accommodation", "Merchandise", "Sponsorship"];

export default function FAQPage() {
  const [cat, setCat] = useState("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visible =
    cat === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === cat);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle vintage desk backdrop for FAQ help desk */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/about/studio-desk.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-18"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/75 to-[#140f0d]" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <MarqueeHeading title="SCRIPT & FAQS" subtitle="Box Office Help Desk" />
          <p className="mt-5 font-serif text-base text-cream/75">
            Quick answers styled as cinema tickets. Placeholder questions will be
            expanded as official fest policies are released.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {FAQ_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full border px-3.5 py-1 text-[10px] font-bold tracking-wider uppercase transition ${
                cat === c
                  ? "border-gold-bright bg-gold text-charcoal"
                  : "border-gold/30 text-champagne hover:border-gold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-4">
          {visible.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-sm border-2 border-dashed border-gold/40 bg-[#1a1112] transition hover:border-gold"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <Ticket className="h-4 w-4 shrink-0 text-gold" />
                    <span className="font-serif text-base font-bold text-cream sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="border-t border-gold/20 px-5 py-4 text-sm leading-relaxed text-cream/80">
                        <span className="mr-2 rounded bg-burgundy px-2 py-0.5 text-[9px] font-bold tracking-widest text-gold-bright uppercase">
                          {faq.category}
                        </span>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
