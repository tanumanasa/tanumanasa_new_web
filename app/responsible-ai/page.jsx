import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/ResponsibleAI/HeroSection';
import PrinciplesSection from '@/components/ResponsibleAI/PrinciplesSection';

export const metadata = pageMeta({
  title: "Responsible AI | Tanumanasa Research",
  description: "The principles that guide how Tanumanasa builds, evaluates and deploys AI — data with consent, honest evaluation, safety, human oversight and transparency.",
  path: "/responsible-ai",
});

export default function ResponsibleAiPage() {
  return (
    <>
      <HeroSection />
      <PrinciplesSection />
    </>
  );
}
