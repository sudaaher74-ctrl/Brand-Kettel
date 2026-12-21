import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck, Ruler, Layers, Sparkles } from 'lucide-react';
import { HOME_FAQS } from '@/lib/faqs';
import { faqPageJsonLd, jsonLdScript } from '@/lib/structuredData';
import TopographicLines from '@/components/ui/TopographicLines';
import HomeRealizations from '@/components/home/HomeRealizations';
import HomeMotion from '@/components/home/HomeMotion';
import HomeProcess from '@/components/home/HomeProcess';
import HomeClients from '@/components/home/HomeClients';
import HomePrecision from '@/components/home/HomePrecision';

export const revalidate = 60;

export default function HomePage() {
  return (
    <HomeMotion>
    <div className="w-full bg-[#FAF8F5] text-[#18181B] selection:bg-[#A07A4F] selection:text-white overflow-hidden">
      {/* FAQPage Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqPageJsonLd(HOME_FAQS, '/'))}
      />

      {/* ─────────────────────────────────────────────────────────────
          01. ARCHITECTURAL HERO SECTION (Northline Atelier Diagonal Split)
          ───────────────────────────────────────────────────────────── */}
      <section data-motion="hero" className="relative min-h-[90vh] lg:min-h-screen w-full overflow-hidden bg-[#FAF8F5] pt-24 lg:pt-0 flex items-center border-b border-[#18181B]/15">
        
        {/* Topographic Contour Lines Background on Left */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-[62%] overflow-hidden pointer-events-none z-0">
          <TopographicLines className="opacity-90" />
        </div>

        {/* Diagonal Architectural Photography (Desktop: Exact Angled Split Cut) */}
        <div
          data-motion="hero-image"
          className="hidden lg:block absolute right-0 inset-y-0 w-full overflow-hidden pointer-events-none z-10"
          style={{
            clipPath: 'polygon(56% 0, 100% 0, 100% 100%, 35% 100%)',
          }}
        >
          <div data-motion-parallax className="relative h-full w-full pointer-events-auto group">
            <Image
              src="/imgs/northline_architectural_hero.jpg"
              alt="Architecture that elevates life - Brand Kettle BuildSpaces Atelier"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover object-center scale-[1.02] group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            {/* Subtle natural sunlight gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] hidden bg-gradient-to-r from-[#18181B]/85 via-[#18181B]/60 to-transparent lg:block" />

        {/* Content Container (Positioned on the Left) */}
        <div className="relative z-20 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-12 xl:px-16 py-12 lg:py-24">
          <div className="w-full lg:max-w-xl xl:max-w-2xl">
            
            {/* Overline with Horizontal Rule */}
            <div data-hero-copy className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#18181B] font-semibold mb-8 lg:text-[#FAF8F5]">
              <span className="w-8 h-[1.5px] bg-[#18181B] lg:bg-[#FAF8F5]" />
              <span>COMMERCIAL FIT-OUT COMPANY IN INDIA · TURNKEY INTERIORS</span>
            </div>

            {/* Headline */}
            <h1 data-hero-copy className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6.2rem] font-light leading-[0.93] text-[#18181B] tracking-tight lg:text-[#FAF8F5]">
              Turnkey commercial<br />
              interiors that<br />
              <em className="font-serif italic font-normal text-[#60694B] lg:text-[#D6B47E]">perform.</em>
            </h1>

            {/* Editorial Narrative */}
            <p data-hero-copy className="mt-8 max-w-lg text-base sm:text-lg leading-relaxed text-[#52525B] font-light lg:text-white/85">
              Brand Kettle BuildSpaces is a turnkey commercial interior contractor in India delivering corporate office fit-outs, retail stores, jewellery showrooms, commercial renovations, and in-house factory joinery across Indore, Bhopal, Ujjain, and pan-India.
            </p>

            {/* Rectangular Atelier Action Buttons */}
            <div data-hero-copy className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/portfolio"
                data-cursor-text="EXPLORE"
                className="group inline-flex items-center gap-4 bg-[#3E4535] hover:bg-[#2F3528] text-[#FAF8F5] px-9 py-4 sm:py-4.5 text-xs font-mono uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-sm hover:shadow-md lg:bg-[#F2EDE4] lg:text-[#18181B] lg:hover:bg-[#D6B47E] lg:hover:text-[#18181B] lg:shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-[#18181B]/30 px-7 py-4 text-xs font-mono uppercase tracking-[0.18em] font-medium text-[#18181B] hover:border-[#A07A4F] hover:text-[#A07A4F] transition-colors lg:border-[#FAF8F5]/40 lg:text-[#FAF8F5] lg:hover:border-[#D6B47E] lg:hover:text-[#D6B47E]"
              >
                <span>REQUEST BOQ</span>
              </Link>
            </div>

            {/* Mobile / Tablet Photography Frame (Visible on screens < lg) */}
            <div data-motion="image-reveal" className="lg:hidden mt-12 relative aspect-[16/11] w-full overflow-hidden border border-[#18181B]/15 shadow-xl">
              <Image
                src="/imgs/northline_architectural_hero.jpg"
                alt="Architecture that elevates life - Brand Kettle BuildSpaces Atelier"
                fill
                priority
                sizes="100vw"
                className="object-cover"
                data-motion-image
              />
            </div>

          </div>
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          02. EDITORIAL MANIFESTO QUOTE (Second Scroll Statement)
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-[#F2EDE4] px-5 py-24 text-center lg:py-36 text-[#18181B] border-b border-[#18181B]/15">
        <p data-motion="rise" className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A07A4F]">
          Built for those who notice the details
        </p>
        <blockquote data-motion="rise" className="mx-auto mt-8 max-w-5xl font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.96] font-light text-[#18181B]">
          “A perfectly aligned architectural reveal.<br />
          <em className="font-serif italic font-normal text-[#A07A4F]">A seamless joinery edge.</em><br />
          A space executed without compromise.”
        </blockquote>
        <p data-motion="rise" className="mx-auto mt-9 max-w-xl text-sm leading-7 text-[#71717A] font-light">
          These details may seem subtle. Together, they define the difference between a routine fit-out and an enduring architectural benchmark.
        </p>
      </section>



      <HomeRealizations />



      <HomeProcess />

      <HomePrecision />

      <HomeClients />

      {/* ─────────────────────────────────────────────────────────────
          08. SECTION 04 / COMMERCIAL CAPABILITIES & REGIONAL HUBS
          ───────────────────────────────────────────────────────────── */}
      <section aria-labelledby="home-capabilities-title" className="border-t border-[#18181B]/15 bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#18181B]/15 pb-8 mb-12">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A07A4F]">
                04 / Commercial Capabilities &amp; Pan-India Hubs
              </p>
              <h2 id="home-capabilities-title" className="mt-4 font-display text-3xl sm:text-5xl font-light text-[#18181B] tracking-tight">
                Turnkey commercial fit-outs,{' '}
                <em className="font-serif italic font-normal text-[#A07A4F]">engineered end to end.</em>
              </h2>
            </div>
            <Link
              href="/services"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#18181B] border-b border-[#18181B] pb-1 hover:text-[#A07A4F] hover:border-[#A07A4F] transition-colors self-start md:self-end"
            >
              Explore All Services →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {[
              {
                href: '/commercial-fit-outs',
                tag: 'Pan-India Turnkey',
                title: 'Commercial Fit-Outs',
                desc: 'Commercial fit-out company in India handling bare-shell civil works, MEP, ceilings, lighting, and custom joinery under one contract.',
              },
              {
                href: '/services/corporate-office-fit-outs',
                tag: 'Enterprise Workplaces',
                title: 'Corporate Office Fit-Outs',
                desc: 'Corporate office fit-out contractor delivering acoustic boardrooms, workstation benching, HVAC, and fast-track workplace handovers.',
              },
              {
                href: '/services/office-interior-design',
                tag: 'Workplace Strategy',
                title: 'Office Interior Design & Space Planning',
                desc: 'Office space planning and corporate workplace design company optimizing headcount density, ergonomics, daylight, and acoustic comfort.',
              },
              {
                href: '/services/turnkey-interior-solutions',
                tag: 'Design + Build',
                title: 'Turnkey Interior Solutions',
                desc: 'Turnkey interior contractor in India uniting architectural design, BOQ engineering, in-house manufacturing, and on-site execution.',
              },
              {
                href: '/retail-fit-outs',
                tag: 'Flagships & Malls',
                title: 'Retail Fit-Outs',
                desc: 'Retail fit-out contractor and retail store design company executing luxury brand flagships, mall units, and multi-city store rollouts.',
              },
              {
                href: '/jewellery-showrooms',
                tag: 'High-Security Retail',
                title: 'Jewellery Showrooms',
                desc: 'Jewellery showroom interior designer and fit-out contractor specializing in 95+ CRI lighting, laminated security counters, and rapid delivery.',
              },
              {
                href: '/custom-furniture',
                tag: 'In-House CNC Factory',
                title: 'Custom Commercial Furniture & Joinery',
                desc: 'Commercial furniture and joinery manufacturer in India producing reception desks, retail fixtures, wall paneling, and modular workstations.',
              },
              {
                href: '/library-institutional-furniture',
                tag: 'Campuses & Libraries',
                title: 'Institutional & Library Furniture',
                desc: 'Institutional and library furniture manufacturer supplying heavy-duty library shelving, study carrels, reading tables, and campus seating.',
              },
              {
                href: '/services/commercial-renovation-refurbishment',
                tag: 'Zero-Disruption Retrofits',
                title: 'Commercial Renovation & Refurbishment',
                desc: 'Commercial interior renovation and office refurbishment contractor executing phased, weekend, and night-shift workspace modernizations.',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group border border-[#18181B]/15 bg-white p-7 flex flex-col justify-between hover:border-[#A07A4F] transition-colors"
              >
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A07A4F] font-semibold">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-medium text-[#18181B] group-hover:text-[#A07A4F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#71717A]">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#18181B] group-hover:text-[#A07A4F]">
                  View Scope &amp; Details <ArrowRight className="size-3" />
                </span>
              </Link>
            ))}
          </div>

          {/* Madhya Pradesh Core & Pan-India Locations Strip */}
          <div className="border border-[#18181B]/15 bg-[#F2EDE4] p-7 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A07A4F] font-semibold">
                  Central India Manufacturing Base &amp; Active Service Hubs
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-light text-[#18181B]">
                  Commercial Interior Contractors in Indore, Bhopal, Ujjain &amp; Across India
                </h3>
              </div>
              <Link
                href="/locations"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#18181B] hover:text-[#A07A4F] underline underline-offset-4 shrink-0"
              >
                All City Delivery Hubs →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                { href: '/locations/indore', label: 'Commercial Fit-Out Company in Indore' },
                { href: '/locations/office-interior-contractor-indore', label: 'Office Interior Contractor in Indore' },
                { href: '/locations/retail-fit-out-contractor-indore', label: 'Retail Fit-Out Contractor in Indore' },
                { href: '/locations/bhopal', label: 'Commercial Interior Contractor in Bhopal' },
                { href: '/locations/turnkey-interior-contractor-bhopal', label: 'Turnkey Interior Contractor in Bhopal' },
                { href: '/locations/ujjain', label: 'Commercial Interior Contractor in Ujjain' },
                { href: '/locations/mumbai', label: 'Mumbai' },
                { href: '/locations/delhi-ncr', label: 'Delhi NCR' },
                { href: '/locations/bengaluru', label: 'Bengaluru' },
                { href: '/locations/hyderabad', label: 'Hyderabad' },
                { href: '/locations/pune', label: 'Pune' },
                { href: '/locations/gurugram', label: 'Gurugram' },
              ].map((loc) => (
                <Link
                  key={loc.href}
                  href={loc.href}
                  className="bg-white border border-[#18181B]/15 px-3.5 py-2 text-xs font-mono text-[#18181B] hover:border-[#A07A4F] hover:text-[#A07A4F] transition-colors"
                >
                  {loc.label} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          09. SECTION 05 / FREQUENTLY ASKED QUESTIONS (SYNCED WITH JSON-LD)
          ───────────────────────────────────────────────────────────── */}
      <section aria-labelledby="home-faq-title" className="border-t border-[#18181B]/15 bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-5 lg:px-10">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A07A4F]">
              05 / Commercial Fit-Out FAQ
            </p>
            <h2 id="home-faq-title" className="mt-4 font-display text-3xl sm:text-5xl font-light text-[#18181B] tracking-tight">
              Questions enterprises ask before starting a{' '}
              <em className="font-serif italic font-normal text-[#A07A4F]">turnkey project.</em>
            </h2>
          </div>

          <div className="divide-y divide-[#18181B]/15 border-y border-[#18181B]/15">
            {HOME_FAQS.map((faq) => (
              <div key={faq.q} className="grid gap-4 py-7 lg:grid-cols-12 lg:gap-10">
                <h3 className="font-display text-lg font-medium text-[#18181B] lg:col-span-5">
                  {faq.q}
                </h3>
                <p className="text-sm leading-7 font-light text-[#52525B] lg:col-span-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          10. SECTION 06 / START A PROJECT CTA
          ───────────────────────────────────────────────────────────── */}
      <section id="contact" data-motion="stagger" className="bg-[#18181B] py-24 text-[#FAF8F5] lg:py-32">
        <div className="mx-auto grid max-w-[1480px] items-end gap-12 px-5 lg:grid-cols-12 lg:px-10">
          
          <div data-motion-item className="lg:col-span-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
              06 / Start a project
            </p>
            <h2 className="mt-6 text-6xl leading-[0.88] lg:text-8xl font-light">
              Tell us about<br />
              <em className="font-serif italic font-normal text-[#A07A4F]">your next space.</em>
            </h2>
          </div>

          <div data-motion-item className="lg:col-span-4">
            <p className="mb-8 max-w-md text-sm leading-7 text-white/70 font-light">
              Flagship retail, corporate headquarters, hospitality, or multi-city commercial expansion—our engineering team is ready to review your floor plans.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-[#FAF8F5] bg-transparent text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#18181B] h-12 px-7 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Enquire now</span>
                <ArrowRight className="size-4" />
              </Link>
              
              <a
                href="https://wa.me/918959173790"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#A07A4F] bg-[#A07A4F] text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#18181B] hover:border-[#FAF8F5] h-12 px-7 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>WhatsApp: +91 89591 73790</span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
    </HomeMotion>
  );
}
