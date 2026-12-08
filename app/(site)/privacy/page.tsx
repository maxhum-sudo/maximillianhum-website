import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Maximillian Hum',
  description: 'Privacy Policy explaining how maximillianhum.com collects, uses, stores, and lets you opt out of communications.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-sm font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Effective Date: December 8, 2026
        </p>
      </div>

      <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            1. Who We Are
          </h2>
          <p>
            This Privacy Policy describes how Maximillian Hum (&ldquo;we,&rdquo; &ldquo;us,&rdquo;
            or &ldquo;our&rdquo;), based in Calgary, Alberta, Canada, collects, uses, and manages
            information submitted on <strong>maximillianhum.com</strong> and its hosted tools and
            event pages.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            2. Information We Collect
          </h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong>Information you submit:</strong> Your name, email address, topic selections,
              consent timestamps, and the page you checked in from.
            </li>
            <li>
              <strong>Local browser preferences:</strong> Some interactive tools store lightweight
              state (such as &ldquo;Met&rdquo; check-offs) locally in your browser&apos;s{' '}
              <code>localStorage</code>.
            </li>
            <li>
              <strong>Standard hosting logs:</strong> Our infrastructure providers (such as GitHub
              Pages and Cloudflare) may process standard request metadata like IP address and user
              agent to serve and protect the Site.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            3. How We Use Your Information
          </h2>
          <p className="mb-3">
            By submitting your name and email on this Site, you consent to our collection and use of
            that information for:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Providing the interactive tool or event networking experience;</li>
            <li>
              Sending follow-up messages, newsletters, event invites, product updates, and marketing
              communications from Maximillian Hum and affiliated ventures (including Boolean Moat
              Technologies);
            </li>
            <li>Maintaining suppression lists so unsubscribe requests are honored permanently;</li>
            <li>Measuring tool usage and improving future events and demos.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            4. Storage &amp; Service Providers
          </h2>
          <p>
            Submitted contact records and unsubscribe preferences are stored using Cloudflare
            Workers infrastructure, and static pages are served via GitHub Pages. Your data may be
            processed on servers located outside Canada (including the United States) and may be
            subject to the laws of those jurisdictions. We do not sell your personal information to
            third-party data brokers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            5. Unsubscribing &amp; Your Privacy Rights
          </h2>
          <p className="mb-3">
            You can opt out of marketing and follow-up emails at any time—no questions asked—using
            our{' '}
            <Link href="/unsubscribe" className="text-blue-600 dark:text-blue-400 underline">
              Unsubscribe page
            </Link>
            . Once submitted, your email is immediately added to our suppression list and excluded
            from future marketing exports.
          </p>
          <p>
            You may also request access to, correction of, or full deletion of your personal
            information (or request removal of any publicly compiled event bio) by emailing{' '}
            <a href="mailto:maxhum@outlook.com" className="text-blue-600 dark:text-blue-400 underline">
              maxhum@outlook.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            6. Retention &amp; Updates
          </h2>
          <p>
            We retain submitted contact records until you request deletion, while retaining
            unsubscribe records as needed to ensure you are not contacted again. We may update this
            Privacy Policy periodically, with the latest effective date shown at the top of this
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
