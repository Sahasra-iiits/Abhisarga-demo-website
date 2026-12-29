import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ImpactCounters } from "@/components/home/ImpactCounters";
import { FeaturedEventsSection } from "@/components/home/FeaturedEventsSection";
import { TimelinePreview } from "@/components/home/TimelinePreview";
import { SponsorMarquee } from "@/components/home/SponsorMarquee";
import FAQPage from "@/app/faq/page";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ImpactCounters />
      <FeaturedEventsSection />
      <TimelinePreview />
      <SponsorMarquee />
      <FAQPage />
    </>
  );
}
