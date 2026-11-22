import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/IconMap';
import { FinalCtaSection } from '../components/FinalCtaSection';

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    if (selectedCategory !== 'all' && selectedCategory !== targetId) {
      setSelectedCategory('all');
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [hash, selectedCategory]);

  const visibleServices =
    selectedCategory === 'all'
      ? siteConfig.services
      : siteConfig.services.filter((service) => service.id === selectedCategory);

  return (
    <>
      <SeoHead
        title="Services"
        description={`Explore ${siteConfig.brand.companyName} core services: AI Implementation, Enterprise Software Rollout, and Managed Support.`}
      />

      <section className="border-b border-[#0F172A]/10 bg-white pt-12 pb-14 sm:pt-16 sm:pb-16 dark:border-white/10 dark:bg-[#0B1117]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
              Services
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-[#0F172A] text-balance dark:text-white">
              Enterprise AI, Software Rollout, and Managed Support Built for Reliability
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0F172A]/75 sm:text-lg dark:text-slate-300">
              {siteConfig.brand.companyName} organizes delivery around three focused pillars—helping organizations deploy practical AI, execute structured enterprise rollouts, and maintain stable day-to-day operations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by pillar"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#0F172A] text-white dark:bg-gradient-to-r dark:from-[#10B981] dark:to-[#06B6D4] dark:text-[#07131A]'
                  : 'border border-[#0F172A]/15 bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100 dark:border-white/15 dark:bg-[#121A22] dark:text-slate-300 dark:hover:bg-[#1F282F]'
              }`}
            >
              All Services ({siteConfig.services.length})
            </button>
            {siteConfig.services.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === service.id}
                onClick={() => setSelectedCategory(service.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === service.id
                    ? 'bg-[#0F172A] text-white dark:bg-gradient-to-r dark:from-[#10B981] dark:to-[#06B6D4] dark:text-[#07131A]'
                    : 'border border-[#0F172A]/15 bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100 dark:border-white/15 dark:bg-[#121A22] dark:text-slate-300 dark:hover:bg-[#1F282F]'
                }`}
              >
                {service.number}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl border border-[#0F172A]/10 bg-white p-6 sm:p-10 dark:border-white/10 dark:bg-[#121A22]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#F8FAFC] text-[#059669] dark:border-white/10 dark:bg-[#1F282F] dark:text-[#22D3EE]">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#0F172A]/55 dark:text-slate-400">
                      Pillar {service.number}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-white">
                    {service.title}
                  </h2>

                  <p className="text-xs font-semibold text-[#059669] dark:text-[#22D3EE]">
                    {service.positioning}
                  </p>

                  <p className="text-sm leading-relaxed text-[#0F172A]/80 sm:text-base dark:text-slate-300">
                    {service.shortDescription}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-4 py-2 text-sm font-semibold text-[#07131A] transition-opacity hover:opacity-90"
                    >
                      <span>Discuss This Service</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:border-l lg:border-[#0F172A]/10 lg:pl-8 dark:lg:border-white/10">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-white">
                      Scope & Capabilities
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#0F172A]/80 dark:text-slate-300">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-white">
                        Common Business Problems Addressed
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#0F172A]/70 dark:text-slate-400">
                        {service.commonChallenges.map((challenge) => (
                          <li key={challenge} className="leading-relaxed">
                            • {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#0F172A]/10 pt-4 dark:border-white/10">
                      <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-white">
                        How We Approach It
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/80 dark:text-slate-300">
                        {service.solutionApproach}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
