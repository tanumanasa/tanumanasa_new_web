'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { FiMail } from 'react-icons/fi';
import { updateEnquiryEmailSent } from '@/app/admin/actions';
import AdminSelect from '@/app/admin/AdminSelect';

const EMAIL_STATUS_OPTIONS = [
  { value: '0', label: 'Not sent', dot: true, toneClass: 's-notsent' },
  { value: '1', label: 'Sent', dot: true, toneClass: 's-sent' },
];

export default function EnquiryEmailCell({ id, email, emailSent }) {
  const router = useRouter();
  const initial = emailSent ? '1' : '0';
  const [current, setCurrent] = useState(initial);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setCurrent(emailSent ? '1' : '0');
  }, [emailSent]);

  function handleChange(nextValue) {
    if (nextValue === current) return;
    const previous = current;
    setCurrent(nextValue);
    startTransition(async () => {
      const result = await updateEnquiryEmailSent(id, nextValue);
      if (!result?.ok) {
        setCurrent(previous);
        return;
      }
      router.refresh();
    });
  }

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(`Re: your enquiry #${id}`)}`;

  return (
    <div className="adm-email-cell">
      <a
        href={mailtoHref}
        className="adm-icon-btn"
        aria-label={`Send mail to ${email}`}
        title={`Send mail to ${email}`}
      >
        <FiMail aria-hidden="true" />
      </a>
      <AdminSelect
        variant="pill"
        ariaLabel={`Email status for enquiry #${id}`}
        value={current}
        options={EMAIL_STATUS_OPTIONS}
        disabled={isPending}
        onChange={handleChange}
      />
    </div>
  );
}
