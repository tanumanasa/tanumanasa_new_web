import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Newsroom/HeroSection';
import NewsListSection from '@/components/Newsroom/NewsListSection';

export const dynamic = 'force-dynamic';

export const metadata = pageMeta({
  title: "Newsroom | Tanumanasa Announcements & Press",
  description: "Public announcements, press resources and media contact details from Tanumanasa Research.",
  path: "/newsroom",
});

export default function NewsroomPage() {
  return (
    <>
      <HeroSection />
      <NewsListSection />
    </>
  );
}
