import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Research/HeroSection';
import ResearchOverviewSection from '@/components/Research/ResearchOverviewSection';
import ResearchAreasSection from '@/components/Research/ResearchAreasSection';
import ManifestoSection from '@/components/Research/ManifestoSection';
import ResearchCtaSection from '@/components/Research/ResearchCtaSection';

export const metadata = pageMeta({
  title: "Research Lab | Tanumanasa AI Research",
  description: "Foundation models, agentic AI, multimodal, scientific and mining AI, and AI safety — the research directions behind Tanumanasa's work.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <HeroSection />
      <ResearchOverviewSection />
      <ResearchAreasSection />
      <ManifestoSection />
      <ResearchCtaSection />
    </>
  );
}
