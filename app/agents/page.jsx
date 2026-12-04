import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Agents/HeroSection';
import OverviewSection from '@/components/Agents/OverviewSection';
import CapabilitiesSection from '@/components/Agents/CapabilitiesSection';
import WorkflowSection from '@/components/Agents/WorkflowSection';
import TrustSection from '@/components/Agents/TrustSection';
import DemoSection from '@/components/Agents/DemoSection';

export const metadata = pageMeta({
  title: "Enterprise AI Agents | Production Agents with Human Oversight | Tanumanasa",
  description: "Production-grade AI agents for document processing, multilingual customer support, internal knowledge and process automation — deployed securely on your cloud with humans in the loop.",
  path: "/agents",
});

export default function AgentsPage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <CapabilitiesSection />
      <WorkflowSection />
      <TrustSection />
      <DemoSection />
    </>
  );
}
