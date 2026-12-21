import Link from 'next/link';
import type { LandingContent } from '@/lib/landingContent';
import { faqPageJsonLd, jsonLdScript } from '@/lib/structuredData';

/** Long-form SEO copy, specs, FAQs, and internal links for a landing page. Emits FAQPage JSON-LD. */
export default function LandingCopy({ content, path }: { content: LandingContent; path: string }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqPageJsonLd(content.faqs, path))} />
      <section className="border-t border-[#18181B]/15 bg-[#FAF8F5] py-16 sm:py-24 text-[#18181B]">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
          {/* At-a-Glance Commercial Highlights */}
          {content.highlights && content.highlights.length > 0 && (
            <div className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {content.highlights.map((item) => (
                <div
                  key={item.label}
                  className="border border-[#18181B]/15 bg-white p-5 sm:p-6"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A07A4F] font-semibold">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-lg sm:text-xl font-medium text-[#18181B]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Intro & Deep Editorial Guide */}
          <div className="max-w-4xl">
            {content.intro.map((p, i) => (
              <p key={i} className="mb-6 text-base sm:text-lg leading-relaxed font-light text-[#52525B]">
                {p}
              </p>
            ))}

            <div className="mt-12 space-y-10">
              {content.sections.map((s, idx) => (
                <div key={s.heading} className="border-t border-[#18181B]/10 pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A07A4F] font-semibold">
                    0{idx + 1} / Technical Overview
                  </span>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-light text-[#18181B]">
                    {s.heading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-7 font-light text-[#52525B]">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Deliverables / Scope Breakdown */}
          {content.deliverables && content.deliverables.length > 0 && (
            <div className="mt-16 border border-[#18181B]/15 bg-[#F2EDE4] p-7 sm:p-12">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A07A4F] font-semibold">
                Scope &amp; Technical Deliverables
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-light text-[#18181B] uppercase">
                What Is Included Under Our Turnkey Contract
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {content.deliverables.map((d, idx) => (
                  <div key={d.title} className="border border-[#18181B]/15 bg-white p-6">
                    <span className="font-mono text-[10px] text-[#A07A4F] font-semibold">
                      {String(idx + 1).padStart(2, '0')} /
                    </span>
                    <h3 className="mt-2 font-display text-lg font-medium text-[#18181B]">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 font-light text-[#71717A]">
                      {d.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Regional Coverage Strip */}
          {content.serviceAreas && content.serviceAreas.length > 0 && (
            <div className="mt-14 border border-[#18181B]/15 bg-white p-7 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A07A4F] font-semibold">
                Regional &amp; Pan-India Delivery Hubs
              </p>
              <h2 className="mt-2 font-display text-2xl font-light text-[#18181B]">
                Active Execution Across Madhya Pradesh &amp; India
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {content.serviceAreas.map((area) => (
                  <Link
                    key={area.href}
                    href={area.href}
                    className="border border-[#18181B]/15 bg-[#FAF8F5] px-3.5 py-2 font-mono text-xs text-[#18181B] hover:border-[#A07A4F] hover:text-[#A07A4F] transition-colors"
                  >
                    {area.label} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Visible FAQ Accordion / List (Synced 1:1 with FAQPage JSON-LD) */}
          <div className="mt-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A07A4F] font-semibold">
              Buyer &amp; Technical Clarity
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-light text-[#18181B] uppercase">
              Frequently Asked Questions
            </h2>
            <dl className="mt-8 divide-y divide-[#18181B]/15 border-y border-[#18181B]/15">
              {content.faqs.map((f) => (
                <div key={f.q} className="grid gap-3 py-6 lg:grid-cols-12 lg:gap-8">
                  <dt className="font-display text-base sm:text-lg font-medium text-[#18181B] lg:col-span-5">
                    {f.q}
                  </dt>
                  <dd className="text-sm leading-7 font-light text-[#52525B] lg:col-span-7">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Related Internal Links */}
          <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-3">
            {content.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="border border-[#18181B]/15 bg-white px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#18181B] hover:border-[#A07A4F] hover:text-[#A07A4F] transition-colors"
              >
                {r.label} →
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
