import type { Metadata } from 'next';
import UnsubscribeForm from '@/components/UnsubscribeForm';

export const metadata: Metadata = {
  title: 'Unsubscribe — Maximillian Hum',
  description: 'Opt out of marketing and follow-up emails from maximillianhum.com.',
};

export default function UnsubscribePage() {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8 text-center">
        <p className="text-sm font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          Email Preferences
        </p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Unsubscribe
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Enter your email below to opt out of future marketing and follow-up emails from
          Maximillian Hum.
        </p>
      </div>

      <UnsubscribeForm />
    </div>
  );
}
