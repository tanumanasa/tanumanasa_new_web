import { notFound } from 'next/navigation';
import { getJob, JOBS } from '@/lib/jobs';
import { pageMeta } from '@/lib/seo';

import JobDetailsPage from '@/components/Careers/JobDetailsPage';

export function generateStaticParams() {
  return JOBS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const job = getJob(params.slug);
  if (!job) return {};
  return pageMeta({
    title: `${job.title} | Careers at Tanumanasa`,
    description: `${job.summary}. Apply to join Tanumanasa Research.`,
    path: `/careers/${job.slug}`,
  });
}

export default function JobPage({ params }) {
  const job = getJob(params.slug);
  if (!job) notFound();

  return <JobDetailsPage job={job} />;
}
