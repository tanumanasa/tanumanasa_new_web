import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Terms/HeroSection';
import TermsSection from '@/components/Terms/TermsSection';

export const metadata = pageMeta({
  title: "Terms of Use | Tanumanasa Research",
  description: "Terms governing the use of the Tanumanasa Research website and its content.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <HeroSection />
      <TermsSection />
    </>
  );
}
