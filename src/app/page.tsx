import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FilmBurnBridge } from "@/components/cinema/CinemaLightSystem";

const ImpactCounters = dynamic(
  () => import("@/components/home/ImpactCounters").then((m) => m.ImpactCounters),
  { ssr: true }
);
const FeaturedEventsSection = dynamic(
  () =>
    import("@/components/home/FeaturedEventsSection").then(
      (m) => m.FeaturedEventsSection
    ),
  { ssr: true }
);
const TimelinePreview = dynamic(
  () => import("@/components/home/TimelinePreview").then((m) => m.TimelinePreview),
  { ssr: true }
);
const SponsorMarquee = dynamic(
  () => import("@/components/home/SponsorMarquee").then((m) => m.SponsorMarquee),
  { ssr: true }
);
const FAQPage = dynamic(() => import("@/app/faq/page"), { ssr: true });

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FilmBurnBridge className="-my-8 z-20" tone="gold" />
      <AboutPreview />
      <ImpactCounters />
      <FeaturedEventsSection />
      <TimelinePreview />
      <SponsorMarquee />
      <FAQPage />
      <FilmBurnBridge className="-my-8 z-20" tone="crimson" />
    </>
  );
}
