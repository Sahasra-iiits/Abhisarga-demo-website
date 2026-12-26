import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Film, Sparkles, Users } from "lucide-react";
import { ABHISARGA_2026_STATS, SITE_CONFIG } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";
import { CinemaTiltCard } from "@/components/CinemaTiltCard";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle Nano Banana studio desk backdrop for hero depth */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/about/studio-desk.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/50 via-[#140f0d]/70 to-[#140f0d]" />
      </div>
      <div className="relative z-10">
      {/* Intro */}
      <section className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <MarqueeHeading title="ABOUT ABHISARGA" subtitle="IIIT Sri City • Est. Tradition" />
        <p className="mx-auto mt-6 max-w-3xl font-serif text-lg leading-relaxed text-cream/85 sm:text-xl">
          “A three-day celebration where Indian cinema’s timeless storytelling meets
          engineering brilliance, live artistry, and youthful energy.”
        </p>
      </section>

      {/* Institute Split */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-sm border-2 border-gold/40 bg-parchment-textured p-6 text-charcoal sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="vintage-stamp inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold text-burgundy uppercase">
              <Award className="h-3.5 w-3.5" />
              Institute of National Importance
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-burgundy sm:text-4xl">
              {SITE_CONFIG.institute}
            </h2>
            <p className="mt-4 font-serif text-base leading-relaxed text-charcoal/85">
              {SITE_CONFIG.instituteAbout}
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-burgundy">
              <span className="rounded-sm border border-burgundy/30 bg-cream px-3 py-1.5">CSE</span>
              <span className="rounded-sm border border-burgundy/30 bg-cream px-3 py-1.5">ECE</span>
              <span className="rounded-sm border border-burgundy/30 bg-cream px-3 py-1.5">AI &amp; DS</span>
              <span className="rounded-sm border border-burgundy/30 bg-cream px-3 py-1.5">50 km North of Chennai</span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-4 border-burgundy shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80"
                alt="Campus festival community celebration"
                fill
                className="object-cover sepia-[0.12]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Pillars */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Film,
              title: "Cultural Heritage",
              body: "Honoring the glamour, music, and drama of Retro & Indian Cinema across dance, bands, theatre, and visual arts.",
            },
            {
              icon: Sparkles,
              title: "Technical Innovation",
              body: "Hosting national-level hackathons, AI challenges, coding sprints, and hardware showcases driven by curiosity.",
            },
            {
              icon: Users,
              title: "Student-Led Spirit",
              body: "180+ student organizers working behind the scenes to craft an unforgettable experience for 70+ visiting institutes.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <CinemaTiltCard
                key={pillar.title}
                className="rounded-sm border border-gold/35 bg-burgundy/35 p-6 transition hover:border-gold-bright"
              >
                <Icon className="h-7 w-7 text-gold-bright" />
                <h3 className="mt-4 font-serif text-xl font-bold text-cream">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  {pillar.body}
                </p>
              </CinemaTiltCard>
            );
          })}
        </div>
      </section>

      {/* Previous Edition Stats */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl gold-text-gradient">
            ABHISARGA ’26 BENCHMARK
          </h2>
          <p className="mt-2 text-xs tracking-[0.2em] text-champagne/75 uppercase">
            March 26–28, 2026 • Previous Edition Results
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {ABHISARGA_2026_STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-sm border border-dashed border-gold/45 bg-[#1b0b0e] p-5 text-center"
            >
              <div className="font-display text-2xl text-gold-bright sm:text-3xl">
                {s.prefix ?? ""}
                {s.formatIndian ? s.value.toLocaleString("en-IN") : s.value.toLocaleString("en-US")}
                {s.suffix}
              </div>
              <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-cream/75 uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <Link
            href="/archive"
            className="ticket-btn bg-gold px-8 py-3.5 text-xs text-charcoal hover:bg-gold-bright"
          >
            Explore Film Archive
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/members"
            className="inline-flex items-center gap-2 rounded-sm border border-gold/55 px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-champagne uppercase hover:border-gold-bright hover:text-cream"
          >
            Meet the Cast &amp; Crew
          </Link>
        </div>
      </section>
      </div>
    </div>
  );
}
