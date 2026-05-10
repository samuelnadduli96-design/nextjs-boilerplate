'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function CallbackContent() {
  const searchParams = useSearchParams();
  const orderTrackingId = searchParams.get('OrderTrackingId');
  const merchantReference = searchParams.get('OrderMerchantReference');
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderTrackingId) {
      fetch(`/api/status?orderTrackingId=${orderTrackingId}`)
        .then(res => res.json())
        .then(data => {
          setStatus(data.payment_status_description || data.message);
          setLoading(false);
        })
        .catch(() => {
          setStatus('Failed to verify status');
          setLoading(false);
        });
    }
  }, [orderTrackingId]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
      <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl bg-white p-8 shadow-xl dark:bg-zinc-900 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          {loading ? 'Verifying...' : status === 'Completed' ? 'Thank You!' : 'Payment Update'}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          {loading
            ? 'We are checking your payment status...'
            : status === 'Completed'
              ? 'Your support has been successfully processed.'
              : `Status: ${status}`}
        </p>

        <div className="flex flex-col gap-2 text-sm text-zinc-500 text-left w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-lg">
          <p><strong>Tracking ID:</strong> {orderTrackingId}</p>
          <p><strong>Reference:</strong> {merchantReference}</p>
        </div>

        <Link
          href="/"
          className="flex h-12 w-full items-center justify-center rounded-full bg-zinc-900 px-5 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default function CallbackPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CallbackContent />
    </Suspense>
  );
}
