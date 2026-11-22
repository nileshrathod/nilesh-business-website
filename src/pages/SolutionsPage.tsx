import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { FinalCtaSection } from '../components/FinalCtaSection';

export function SolutionsPage() {
  const categories = ['All', ...Array.from(new Set(siteConfig.solutions.map((s) => s.category)))];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredSolutions =
    activeCategory === 'All'
      ? siteConfig.solutions
      : siteConfig.solutions.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Solutions"
        description={`Enterprise solutions from ${siteConfig.brand.companyName}: custom AI agents, automated workflows, structured software rollouts, data integration, and managed support.`}
      />

      <section className="border-b border-[#0F172A]/10 bg-white pt-12 pb-14 sm:pt-16 sm:pb-16 dark:border-white/10 dark:bg-[#0B1117]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
                Solutions
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-[#0F172A] text-balance dark:text-white">
                Production-Grade Solutions Engineered Around Real Enterprise Operations
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0F172A]/75 sm:text-lg dark:text-slate-300">
                Rather than starting with isolated tools, {siteConfig.brand.companyName} combines applied AI, structured software deployment, system integration, and ongoing technical support to solve recurring operational friction.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0F172A]/10 aspect-[16/9] dark:border-white/10">
                <ResilientImage
                  src={siteConfig.assets.solutionsVisual}
                  alt="Modern architectural workspace illustrating collaborative enterprise software operations"
                  className="h-full w-full object-cover"
                  fallbackTitle={`${siteConfig.brand.companyName} — Solutions`}
                  priority
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter solutions by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === category
                    ? 'bg-[#0F172A] text-white dark:bg-gradient-to-r dark:from-[#10B981] dark:to-[#06B6D4] dark:text-[#07131A]'
                    : 'border border-[#0F172A]/15 bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100 dark:border-white/15 dark:bg-[#121A22] dark:text-slate-300 dark:hover:bg-[#1F282F]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredSolutions.map((solution) => (
              <article
                key={solution.id}
                className="flex flex-col justify-between rounded-2xl border border-[#0F172A]/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#121A22]"
              >
                <div>
                  <p className="text-xs font-semibold text-[#059669] dark:text-[#22D3EE]">
                    {solution.category}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#0F172A] dark:text-white">
                    {solution.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/80 dark:text-slate-300">
                    {solution.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#0F172A]/10 pt-5 sm:grid-cols-2 dark:border-white/10">
                    <div>
                      <h3 className="font-display text-xs font-semibold tracking-wide text-[#0F172A] dark:text-slate-200">
                        Problems Solved
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#0F172A]/70 dark:text-slate-400">
                        {solution.challengesSolved.map((problem) => (
                          <li key={problem} className="leading-relaxed">
                            • {problem}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-xs font-semibold tracking-wide text-[#0F172A] dark:text-slate-200">
                        Typical Architecture
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#0F172A]/80 dark:text-slate-300">
                        {solution.architectureHighlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#10B981]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0F172A]/10 pt-5 dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#0F172A]/65 dark:text-slate-400">
                    {solution.relatedServiceIds.map((serviceId, idx) => {
                      const matched = siteConfig.services.find((s) => s.id === serviceId);
                      if (!matched) return null;
                      return (
                        <span key={serviceId} className="inline-flex items-center gap-2">
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <Link
                            to={`/services#${matched.id}`}
                            className="hover:text-[#059669] dark:hover:text-[#22D3EE]"
                          >
                            {matched.title}
                          </Link>
                        </span>
                      );
                    })}
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(solution.title)}`}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#059669] transition-colors hover:text-[#0F172A] dark:text-[#22D3EE] dark:hover:text-white"
                  >
                    <span>Discuss Solution</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
