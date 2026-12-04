import { pageMeta } from '@/lib/seo';
import FeaturedStorySection from '@/components/Newsroom/FeaturedStorySection';

export const metadata = pageMeta({
  title: 'Tanumanasa: Building Sovereign, Multilingual AI for Bharat',
  description: 'Tanumanasa Research announces its vision for sovereign, multilingual AI rooted in Bharat and built from Odisha.',
  path: '/newsroom/tanumanasa-building-sovereign-multilingual-ai-for-bharat',
});

export default function FeaturedStoryPage() {
  return (
    <>
      <FeaturedStorySection />
    </>
  );
}
