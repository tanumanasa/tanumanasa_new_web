import JobApplicationSection from './JobApplicationSection';
import JobHeroSection from './JobHeroSection';

export default function JobDetailsPage({ job }) {
  return (
    <main style={{ background: '#FFFDFB' }}>
      <JobHeroSection job={job} />
      <JobApplicationSection job={job} />
    </main>
  );
}
