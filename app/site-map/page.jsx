import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/SiteMap/HeroSection';
import LinksSection from '@/components/SiteMap/LinksSection';

export const metadata = pageMeta({
  title: "Sitemap | Tanumanasa Research",
  description: "Browse the complete Tanumanasa Research sitemap, including our AI products, research, enterprise services, newsroom, careers and contact pages.",
  path: "/site-map",
});

export default function SiteMapPage() {
  return (
    <>
      <HeroSection />
      <LinksSection />
    </>
  );
}
