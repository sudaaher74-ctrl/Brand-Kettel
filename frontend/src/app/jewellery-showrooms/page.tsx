import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { serviceJsonLd, breadcrumbJsonLd, jsonLdScript } from '@/lib/structuredData';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectGrid from '@/components/ui/ProjectGrid';
import { projects as fallbackProjects } from '@/lib/data';
import Link from 'next/link';
import LandingCopy from '@/components/ui/LandingCopy';
import { LANDING } from '@/lib/landingContent';

export const metadata: Metadata = pageMetadata({
  path: '/jewellery-showrooms',
  title: 'Jewellery Showroom Interior Designer & Fit-Out Contractor in India',
  description: 'Brand Kettle BuildSpaces is a specialized jewellery showroom interior designer, jewellery showroom fit-out contractor, and jewellery store interior contractor delivering 95+ CRI lighting, reinforced display counters, and fast-track handovers.',
  keywords: [
    'Jewellery showroom interior designer',
    'Jewellery showroom fit-out contractor',
    'Jewellery store interior contractor',
    'Jewellery display counter manufacturer India',
  ],
  socialTitle: 'Jewellery Showroom Interior Designer & Fit-Out Contractor',
  socialDescription: 'High-CRI illumination, laminated security display counters, and 27-day fast-track jewellery showrooms for PNG Jewellers, Malabar Gold, Giva & Indriya.',
  image: '/imgs/commercial/jewellery-showroom-display.webp',
  imageAlt: 'Illuminated jewellery showroom display counters built by Brand Kettle BuildSpaces',
});

export const revalidate = 60;
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function getJewelleryProjects() {
  try {
    const res = await fetch(`${API_URL}/api/admin/projects`, { next: { revalidate: 60 } });
    if (!res.ok) return fallbackProjects.filter((p) => p.category.toLowerCase().includes('jewel'));
    const data = await res.json();
    const jewellery = (Array.isArray(data) ? data : fallbackProjects).filter((p: any) => p.category.toLowerCase().includes('jewel'));
    return jewellery.length > 0 ? jewellery : fallbackProjects.filter((p) => p.category.toLowerCase().includes('jewel'));
  } catch (error) {
    console.warn(`Failed to fetch jewellery projects:`, error);
    return fallbackProjects.filter((p) => p.category.toLowerCase().includes('jewel'));
  }
}

export default async function JewelleryShowroomsPage() {
  const jewellery = await getJewelleryProjects();

  const serviceSchema = serviceJsonLd({
    name: 'Jewellery Showroom Interior Designer & Fit-Out Contractor',
    serviceType: 'Jewellery Showroom Interior Design and Fit-Out',
    description: 'Jewellery showroom interior designer and jewellery store interior contractor delivering high-CRI gold & diamond lighting, laminated security display counters, vault planning, and fast-track turnkey fit-outs.',
    path: '/jewellery-showrooms',
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Jewellery Showrooms', path: '/jewellery-showrooms' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <PageHero
        eyebrow="Jewellery Showroom Fit-Out Contractor"
        title="Jewellery showroom interior designer & turnkey contractor"
        subtitle="Trusted jewellery store interior contractor crafting 95+ CRI lighting, reinforced laminated-glass display counters, and fast-track flagships."
        image="/imgs/commercial/malbargold1.jpg"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Selected showrooms"
            title="Premium jewellery display solutions"
          />
          <div className="mt-12">
            <ProjectGrid items={jewellery} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-accent">
              Start your showroom project
            </Link>
          </div>
        </div>
      </section>
      <LandingCopy content={LANDING['jewellery-showrooms']} path="/jewellery-showrooms" />
    </>
  );
}
