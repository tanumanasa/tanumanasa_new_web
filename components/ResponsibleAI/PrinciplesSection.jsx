export default function PrinciplesSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <article className="tm-prose">
        <p className="upd">Last updated: 27 September 2026</p>
        <h2>Built for India’s people and contexts</h2>
        <p>We design for India’s languages, cultures and realities from the start — including low-resource and tribal languages that AI has often ignored.</p>
        <h2>Data with consent and provenance</h2>
        <p>We favour representative, ethically sourced and well-documented data. Datasets we release carry cards describing their sources, licences and known limitations.</p>
        <h2>Honest evaluation</h2>
        <p>We publish results only after verification, alongside methodology and baselines, and we report limitations as clearly as strengths.</p>
        <h2>Safety and alignment</h2>
        <p>Models are aligned and evaluated for harmful outputs, bias across languages and communities, and misuse risks before release.</p>
        <h2>Human oversight</h2>
        <p>In enterprise deployments, people remain in charge of consequential decisions. Our agents include approval points and full audit trails.</p>
        <h2>Privacy and security</h2>
        <p>Client data stays in client environments by default and is never used to train shared models without explicit written consent.</p>
        <h2>Transparency</h2>
        <p>Each model release ships with a model card describing intended use, training approach, evaluation and known limitations.</p>
        <h2>Accountability</h2>
        <p>{"If you have a concern about how our AI behaves, write to "}<a href="mailto:Contact@tanumanasa.com">Contact@tanumanasa.com</a>. <span style={{whiteSpace:"nowrap"}}>We review every report.</span></p>
      </article>
    </div>
  );
}
