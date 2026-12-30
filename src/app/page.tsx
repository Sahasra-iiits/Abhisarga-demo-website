import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ImpactCounters } from "@/components/home/ImpactCounters";
import { FeaturedEventsSection } from "@/components/home/FeaturedEventsSection";
import { TimelinePreview } from "@/components/home/TimelinePreview";
import { SponsorMarquee } from "@/components/home/SponsorMarquee";
import { FilmBurnBridge } from "@/components/cinema/CinemaLightSystem";
import FAQPage from "@/app/faq/page";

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
