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
  path: '/retail-fit-outs',
  title: 'Retail Fit-Out Contractor & Retail Store Design Company in India',
  description: 'Brand Kettle BuildSpaces is a turnkey retail fit-out contractor, retail store interior contractor, and retail store design and fit-out company delivering luxury flagships, mall units, and multi-store rollouts across India.',
  keywords: [
    'Retail fit-out contractor',
    'Retail store interior contractor',
    'Retail store design and fit-out company',
    'Mall retail store fit-out India',
  ],
  socialTitle: 'Retail Fit-Out Contractor & Store Design Company — Brand Kettle',
  socialDescription: 'Flagship stores, shopping mall fit-outs, and multi-city retail rollouts fabricated to global brand manuals in our in-house CNC factory.',
  image: '/imgs/commercial/gucci-green.webp',
  imageAlt: 'Gucci retail flagship interior fit-out delivered by Brand Kettle BuildSpaces',
});

export const revalidate = 60;
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function getRetailProjects() {
  try {
    const res = await fetch(`${API_URL}/api/admin/projects`, { next: { revalidate: 60 } });
    if (!res.ok) return fallbackProjects.filter((p) => p.category.toLowerCase().includes('retail') || p.category.toLowerCase().includes('hospitality'));
    const data = await res.json();
    const retail = (Array.isArray(data) ? data : fallbackProjects).filter((p: any) => p.category.toLowerCase().includes('retail') || p.category.toLowerCase().includes('hospitality'));
    return retail.length > 0 ? retail : fallbackProjects.filter((p) => p.category.toLowerCase().includes('retail') || p.category.toLowerCase().includes('hospitality'));
  } catch (error) {
    console.warn(`Failed to fetch retail projects:`, error);
    return fallbackProjects.filter((p) => p.category.toLowerCase().includes('retail') || p.category.toLowerCase().includes('hospitality'));
  }
}

export default async function RetailFitOutsPage() {
  const retail = await getRetailProjects();

  const serviceSchema = serviceJsonLd({
    name: 'Retail Fit-Out Contractor & Retail Store Design',
    serviceType: 'Retail Store Design and Fit-Out Contracting',
    description: 'Turnkey retail fit-out contractor and retail store interior contractor delivering luxury flagships, mall units, visual merchandising fixtures, and multi-store rollouts across India.',
    path: '/retail-fit-outs',
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Retail Fit-Outs', path: '/retail-fit-outs' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <PageHero
        eyebrow="Retail Fit-Out Contractor"
        title="Retail store design and fit-out company"
        subtitle="Turnkey retail store interior contractor executing luxury flagships, mall stores, bespoke display fixtures, and multi-city brand rollouts."
        image="/imgs/commercial/p080_111.jpg"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Selected retail work"
            title="Retail interiors, delivered turnkey"
          />
          <div className="mt-12">
            <ProjectGrid items={retail} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-accent">
              Start a retail project
            </Link>
          </div>
        </div>
      </section>
      <LandingCopy content={LANDING['retail-fit-outs']} path="/retail-fit-outs" />
    </>
  );
}
