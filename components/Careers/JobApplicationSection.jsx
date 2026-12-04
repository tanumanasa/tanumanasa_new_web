import ContactForm from '@/components/ContactForm';

export default function JobApplicationSection({ job }) {
  return (
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px 110px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} data-cols="2" data-wrap="" data-sec="">
        <div style={{ fontFamily: 'Manrope,sans-serif', color: '#6B4E5E', lineHeight: 1.75 }}>
          {job.introduction?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {job.languages && (
            <>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#2A1620', fontSize: 30, margin: '46px 0 18px' }}>Languages of interest</h2>
              <ul>{job.languages.map((language) => <li key={language}>{language}</li>)}</ul>
            </>
          )}
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#2A1620', fontSize: 30, margin: '0 0 18px' }}>What you&apos;ll do</h2>
          <ul>{job.duties.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#2A1620', fontSize: 30, margin: '46px 0 18px' }}>What you&apos;ll bring</h2>
          <ul>{job.requirements.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div style={{ background: '#fff', border: '1px solid #EFE6DB', borderRadius: 16, padding: '36px 32px' }} data-formcard="">
          <div style={{ fontFamily: 'Manrope,sans-serif', fontSize: 11, letterSpacing: '.2em', color: '#920D54', marginBottom: 8 }}>APPLICATION</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 28, color: '#2A1620', margin: '0 0 22px' }}>Apply for this role</h2>
          <ContactForm
            id={`job-${job.slug}`}
            intent="careers"
            detailLabel="Role"
            detailValue={job.title}
            detailPlaceholder={job.title}
            messageLabel="Application note (include a CV, LinkedIn or portfolio link)"
            buttonLabel="Submit application"
            rows={6}
          />
        </div>
      </section>
  );
}
