import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Cloud/HeroSection';
import CloudServicesSection from '@/components/Cloud/CloudServicesSection';
import SecuritySection from '@/components/Cloud/SecuritySection';
import CloudCtaSection from '@/components/Cloud/CloudCtaSection';

export const metadata = pageMeta({
  title: "AWS Partner | Cloud & GenAI Infrastructure | Tanumanasa",
  description: "As an AWS Partner, Tanumanasa delivers cloud modernisation, GenAI infrastructure, GPU compute and managed services for AI at scale.",
  path: "/cloud",
});

export default function CloudPage() {
  return (
    <>
      <HeroSection />
      <CloudServicesSection />
      <SecuritySection />
      <CloudCtaSection />
    </>
  );
}
