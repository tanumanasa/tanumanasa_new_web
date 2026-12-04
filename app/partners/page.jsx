import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Partners/HeroSection';
import NetworkSection from '@/components/Partners/NetworkSection';
import EcosystemSection from '@/components/Partners/EcosystemSection';
import PartnersCtaSection from '@/components/Partners/PartnersCtaSection';

export const metadata = pageMeta({
  title: "Partners & Ecosystem | Tanumanasa",
  description: "The institutions, programmes, and collaborators that form Tanumanasa's working ecosystem.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <HeroSection />
      <NetworkSection />
      <EcosystemSection />
      <PartnersCtaSection />
    </>
  );
}
