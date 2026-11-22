import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const pageTitle = isPrivacy ? 'Privacy Policy (Draft)' : 'Terms of Use (Draft)';

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={`Draft ${isPrivacy ? 'Privacy Policy' : 'Terms of Use'} template for ${siteConfig.brand.companyName}.`}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-[#0F172A] dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-slate-100">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <div>
              <p className="font-semibold">Draft Document — Not Reviewed Legal Advice</p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                This page is a structured draft provided for informational review. Replace these sections with policies reviewed by qualified legal counsel before finalizing commercial legal terms.
              </p>
            </div>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm text-[#0F172A]/65 dark:text-slate-400">
            {siteConfig.brand.companyName} · {siteConfig.brand.location}
          </p>

          {isPrivacy ? (
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#0F172A]/80 dark:text-slate-300">
              <section className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  1. Inquiry Data & Browser Storage
                </h2>
                <p>
                  When the contact form endpoint is configured, inquiry details entered on the Contact page are transmitted via HTTPS to Formspree solely to deliver email notifications for responding to your request. This website does not store submitted personal information in browser storage; <code className="font-mono text-xs">localStorage</code> is used only to remember your light or dark display preference.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  2. Inquiry Processing & Retention (Draft)
                </h2>
                <p>
                  [Insert finalized description of how inquiry form submissions, business email correspondence, and telephone inquiries are processed, stored, and retained under applicable privacy legislation.]
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  3. Contact for Privacy Questions (Draft)
                </h2>
                <p>
                  For privacy questions regarding {siteConfig.brand.companyName}, contact{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-[#059669] underline dark:text-[#22D3EE]"
                  >
                    {siteConfig.contact.email}
                  </a>{' '}
                  or telephone{' '}
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-medium text-[#059669] underline dark:text-[#22D3EE]"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  .
                </p>
              </section>
            </div>
          ) : (
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#0F172A]/80 dark:text-slate-300">
              <section className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  1. Informational Purpose
                </h2>
                <p>
                  Content on this website provides an overview of enterprise AI, software rollout, automation, and managed support capabilities offered under {siteConfig.brand.companyName}. Nothing on this website constitutes a binding offer, service-level commitment, or legal representation.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  2. Intellectual Property & Third-Party Marks (Draft)
                </h2>
                <p>
                  [Insert finalized intellectual property terms.] References to third-party cloud platforms and software tools describe technical capabilities only and do not imply vendor affiliation or endorsement.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  3. Governing Law (Draft)
                </h2>
                <p>
                  [Insert finalized governing jurisdiction clause once reviewed by qualified legal counsel.]
                </p>
              </section>
            </div>
          )}

          <div className="mt-10 border-t border-[#0F172A]/10 pt-6 dark:border-white/10">
            <Link
              to="/"
              className="text-sm font-semibold text-[#059669] hover:text-[#0F172A] dark:text-[#22D3EE] dark:hover:text-white"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
