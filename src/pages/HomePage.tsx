import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceIcon, TechIcon } from '../components/IconMap';
import { FinalCtaSection } from '../components/FinalCtaSection';

export function HomePage() {
  return (
    <>
      <SeoHead />

      {/* 1. Hero Section */}
      <section className="border-b border-[#0F172A]/10 bg-white pt-12 pb-16 sm:pt-16 sm:pb-24 dark:border-white/10 dark:bg-[#0B1117]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
                Enterprise AI
                <span aria-hidden="true" className="mx-2 text-[#0F172A]/30 dark:text-slate-600">
                  ·
                </span>
                Software Rollout
                <span aria-hidden="true" className="mx-2 text-[#0F172A]/30 dark:text-slate-600">
                  ·
                </span>
                Managed Support
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A] text-balance dark:text-white">
                {siteConfig.hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#0F172A]/75 sm:text-lg dark:text-slate-300">
                {siteConfig.hero.supportingCopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={siteConfig.hero.primaryCtaPath}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-[#07131A] transition-opacity duration-150 hover:opacity-90"
                >
                  <span>{siteConfig.hero.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to={siteConfig.hero.secondaryCtaPath}
                  className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-[#0F172A]/20 bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-slate-100 dark:border-white/15 dark:bg-[#121A22] dark:text-white dark:hover:bg-[#1F282F]"
                >
                  {siteConfig.hero.secondaryCtaLabel}
                </Link>
              </div>

              <p className="mt-8 text-xs text-[#0F172A]/60 dark:text-slate-400">
                {siteConfig.brand.serviceArea}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#0F172A]/10 bg-[#1F282F] dark:border-white/10">
                <ResilientImage
                  src={siteConfig.assets.heroVisual}
                  alt="Abstract architectural visualization of interconnected enterprise AI and software systems"
                  className="h-full w-full object-cover"
                  fallbackTitle={siteConfig.brand.companyName}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Service Pillars */}
      <section
        aria-labelledby="services-overview-heading"
        className="py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
                Core Services
              </p>
              <h2
                id="services-overview-heading"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl text-balance dark:text-white"
              >
                Three Differentiated Pillars Engineered for Enterprise Execution
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-[#059669] transition-colors hover:text-[#0F172A] dark:text-[#22D3EE] dark:hover:text-white"
            >
              <span>View full service details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {siteConfig.services.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#0F172A]/10 bg-white p-6 transition-colors duration-150 hover:border-[#10B981]/60 sm:p-8 dark:border-white/10 dark:bg-[#121A22] dark:hover:border-[#22D3EE]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#F8FAFC] text-[#059669] dark:border-white/10 dark:bg-[#1F282F] dark:text-[#22D3EE]">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#0F172A]/45 dark:text-slate-500">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#0F172A] dark:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-[#059669] dark:text-[#22D3EE]">
                    {service.positioning}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-300">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#0F172A]/10 pt-4 text-sm text-[#0F172A]/80 dark:border-white/10 dark:text-slate-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] transition-colors hover:text-[#0F172A] dark:text-[#22D3EE] dark:hover:text-white"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About KRUSONE */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-y border-[#0F172A]/10 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#121A22]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
                {siteConfig.about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl text-balance dark:text-white"
              >
                {siteConfig.about.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed font-medium text-[#0F172A] dark:text-slate-100">
                {siteConfig.about.elevatorPitch}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-300">
                {siteConfig.about.supportingParagraph}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                {siteConfig.about.focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="border-t border-[#0F172A]/10 pt-4 dark:border-white/10"
                  >
                    <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-400">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Approach */}
      <section aria-labelledby="approach-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
              Our Approach
            </p>
            <h2
              id="approach-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl text-balance dark:text-white"
            >
              A Disciplined Delivery Lifecycle From Discovery to Continuous Improvement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.approachSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#0F172A]/10 bg-white p-6 dark:border-white/10 dark:bg-[#121A22]"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#059669] dark:text-[#22D3EE]">
                  {item.step}. {item.name}
                </span>
                <p className="mt-3 font-display text-base font-semibold text-[#0F172A] dark:text-white">
                  {item.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Business Outcomes */}
      <section
        aria-labelledby="outcomes-heading"
        className="border-y border-[#0F172A]/10 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#121A22]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
              Business Outcomes
            </p>
            <h2
              id="outcomes-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl text-balance dark:text-white"
            >
              Practical Operational Improvements Built Into Every Engagement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.businessOutcomes.map((outcome) => (
              <div
                key={outcome.number}
                className="rounded-2xl border border-[#0F172A]/10 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#0B1117]"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#059669] dark:text-[#10B981]">
                  {outcome.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0F172A] dark:text-white">
                  {outcome.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-400">
                  {outcome.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why KRUSONE */}
      <section aria-labelledby="why-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
              Why {siteConfig.brand.companyName}
            </p>
            <h2
              id="why-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl text-balance dark:text-white"
            >
              Enterprise-Aware Design Grounded in Practical Execution
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.whyPrinciples.map((principle) => (
              <div
                key={principle.number}
                className="border-t border-[#0F172A]/10 pt-5 dark:border-white/10"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#059669] dark:text-[#22D3EE]">
                  {principle.number}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#0F172A] dark:text-white">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/75 dark:text-slate-400">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Technology Ecosystem */}
      <section
        aria-labelledby="ecosystem-heading"
        className="border-y border-[#0F172A]/10 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#121A22]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#059669] dark:text-[#22D3EE]">
                Technology Foundations
              </p>
              <h2
                id="ecosystem-heading"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl text-balance dark:text-white"
              >
                Platforms and Engineering Capabilities Across Your Stack
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#0F172A]/60 dark:text-slate-400">
              Technologies listed below reflect engineering capabilities and integration focus, not official vendor endorsements or partnership tiers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.technologyEcosystem.map((tech) => (
              <div
                key={tech.id}
                className="flex items-center gap-4 rounded-xl border border-[#0F172A]/10 bg-[#F8FAFC] p-4 dark:border-white/10 dark:bg-[#0B1117]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0F172A]/10 bg-white text-[#059669] dark:border-white/10 dark:bg-[#1F282F] dark:text-[#22D3EE]">
                  <TechIcon icon={tech.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-semibold text-[#0F172A] dark:text-white">
                    {tech.name}
                  </h3>
                  <p className="truncate text-xs text-[#0F172A]/65 dark:text-slate-400">
                    {tech.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact CTA */}
      <FinalCtaSection />
    </>
  );
}
