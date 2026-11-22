import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { InsightArticle, siteConfig } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { FinalCtaSection } from '../components/FinalCtaSection';

export function InsightsPage() {
  const categories = ['All', ...Array.from(new Set(siteConfig.insights.map((a) => a.category)))];
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  const visibleArticles =
    activeCategory === 'All'
      ? siteConfig.insights
      : siteConfig.insights.filter((article) => article.category === activeCategory);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <>
      <SeoHead
        title="Insights"
        description={`Sample editorial articles and architecture notes from ${siteConfig.brand.companyName} covering AI implementation, enterprise software rollout, and managed support.`}
      />

      <section className="border-b border-[#0F172A]/10 bg-white pt-12 pb-14 sm:pt-16 sm:pb-16 dark:border-white/10 dark:bg-[#0B1117]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
                Insights
                <span aria-hidden="true" className="mx-2 text-[#0F172A]/30 dark:text-slate-600">
                  ·
                </span>
                Sample Editorial Layout
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-[#0F172A] text-balance dark:text-white">
                Practical Notes on Enterprise AI, Software Rollout, and Reliability
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0F172A]/75 sm:text-lg dark:text-slate-300">
                The articles below are clearly labelled sample drafts illustrating the editorial format for {siteConfig.brand.companyName} technical guides on AI implementation, software architecture, and ongoing operational support.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0F172A]/10 aspect-[4/3] dark:border-white/10">
                <ResilientImage
                  src={siteConfig.assets.insightsVisual}
                  alt="Minimalist geometric prisms casting emerald and cyan architectural light"
                  className="h-full w-full object-cover"
                  fallbackTitle={`${siteConfig.brand.companyName} — Insights`}
                  priority
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by topic"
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-[#0F172A]/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#121A22]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#0F172A]/60 dark:text-slate-400">
                    <span className="font-semibold text-[#059669] dark:text-[#22D3EE]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.statusLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-semibold text-[#0F172A] text-balance dark:text-white">
                    {article.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-300">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#0F172A]/10 pt-5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] transition-colors hover:text-[#0F172A] dark:text-[#22D3EE] dark:hover:text-white"
                  >
                    <span>Read Sample Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1117]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#0F172A]/15 bg-white p-6 shadow-xl sm:p-8 dark:border-white/15 dark:bg-[#121A22]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#0F172A]/60 dark:text-slate-400">
                <span className="font-semibold text-[#059669] dark:text-[#22D3EE]">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.statusLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article reader"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0F172A]/15 text-[#0F172A] transition-colors hover:bg-[#F8FAFC] dark:border-white/15 dark:text-slate-300 dark:hover:bg-[#1F282F] dark:hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <h2
              id="article-modal-title"
              className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-white"
            >
              {selectedArticle.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#0F172A]/85 sm:text-base dark:text-slate-300">
              {selectedArticle.bodyParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#0F172A]/10 bg-[#F8FAFC] p-5 dark:border-white/10 dark:bg-[#0B1117]">
              <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-white">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#0F172A]/80 dark:text-slate-300">
                {selectedArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0F172A]/10 pt-5 dark:border-white/10">
              <span className="text-xs text-[#0F172A]/60 dark:text-slate-400">
                Sample draft content configured in src/config/siteConfig.ts
              </span>
              <Link
                to="/contact"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-4 py-2 text-sm font-semibold text-[#07131A] transition-opacity hover:opacity-90"
              >
                <span>Discuss This Topic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <FinalCtaSection />
    </>
  );
}
