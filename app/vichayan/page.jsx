import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Vichayan/HeroSection';
import OverviewSection from '@/components/Vichayan/OverviewSection';
import ArchitectureSection from '@/components/Vichayan/ArchitectureSection';
import UseCasesSection from '@/components/Vichayan/UseCasesSection';
import TrustSection from '@/components/Vichayan/TrustSection';
import DemoSection from '@/components/Vichayan/DemoSection';

export const metadata = pageMeta({
  title: "Vichayan AI | Multilingual Search & Reasoning with Citations | Tanumanasa",
  description: "Vichayan AI is intelligent search and reasoning over your own documents and data, across Indian languages, with every answer tied to its source. Secure deployment in your environment.",
  path: "/vichayan",
});

export default function VichayanPage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <ArchitectureSection />
      <UseCasesSection />
      <TrustSection />
      <DemoSection />
    </>
  );
}
