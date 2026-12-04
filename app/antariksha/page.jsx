import { pageMeta } from '@/lib/seo';
import AntarikshaHeroSection from '@/components/Antariksha/HeroSection';
import AntarikshaOverviewSection from '@/components/Antariksha/OverviewSection';
import AntarikshaRationaleSection from '@/components/Antariksha/RationaleSection';
import AntarikshaDevelopmentSection from '@/components/Antariksha/DevelopmentSection';
import AntarikshaLanguagesSection from '@/components/Antariksha/LanguagesSection';
import AntarikshaTrainingSection from '@/components/Antariksha/TrainingSection';
import AntarikshaRoadmapSection from '@/components/Antariksha/RoadmapSection';
import AntarikshaEarlyAccessSection from '@/components/Antariksha/EarlyAccessSection';

export const metadata = pageMeta({
  title: "Antariksha.ai | Foundation Models for India's Languages",
  description: "Antariksha.ai is a domain-specific foundation model family for Indian languages — language coverage, research direction, roadmap and early access.",
  path: "/antariksha",
});

export default function AntarikshaPage() {
  return (
    <>
      <AntarikshaHeroSection />
      <AntarikshaOverviewSection />
      <AntarikshaRationaleSection />
      <AntarikshaDevelopmentSection />
      <AntarikshaLanguagesSection />
      <AntarikshaTrainingSection />
      <AntarikshaRoadmapSection />
      <AntarikshaEarlyAccessSection />
    </>
  );
}
