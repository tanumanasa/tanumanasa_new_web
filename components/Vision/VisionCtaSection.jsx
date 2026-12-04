import Link from 'next/link';
import NetworkBackground from '@/components/NetworkBackground';

export default function VisionCtaSection() {
  return (
    <section className="tm-vision-cta">
      <NetworkBackground />
      <div className="tm-vision-cta-content" data-reveal="">
        <h2>Build this with us.</h2>
        <div className="tm-vision-cta-actions">
          <Link className="tm-vision-cta-primary" href="/contact?intent=partnership">Partner with us</Link>
          <Link className="tm-vision-cta-secondary" href="/research">Read our research</Link>
        </div>
      </div>
    </section>
  );
}
