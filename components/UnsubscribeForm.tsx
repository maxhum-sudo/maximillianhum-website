'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const UNSUBSCRIBE_ENDPOINT =
  'https://founder-night-261208-checkins.maxhum8.workers.dev/api/unsubscribe';

export default function UnsubscribeForm() {
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const preset = params.get('email');
      if (preset) setEmail(preset.trim());
    } catch {
      // Ignore query parse errors
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch(UNSUBSCRIBE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: trimmed,
          reason: reason.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not process unsubscribe request.');
      }
      setStatus('success');
      setMessage(`${data.email} has been unsubscribed from future marketing emails.`);
    } catch (err) {
      setStatus('error');
      setMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please email maxhum@outlook.com to be removed immediately.'
      );
    }
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 sm:p-8 shadow-sm">
      {status === 'success' ? (
        <div className="space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300">
            Unsubscribed
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            You&apos;re off the list
          </h2>
          <p className="text-gray-700 dark:text-gray-300">{message}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            If you also want your record fully deleted, email{' '}
            <a
              href="mailto:maxhum@outlook.com"
              className="text-blue-600 dark:text-blue-400 underline"
            >
              maxhum@outlook.com
            </a>
            .
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              &larr; Return to maximillianhum.com
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label
              htmlFor="unsub-email"
              className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1.5"
            >
              Email address
            </label>
            <input
              id="unsub-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="unsub-reason"
              className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1.5"
            >
              Optional feedback <span className="font-normal text-gray-400">(optional)</span>
            </label>
            <input
              id="unsub-reason"
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Too many emails, not relevant, etc."
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {status === 'error' && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-300"
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-2.5 px-4 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {status === 'submitting' ? 'Processing...' : 'Unsubscribe me'}
          </button>

          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            See our{' '}
            <Link href="/privacy" className="underline">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/terms" className="underline">
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
