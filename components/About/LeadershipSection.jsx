import Link from 'next/link';
import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6';
import { SiHuggingface } from 'react-icons/si';

const LEADERSHIP_SOCIAL = [
  ['LinkedIn', 'https://www.linkedin.com/company/tanumanasa/', FaLinkedinIn],
  ['X', 'https://x.com/tanumanasa_', FaXTwitter],
  ['Hugging Face', 'https://huggingface.co/tanumanasa', SiHuggingface],
  ['GitHub', 'https://github.com/tanumanasa', FaGithub],
  ['YouTube', 'https://youtube.com/@tanumanasa', FaYoutube],
];

export default function AboutLeadershipSection() {
  return (
    <section className="tm-leadership" aria-labelledby="tm-leadership-title">
      <div className="tm-leadership-inner" data-reveal="">
        <div className="tm-leadership-heading">
          <div className="tm-leadership-eyebrow">VISIONARY LEADERSHIP</div>
          <h2 id="tm-leadership-title">Meet the Founder</h2>
          <p>A legacy of research, bold ideas, and building a more sovereign AI future for Bharat.</p>
        </div>
        <article className="tm-founder-card">
          <div className="tm-founder-portrait" role="img" aria-label="Founder portrait placeholder for Abinash Das">
            <span className="tm-founder-initials">AD</span>
            <span className="tm-founder-origin">FOUNDED IN ODISHA</span>
          </div>
          <div className="tm-founder-story">
            <h3>Abinash Das</h3>
            <div className="tm-founder-role">FOUNDER &amp; CEO</div>
            <blockquote>
              “India should not only use the world&apos;s AI — it should build its own, in its own languages, on its own terms.”
            </blockquote>
            <p>Abinash Das founded Tanumanasa Research in Odisha with a single conviction — that India should build its own foundation models, in its own languages. He leads the company&apos;s work across Antariksha.ai, applied research and enterprise AI.</p>
            <Link href="/vision" className="tm-founder-link">Read the Founder Vision <span aria-hidden="true">→</span></Link>
          </div>
          <aside className="tm-founder-brand" aria-label="Tanumanasa Research social links">
            <img src="/assets/tanumanasa-mark.svg" alt="" width="112" height="112" loading="lazy" />
            <div className="tm-founder-brand-name">TANUMANASA</div>
            <div className="tm-founder-brand-tagline">Building Sovereign AI</div>
            <div className="tm-founder-social-title">CONNECT &amp; FOLLOW</div>
            <div className="tm-founder-social">
              {LEADERSHIP_SOCIAL.map(([name, url, Icon]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`} title={name}>
                  <Icon aria-hidden="true" focusable="false" />
                </a>
              ))}
            </div>
          </aside>
        </article>
      </div>
    </section>
  );
}
