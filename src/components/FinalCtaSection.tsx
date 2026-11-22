import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-cta-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#0F172A]/15 bg-[#1F282F] px-6 py-12 text-white sm:px-12 sm:py-16 dark:border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10B981] via-[#06B6D4] to-[#10B981]"
          />
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <BrandLogo surface="dark" size="footer" />
            </div>
            <h2
              id="final-cta-heading"
              className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance"
            >
              {siteConfig.finalCta.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.finalCta.supportingText}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={siteConfig.finalCta.buttonPath}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-[#07131A] transition-opacity duration-150 hover:opacity-90"
              >
                <span>{siteConfig.finalCta.buttonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10"
              >
                Explore Our Solutions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
