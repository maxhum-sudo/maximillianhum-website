import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms and Conditions — Maximillian Hum',
  description: 'Terms and Conditions for maximillianhum.com and hosted interactive tools and event apps.',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-sm font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Terms and Conditions
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Effective Date: December 8, 2026
        </p>
      </div>

      <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing, browsing, or submitting information through{' '}
            <strong>maximillianhum.com</strong> or any interactive tool, demo, or event page hosted
            on this domain (collectively, the &ldquo;Site&rdquo;), operated by Maximillian Hum
            (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), you agree to be bound by
            these Terms and Conditions and our{' '}
            <Link href="/privacy" className="text-blue-600 dark:text-blue-400 underline">
              Privacy Policy
            </Link>
            . If you do not agree with these terms, please do not use the Site or submit your
            information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            2. Ownership &amp; Marketing Use of Submitted Data
          </h2>
          <p className="mb-3">
            When you enter your name, email address, topic selections, or any other information into
            a form or interactive experience on this Site, you grant Maximillian Hum (and affiliated
            ventures, including Boolean Moat Technologies) a perpetual, worldwide, royalty-free
            right to collect, retain, organize, and use that submitted information for:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Operating the tool, event connector, or experience you used;</li>
            <li>Sending event follow-ups, introductions, newsletters, product announcements, and promotional or marketing emails;</li>
            <li>Analyzing engagement and improving future tools, products, and community events.</li>
          </ul>
          <p className="mt-3">
            You represent that any email address and information you submit belongs to you and is
            accurate. You may withdraw your consent to marketing communications at any time through
            our{' '}
            <Link href="/unsubscribe" className="text-blue-600 dark:text-blue-400 underline">
              Unsubscribe page
            </Link>{' '}
            or by emailing{' '}
            <a href="mailto:maxhum@outlook.com" className="text-blue-600 dark:text-blue-400 underline">
              maxhum@outlook.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            3. Event Connectors, Demos &amp; Public Information Disclaimers
          </h2>
          <p>
            Certain pages on this Site (such as event networking connectors and interactive demos)
            provide conversation prompts, match suggestions, and short summaries compiled from
            publicly available online sources. These summaries are provided solely as informal
            icebreakers and may be incomplete, outdated, or matched to a namesake. We make no
            guarantees regarding accuracy or completeness. If you would like a summary about you
            corrected or removed, please contact{' '}
            <a href="mailto:maxhum@outlook.com" className="text-blue-600 dark:text-blue-400 underline">
              maxhum@outlook.com
            </a>{' '}
            and we will address it promptly.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            4. Acceptable Use
          </h2>
          <p>
            You agree not to misuse the Site, scrape or harvest data about other users or event
            attendees, attempt to bypass security controls, submit false third-party email
            addresses, or interfere with the normal operation of the Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            5. Intellectual Property
          </h2>
          <p>
            Unless otherwise stated, all code, copy, design elements, projects, and content on
            maximillianhum.com are the property of Maximillian Hum and may not be reproduced or
            redistributed commercially without prior written permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            6. Disclaimer of Warranties &amp; Limitation of Liability
          </h2>
          <p>
            The Site and all tools hosted on it are provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; without warranties of any kind, express or implied. To the maximum
            extent permitted by applicable law, Maximillian Hum shall not be liable for any direct,
            indirect, incidental, consequential, or special damages arising out of or relating to
            your use of (or inability to use) the Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            7. Governing Law &amp; Changes
          </h2>
          <p>
            These Terms are governed by the laws of the Province of Alberta and the applicable
            federal laws of Canada. We may update these Terms from time to time; continued use of
            the Site after changes are posted constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            8. Contact
          </h2>
          <p>
            Questions about these Terms? Email{' '}
            <a href="mailto:maxhum@outlook.com" className="text-blue-600 dark:text-blue-400 underline">
              maxhum@outlook.com
            </a>{' '}
            or visit the{' '}
            <Link href="/unsubscribe" className="text-blue-600 dark:text-blue-400 underline">
              Unsubscribe page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
