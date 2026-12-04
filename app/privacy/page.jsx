import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Privacy/HeroSection';
import PolicySection from '@/components/Privacy/PolicySection';

export const metadata = pageMeta({
  title: "Privacy Policy | Tanumanasa Research",
  description: "How Tanumanasa Research collects, uses, stores and protects personal data submitted through this website, and your rights under India’s Digital Personal Data Protection Act, 2023.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <HeroSection />
      <PolicySection />
    </>
  );
}
