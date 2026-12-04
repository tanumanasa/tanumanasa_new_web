import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Vision/HeroSection';
import VisionSection from '@/components/Vision/VisionSection';
import VisionCtaSection from '@/components/Vision/VisionCtaSection';

export const metadata = pageMeta({
  title: "A Vision for India's AI Future | Abinash Das, Tanumanasa",
  description: "Founder Abinash Das on sovereign AI, Indian-language foundation models, and building world-class AI from Odisha.",
  path: "/vision",
  type: 'article',
});

export default function VisionPage() {
  return (
    <>
      <HeroSection />
      <VisionSection />
      <VisionCtaSection />
    </>
  );
}
