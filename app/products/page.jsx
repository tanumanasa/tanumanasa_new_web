import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Products/HeroSection';
import FoundationModelsSection from '@/components/Products/FoundationModelsSection';
import VichayanSection from '@/components/Products/VichayanSection';
import AgentsSection from '@/components/Products/AgentsSection';
import ProductsCtaSection from '@/components/Products/ProductsCtaSection';

export const metadata = pageMeta({
  title: "Products | Antariksha.ai, Vichayan AI & Enterprise Agents | Tanumanasa",
  description: "Tanumanasa's AI products: Antariksha.ai foundation models, Vichayan AI intelligent search, and production-grade enterprise AI agents.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <HeroSection />
      <FoundationModelsSection />
      <VichayanSection />
      <AgentsSection />
      <ProductsCtaSection />
    </>
  );
}
