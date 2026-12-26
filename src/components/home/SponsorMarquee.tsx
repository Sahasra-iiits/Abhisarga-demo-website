"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PREVIOUS_SPONSORS } from "@/data/abhisarga";

/**
 * Directly inspired by the uploaded film-strip sponsor marquee reference!
 * Dark perforated 35mm film strip rolling across a warm antique-gold canvas.
 */
export function SponsorMarquee() {
  const row = PREVIOUS_SPONSORS.slice(0, 12);

  return (
    <section className="relative overflow-hidden bg-[#dfb25c] py-20 text-charcoal">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold tracking-[0.28em] text-charcoal/80 uppercase">
          Previous Edition Partners
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-wide text-charcoal sm:text-4xl">
          WE WORK WITH SPONSORS
        </h2>
      </div>

      {/* Horizontal Perforated 35mm Film Strip */}
      <div className="relative mt-10 border-y-4 border-[#191512] bg-[#191512] py-4 shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
        {/* Top sprockets */}
        <div
          className="h-4 w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, transparent 0px, transparent 14px, #dfb25c 14px, #dfb25c 38px, transparent 38px, transparent 54px)",
          }}
        />

        {/* Marquee frames */}
        <div className="my-3 overflow-hidden">
          <div className="animate-marquee flex items-center gap-4 px-2">
            {[...row, ...row].map((sp, idx) => (
              <div
                key={`${sp.name}-${idx}`}
                className="group flex h-28 w-60 shrink-0 items-center justify-center gap-3 rounded-sm bg-[#e5b864] px-4 text-center transition duration-300 hover:bg-[#f2cf84] hover:shadow-[0_0_24px_rgba(242,201,114,0.75)]"
              >
                {sp.logo && (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 p-1.5 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sp.logo}
                      alt={`${sp.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <div className={sp.logo ? "text-left" : "text-center"}>
                  <span className="block font-serif text-lg font-extrabold leading-tight tracking-tight text-charcoal transition group-hover:scale-[1.03]">
                    {sp.name}
                  </span>
                  <span className="mt-0.5 block text-[9px] font-bold tracking-[0.18em] text-burgundy uppercase">
                    {sp.tier}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom sprockets */}
        <div
          className="h-4 w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, transparent 0px, transparent 14px, #dfb25c 14px, #dfb25c 38px, transparent 38px, transparent 54px)",
          }}
        />
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/sponsors"
          className="ticket-btn bg-burgundy px-8 py-3.5 text-xs text-cream shadow-[0_8px_22px_rgba(75,7,20,0.35)] hover:bg-maroon"
        >
          Become a Sponsor
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
