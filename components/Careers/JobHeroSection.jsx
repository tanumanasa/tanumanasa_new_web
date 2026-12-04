import Link from 'next/link';

export default function JobHeroSection({ job }) {
  return (
      <section style={{ background: '#F5ECE2', borderBottom: '1px solid #EFE6DB' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '100px 32px 80px' }}>
          <Link href="/careers" className="tm-link">← All open positions</Link>
          <div style={{ fontFamily: 'Manrope,sans-serif', fontSize: 11.5, letterSpacing: '.24em', color: '#97713E', margin: '28px 0 16px' }}>{job.category.toUpperCase()}</div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 52, lineHeight: 1.1, color: '#2A1620', margin: '0 0 18px', maxWidth: 800 }}>{job.title}</h1>
          <p style={{ fontFamily: 'Manrope,sans-serif', fontSize: 18, lineHeight: 1.65, color: '#6B4E5E', margin: 0, maxWidth: 700 }}>{job.summary}</p>
          <div style={{ fontFamily: 'Manrope,sans-serif', fontSize: 13, color: '#75606C', marginTop: 24 }}>{job.location} · {job.type}</div>
        </div>
      </section>
  );
}
