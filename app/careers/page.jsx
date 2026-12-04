import { pageMeta } from '@/lib/seo';
import HeroSection from '@/components/Careers/HeroSection';
import OverviewSection from '@/components/Careers/OverviewSection';
import OpenRolesSection from '@/components/Careers/OpenRolesSection';
import CultureSection from '@/components/Careers/CultureSection';

export const metadata = pageMeta({
  title: "Careers | Build India's AI Future at Tanumanasa",
  description: "Join Tanumanasa — open roles, internships and research fellowships building Bharat's next foundation models from Odisha.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <OpenRolesSection />
      <CultureSection />
    </>
  );
}
