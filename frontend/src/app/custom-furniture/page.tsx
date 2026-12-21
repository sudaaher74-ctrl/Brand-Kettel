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
  path: '/custom-furniture',
  title: 'Commercial Furniture Manufacturer in India | Custom Commercial Joinery',
  description: 'Brand Kettle BuildSpaces is a direct commercial furniture manufacturer in India, custom commercial furniture manufacturer, and commercial joinery manufacturer with an in-house CNC factory delivering workstations, retail fixtures, and millwork pan-India.',
  keywords: [
    'Commercial furniture manufacturer in India',
    'Custom commercial furniture manufacturer',
    'Commercial joinery manufacturer',
    'Bespoke office & retail furniture factory India',
  ],
  socialTitle: 'Commercial Furniture & Joinery Manufacturer in India',
  socialDescription: 'Direct Indore CNC manufacturing for custom commercial furniture, modular office workstations, reception desks, hotel FF&E, and retail display joinery.',
  image: '/imgs/commercial/taksha-3.webp',
  imageAlt: 'Custom commercial furniture and architectural joinery manufactured by Brand Kettle BuildSpaces',
});

export const revalidate = 60;
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function getFurnitureProjects() {
  try {
    const res = await fetch(`${API_URL}/api/admin/projects`, { next: { revalidate: 60 } });
    if (!res.ok) return fallbackProjects.filter((p) => p.category.toLowerCase().includes('office') || p.category.toLowerCase().includes('corporate'));
    const data = await res.json();
    const furniture = (Array.isArray(data) ? data : fallbackProjects).filter((p: any) => p.category.toLowerCase().includes('office') || p.category.toLowerCase().includes('corporate'));
    return furniture.length > 0 ? furniture : fallbackProjects.filter((p) => p.category.toLowerCase().includes('office') || p.category.toLowerCase().includes('corporate'));
  } catch (error) {
    console.warn(`Failed to fetch furniture projects:`, error);
    return fallbackProjects.filter((p) => p.category.toLowerCase().includes('office') || p.category.toLowerCase().includes('corporate'));
  }
}

export default async function CustomFurniturePage() {
  const furniture = await getFurnitureProjects();

  const serviceSchema = serviceJsonLd({
    name: 'Commercial Furniture & Joinery Manufacturer in India',
    serviceType: 'Custom Commercial Furniture and Joinery Manufacturing',
    description: 'Direct commercial furniture manufacturer in India and commercial joinery manufacturer producing bespoke office workstations, reception desks, display counters, hotel FF&E, and architectural wall paneling.',
    path: '/custom-furniture',
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Custom Furniture & Joinery', path: '/custom-furniture' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <PageHero
        eyebrow="Commercial Furniture Manufacturer in India"
        title="Custom commercial furniture & joinery manufacturer"
        subtitle="In-house CNC architectural joinery, modular workstations, display fixtures, and bespoke commercial furniture manufactured directly in Indore for pan-India installation."
        image="/imgs/commercial/havana-lounge-bareilly-1.jpg"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Craftsmanship"
            title="Bespoke furniture solutions"
          />
          <div className="mt-12">
            <ProjectGrid items={furniture} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-accent">
              Enquire about custom furniture
            </Link>
          </div>
        </div>
      </section>
      <LandingCopy content={LANDING['custom-furniture']} path="/custom-furniture" />
    </>
  );
}
