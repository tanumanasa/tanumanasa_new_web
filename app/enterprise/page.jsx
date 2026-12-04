import { pageMeta } from '@/lib/seo';
import EnterpriseHeroSection from '@/components/Enterprise/HeroSection';
import EnterpriseServicesSection from '@/components/Enterprise/ServicesSection';
import EnterpriseFrameworkSection from '@/components/Enterprise/FrameworkSection';
import EnterpriseCredentialsSection from '@/components/Enterprise/CredentialsSection';
import EnterpriseConsultationSection from '@/components/Enterprise/ConsultationSection';

export const metadata = pageMeta({
  title: "Enterprise AI Consulting & Transformation | Tanumanasa",
  description: "AI strategy, agent development, GenAI adoption and cloud migration — Tanumanasa helps enterprises move from pilot to production, responsibly.",
  path: "/enterprise",
});

export default function EnterprisePage() {
  return (
    <>
      <EnterpriseHeroSection />
      <EnterpriseServicesSection />
      <EnterpriseFrameworkSection />
      <EnterpriseCredentialsSection />
      <EnterpriseConsultationSection />
    </>
  );
}
