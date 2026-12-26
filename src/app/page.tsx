import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ImpactCounters } from "@/components/home/ImpactCounters";
import { FeaturedEventsSection } from "@/components/home/FeaturedEventsSection";
import { FeaturedPhotosWall } from "@/components/home/FeaturedPhotosWall";
import { SponsorMarquee } from "@/components/home/SponsorMarquee";
import { TimelinePreview } from "@/components/home/TimelinePreview";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ImpactCounters />
      <FeaturedEventsSection />
      <FeaturedPhotosWall />
      <SponsorMarquee />
      <TimelinePreview />
      <FinalCTA />
    </>
  );
}
