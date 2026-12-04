import { pageMeta } from '@/lib/seo';
import ContactHeroSection from '@/components/Contact/HeroSection';
import ContactSwitcher from '@/components/Contact/ContactSwitcher';

export const metadata = pageMeta({
  title: "Contact Tanumanasa | Partnership, Enterprise & Media",
  description: "Get in touch with Tanumanasa Research — government partnership, research collaboration, enterprise AI, startup support and media enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactSwitcher />
    </>
  );
}
