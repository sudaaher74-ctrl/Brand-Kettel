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
  path: '/commercial-fit-outs',
  title: 'Commercial Fit-Out Company in India | Turnkey Commercial Interior Contractor',
  description: 'Brand Kettle BuildSpaces is a leading commercial fit-out company in India and turnkey commercial interior contractor in India. Full-service commercial interior fit-out company for corporate offices, retail stores, and showrooms pan-India.',
  keywords: [
    'Commercial fit-out company in India',
    'Turnkey commercial interior contractor in India',
    'Commercial interior fit-out company',
    'Turnkey commercial interiors India',
  ],
  socialTitle: 'Commercial Fit-Out Company in India — Brand Kettle BuildSpaces',
  socialDescription: 'Turnkey commercial interior contracting across India: bare-shell civil works, MEP, lighting, in-house CNC joinery, and furniture under one contract.',
  image: '/imgs/commercial/brandkettle1.jpg',
  imageAlt: 'Commercial fit-out and corporate office reception delivered by Brand Kettle BuildSpaces',
});

export const revalidate = 60;
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function getCommercialProjects() {
  try {
    const res = await fetch(`${API_URL}/api/admin/projects`, { next: { revalidate: 60 } });
    if (!res.ok) return fallbackProjects.filter((p) => p.segment === 'commercial');
    const data = await res.json();
    const commercial = (Array.isArray(data) ? data : fallbackProjects).filter((p: any) => p.segment === 'commercial');
    return commercial.length > 0 ? commercial : fallbackProjects.filter((p) => p.segment === 'commercial');
  } catch (error) {
    console.warn(`Failed to fetch commercial projects:`, error);
    return fallbackProjects.filter((p) => p.segment === 'commercial');
  }
}

export default async function CommercialProjectsPage() {
  let commercial = await getCommercialProjects();

  const orderedSlugs = [
    'gucci',
    'taksha-hyderabad',
    'malabar-gold',
    'png',
    'giva',
    'havana-lounge-bareilly',
    'pret-a-manger-delhi',
    'ramada-encore-bareilly',
    'nanokirti-pvt',
    'and-work-faridabad',
  ];

  commercial.sort((a: any, b: any) => {
    const indexA = orderedSlugs.indexOf(a.slug);
    const indexB = orderedSlugs.indexOf(b.slug);
    
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return 0;
  });

  const serviceSchema = serviceJsonLd({
    name: 'Commercial Fit-Out Company in India',
    serviceType: 'Turnkey Commercial Interior Fit-Out & Contracting',
    description: 'Turnkey commercial interior contractor in India delivering bare-shell to handover office fit-outs, retail spaces, MEP engineering, architectural lighting, and factory joinery under one contract.',
    path: '/commercial-fit-outs',
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Commercial Fit-Outs', path: '/commercial-fit-outs' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <PageHero
        eyebrow="Commercial Fit-Out Company in India"
        title="Turnkey commercial interior contractor in India"
        subtitle="A full-service commercial interior fit-out company delivering corporate offices, retail flagships, showrooms, and campuses from bare shell to handover."
        image="/imgs/commercial/havana-lounge-bareilly-1.jpg"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Selected work"
            title="Commercial interiors, delivered turnkey"
          />
          <div className="mt-12">
            <ProjectGrid items={commercial} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-accent">
              Start a commercial project
            </Link>
          </div>
        </div>
      </section>
      <LandingCopy content={LANDING['commercial-fit-outs']} path="/commercial-fit-outs" />
    </>
  );
}
