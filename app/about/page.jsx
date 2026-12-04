import { pageMeta } from '@/lib/seo';
import AboutHeroSection from '@/components/About/HeroSection';
import AboutStorySection from '@/components/About/StorySection';
import AboutMissionVisionSection from '@/components/About/MissionVisionSection';
import AboutLeadershipSection from '@/components/About/LeadershipSection';
import AboutConvictionsSection from '@/components/About/ConvictionsSection';
import AboutVisionCtaSection from '@/components/About/VisionCtaSection';

export const metadata = pageMeta({
  title: "About Tanumanasa | India's Deep-Tech AI Research Company",
  description: "From Kendujhar to global AI — the story, mission and vision of Tanumanasa Research, an Odisha-born foundation-model lab and enterprise AI partner.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutStorySection />
      <AboutMissionVisionSection />
      <AboutLeadershipSection />
      <AboutConvictionsSection />
      <AboutVisionCtaSection />
    </>
  );
}
