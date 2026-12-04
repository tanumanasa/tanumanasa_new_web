import { pageMeta } from '@/lib/seo';
import IndustriesHeroSection from '@/components/Industries/HeroSection';
import IndustryNavigationSection from '@/components/Industries/NavigationSection';
import MiningSection from '@/components/Industries/MiningSection';
import EducationSection from '@/components/Industries/EducationSection';
import HealthcareSection from '@/components/Industries/HealthcareSection';
import GovernmentSection from '@/components/Industries/GovernmentSection';
import ManufacturingSection from '@/components/Industries/ManufacturingSection';
import ResearchInstitutionsSection from '@/components/Industries/ResearchInstitutionsSection';
import IndustriesCtaSection from '@/components/Industries/CtaSection';

export const metadata = pageMeta({
  title: "AI by Industry | Mining, Healthcare, Government & more | Tanumanasa",
  description: "How Tanumanasa applies AI across mining, education, healthcare, government, manufacturing and research institutions.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHeroSection />
      <IndustryNavigationSection />
      <MiningSection />
      <EducationSection />
      <HealthcareSection />
      <GovernmentSection />
      <ManufacturingSection />
      <ResearchInstitutionsSection />
      <IndustriesCtaSection />
    </>
  );
}
