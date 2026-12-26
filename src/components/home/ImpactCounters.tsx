"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ABHISARGA_2026_STATS } from "@/data/abhisarga";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  formatIndian = false,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  formatIndian?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  const formatted = formatIndian
    ? value.toLocaleString("en-IN")
    : value.toLocaleString("en-US");

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function ImpactCounters() {
  return (
    <section className="bg-burgundy-textured relative overflow-hidden pt-20 pb-24 text-cream sm:pt-24 sm:pb-28">
      {/* Subtle top gold film seam separating from parchment About section */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold/75 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-gold/45 bg-charcoal/50 px-4 py-1 text-[10px] font-bold tracking-[0.26em] text-gold-bright uppercase">
            Abhisarga ’26 Achievements
          </span>
          <h2 className="mt-4 font-display text-3xl tracking-wide gold-text-gradient sm:text-5xl">
            BOX OFFICE &amp; IMPACT
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-cream/75">
            Verified highlights from our previous edition (Abhisarga ’26, March 26–28, 2026) — setting the stage for an even grander 2027.
          </p>
        </div>

        {/* Ticket-stub style stat counters */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ABHISARGA_2026_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative flex flex-col items-center justify-center rounded-sm border-2 border-dashed border-gold/55 bg-[#1b080c]/85 px-4 py-7 text-center shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:border-gold-bright"
            >
              {/* Decorative corner notches */}
              <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-burgundy" />
              <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-burgundy" />

              <div className="font-display text-3xl tracking-wide text-gold-bright sm:text-4xl">
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  formatIndian={stat.formatIndian}
                />
              </div>
              <p className="mt-2 text-xs font-bold tracking-[0.2em] text-cream uppercase">
                {stat.label}
              </p>
              <p className="mt-1 font-hand text-lg text-champagne/80">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] tracking-wider text-champagne/60">
          *Figures reflect Abhisarga ’26 outcomes as published in the official sponsorship brochure.
        </p>
      </div>

      {/* Bottom perforated 35mm film transition into obsidian Pro Shows theatre */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-6 border-y border-gold/30 bg-[#0d0a09] py-1">
        <div className="sprocket-strip-h-dark h-full w-full opacity-75" />
      </div>
    </section>
  );
}
