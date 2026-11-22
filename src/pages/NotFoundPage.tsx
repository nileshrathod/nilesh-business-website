import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" />
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="font-mono text-xs font-semibold text-[#059669] dark:text-[#22D3EE]">
            404
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-400">
            The page you requested could not be located. Use the navigation above or return to the homepage.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-[#07131A] transition-opacity hover:opacity-90"
            >
              Go to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#0F172A]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] dark:border-white/15 dark:bg-[#121A22] dark:text-white dark:hover:bg-[#1F282F]"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
