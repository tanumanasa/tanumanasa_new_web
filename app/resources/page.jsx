import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Resources/HeroSection';
import ResourceListSection from '@/components/Resources/ResourceListSection';
import SubscribeSection from '@/components/Resources/SubscribeSection';

export const dynamic = 'force-dynamic';

export const metadata = pageMeta({
  title: "Resources | Essays, Product Briefs & AI Guides | Tanumanasa",
  description: "Essays, product briefs, research positions, practical AI guides and public code from Tanumanasa.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <HeroSection />
      <ResourceListSection />
      <SubscribeSection />
    </>
  );
}
