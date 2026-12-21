import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { LOCATIONS_DATA } from '@/lib/locationsData';
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/structuredData';

export const metadata: Metadata = pageMetadata({
  path: '/locations',
  title: 'Commercial Interior Contractors Across Indore, Bhopal, Ujjain & India',
  description:
    'Explore Brand Kettle BuildSpaces regional delivery hubs: commercial fit-out, office interior, retail fit-out, and turnkey interior contractors in Indore, Bhopal, Ujjain, Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, and Gurugram.',
  keywords: [
    'Commercial fit-out company in Indore',
    'Office interior contractor in Indore',
    'Retail fit-out contractor in Indore',
    'Commercial interior contractor in Bhopal',
    'Turnkey interior contractor in Bhopal',
    'Commercial interior contractor in Ujjain',
    'Commercial fit-out company in India',
  ],
  socialTitle: 'Pan-India & Madhya Pradesh Commercial Fit-Out Hubs — Brand Kettle',
  socialDescription:
    'Headquartered in Indore with a direct CNC joinery factory delivering turnkey commercial interiors across Indore, Bhopal, Ujjain, and major Indian metros.',
  image: '/imgs/commercial/brandkettle1.jpg',
  imageAlt: 'Brand Kettle BuildSpaces commercial fit-out delivery hubs across India',
});

export default function LocationsDirectoryPage() {
  const mpHubs = LOCATIONS_DATA.filter((l) => l.isRegionalHighlight);
  const nationalHubs = LOCATIONS_DATA.filter((l) => !l.isRegionalHighlight);

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
  ]);

  return (
    <article className="w-full bg-[#FAF8F5] text-[#18181B] min-h-screen pt-28 sm:pt-36 pb-24 selection:bg-[#A07A4F] selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />

      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-2 font-mono text-[10px] md:text-xs uppercase tracking-[0.24em] font-semibold text-[#A07A4F] mb-4">
            <span>Central India CNC Factory</span>
            <span className="text-[#18181B]/30">·</span>
            <span>Pan-India Turnkey Execution</span>
          </div>
          <h1 className="font-display font-light text-4xl sm:text-5xl md:text-6xl text-[#18181B] uppercase tracking-tight mb-6">
            Commercial Interior Contractors Across{' '}
            <span className="font-serif italic font-normal text-[#A07A4F]">Madhya Pradesh &amp; India</span>
          </h1>
          <p className="text-base sm:text-lg text-[#71717A] font-light leading-relaxed max-w-3xl mx-auto">
            Headquartered at Scheme No. 78, Vijay Nagar, Indore with our in-house CNC joinery and commercial furniture manufacturing plant, Brand Kettle BuildSpaces executes turnkey corporate offices, retail stores, jewellery showrooms, hotels, and institutional fit-outs across Indore, Bhopal, Ujjain, and major Tier-1 metros nationwide.
          </p>
        </div>

        {/* Madhya Pradesh Flagship & Specialized City-Service Hubs */}
        <section className="mb-24">
          <div className="border-b border-[#18181B]/15 pb-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A07A4F] font-semibold block mb-1">
                Direct Factory Corridor (Indore · Bhopal · Ujjain)
              </span>
              <h2 className="font-display font-light text-3xl sm:text-4xl text-[#18181B] uppercase">
                Madhya Pradesh Regional &amp; Specialized Hubs
              </h2>
            </div>
            <Link href="/contact" className="font-mono text-xs uppercase tracking-wider text-[#A07A4F] hover:underline">
              Book a Site Visit →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mpHubs.map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="group bg-white border border-[#18181B]/15 overflow-hidden flex flex-col justify-between hover:border-[#A07A4F] transition-all shadow-sm"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#18181B]">
                    <Image
                      src={hub.heroImage}
                      alt={hub.h1}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-[#18181B]/85 text-[#FAF8F5] px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider backdrop-blur-sm">
                      {hub.city}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A07A4F] font-semibold mb-2">
                      {hub.navLabel ?? hub.city}
                    </p>
                    <h3 className="font-display font-light text-2xl text-[#18181B] mb-3 group-hover:text-[#A07A4F] transition-colors">
                      {hub.h1}
                    </h3>
                    <p className="text-sm text-[#71717A] font-light leading-relaxed line-clamp-3">
                      {hub.description}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A07A4F] font-semibold">
                    Explore {hub.city} Capabilities →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pan-India Commercial Delivery Hubs */}
        <section className="mb-20 bg-[#EFE9DF] border border-[#18181B]/15 p-8 sm:p-12">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A07A4F] font-semibold block mb-1">
              National Turnkey Reach
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl text-[#18181B] uppercase mb-4">
              Pan-India Metro Delivery Hubs
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] font-light leading-relaxed">
              Factory-prefabricated joinery dispatched nationwide from Indore and installed by dedicated Brand Kettle site engineers across India’s leading commercial metros.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nationalHubs.map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="bg-white border border-[#18181B]/15 p-6 hover:border-[#A07A4F] transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A07A4F] font-semibold block mb-1">
                    {hub.region}
                  </span>
                  <h3 className="font-display font-medium text-xl text-[#18181B] uppercase mb-2 group-hover:text-[#A07A4F] transition-colors">
                    {hub.city}
                  </h3>
                  <p className="text-xs text-[#71717A] font-light leading-relaxed line-clamp-3 mb-4">
                    {hub.description}
                  </p>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#A07A4F] font-semibold">
                  View {hub.city} Hub →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#121214] text-white p-10 sm:p-14 text-center">
          <h2 className="font-display font-light text-3xl sm:text-4xl text-white uppercase mb-4">
            Planning a Commercial Project in Indore, Bhopal, Ujjain or Pan-India?
          </h2>
          <p className="text-sm sm:text-base text-white/70 font-light max-w-2xl mx-auto mb-8">
            Share your floor plan or commercial brief with our estimating team for a pre-lease layout review, itemized BOQ, and guaranteed turnkey schedule.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-accent inline-block">
              Request a Site Visit &amp; BOQ
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center px-7 py-3.5 border border-white/30 font-mono text-xs uppercase tracking-wider text-white hover:border-[#A07A4F] hover:text-[#A07A4F] transition-colors"
            >
              Browse All Services →
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
