'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { STATUSES } from '@/lib/config';
import { updateEnquiryStatus } from '@/app/admin/actions';
import AdminSelect from '@/app/admin/AdminSelect';

const STATUS_OPTIONS = Object.entries(STATUSES).map(([value, label]) => ({
  value,
  label,
  dot: true,
  toneClass: `s-${value}`,
}));

export default function EnquiryStatusSelect({ id, status }) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setCurrent(status);
  }, [status]);

  function handleChange(nextStatus) {
    if (nextStatus === current) return;
    const previous = current;
    setCurrent(nextStatus);
    startTransition(async () => {
      const result = await updateEnquiryStatus(id, nextStatus);
      if (!result?.ok) {
        setCurrent(previous);
        return;
      }
      router.refresh();
    });
  }

  return (
    <AdminSelect
      variant="pill"
      ariaLabel={`Update status for enquiry #${id}`}
      value={current}
      options={STATUS_OPTIONS}
      disabled={isPending}
      onChange={handleChange}
    />
  );
}
