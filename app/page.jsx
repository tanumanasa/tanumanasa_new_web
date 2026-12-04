import { pageMeta } from '@/lib/seo';
import { SITE_URL } from '@/lib/config';
import HeroSection from '@/components/Home/HeroSection';
import ProductsSection from '@/components/Home/ProductsSection';
import LanguageSection from '@/components/Home/LanguageSection';
import DisciplinesSection from '@/components/Home/DisciplinesSection';
import ImpactSection from '@/components/Home/ImpactSection';
import FounderQuoteSection from '@/components/Home/FounderQuoteSection';
import ResearchUpdatesSection from '@/components/Home/ResearchUpdatesSection';
import ContactCtaSection from '@/components/Home/ContactCtaSection';

export const metadata = pageMeta({
  title: "Tanumanasa | Building Bharat's Next Foundation Models",
  description: "Deep-tech AI research from Odisha — Antariksha.ai foundation models for India's languages, enterprise AI, and technological independence for India. IndiaAI-backed, AWS Partner.",
  openGraphDescription: "Tanumanasa Research builds Antariksha.ai foundation models for India's languages and secure enterprise AI, advancing responsible AI from Odisha.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Tanumanasa Research Pvt. Ltd.\",\"description\":\"Deep-tech AI research organisation building foundation models for Indian languages.\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"3rd Floor, Tower-A, Odisha Startup Incubation Centre (O-HUB), SEZ Road\",\"addressLocality\":\"Bhubaneswar\",\"postalCode\":\"751024\",\"addressRegion\":\"Odisha\",\"addressCountry\":\"IN\"},\"logo\":\"" + SITE_URL + "/assets/tanumanasa-mark.svg\",\"url\":\"" + SITE_URL + "/\",\"sameAs\":[]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Tanumanasa Research\",\"url\":\"" + SITE_URL + "/\"}" }} />
      <HeroSection />
      <ProductsSection />
      <LanguageSection />
      <DisciplinesSection />
      <ImpactSection />
      <FounderQuoteSection />
      <ResearchUpdatesSection />
      <ContactCtaSection />
    </>
  );
}
