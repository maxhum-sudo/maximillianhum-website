import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Maximillian Hum. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-gray-900 dark:hover:text-white transition">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-white transition">
              Privacy
            </Link>
            <Link href="/unsubscribe" className="hover:text-gray-900 dark:hover:text-white transition">
              Unsubscribe
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
