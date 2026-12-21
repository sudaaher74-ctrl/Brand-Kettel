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
  path: '/library-institutional-furniture',
  title: 'Institutional & Library Furniture Manufacturer | Custom Library Furniture Company',
  description: 'Brand Kettle BuildSpaces is a leading institutional furniture manufacturer, library furniture manufacturer, and custom library furniture company supplying heavy-duty library bookstacks, study carrels, reading tables, and campus furniture pan-India.',
  keywords: [
    'Institutional furniture manufacturer',
    'Library furniture manufacturer',
    'Custom library furniture company',
    'University & school furniture manufacturer India',
  ],
  socialTitle: 'Institutional & Library Furniture Manufacturer — Brand Kettle',
  socialDescription: 'Heavy-duty library shelving, acoustic study carrels, reading tables, and institutional campus furniture manufactured in-house and installed nationwide.',
  image: '/imgs/commercial/lic1.jpg',
  imageAlt: 'Institutional and library furniture manufactured and installed by Brand Kettle BuildSpaces',
});

export const revalidate = 60;
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function getInstitutionalProjects() {
  try {
    const res = await fetch(`${API_URL}/api/admin/projects`, { next: { revalidate: 60 } });
    if (!res.ok) return fallbackProjects.filter((p) => p.category.toLowerCase().includes('government') || p.category.toLowerCase().includes('institutional'));
    const data = await res.json();
    const inst = (Array.isArray(data) ? data : fallbackProjects).filter((p: any) => p.category.toLowerCase().includes('government') || p.category.toLowerCase().includes('institutional'));
    return inst.length > 0 ? inst : fallbackProjects.filter((p) => p.category.toLowerCase().includes('government') || p.category.toLowerCase().includes('institutional'));
  } catch (error) {
    console.warn(`Failed to fetch institutional projects:`, error);
    return fallbackProjects.filter((p) => p.category.toLowerCase().includes('government') || p.category.toLowerCase().includes('institutional'));
  }
}

export default async function LibraryInstitutionalFurniturePage() {
  const instProjects = await getInstitutionalProjects();

  const serviceSchema = serviceJsonLd({
    name: 'Institutional & Library Furniture Manufacturer',
    serviceType: 'Institutional and Custom Library Furniture Manufacturing',
    description: 'Institutional furniture manufacturer and custom library furniture company producing heavy-duty library bookstacks, study carrels, reading tables, circulation desks, and campus seating across India.',
    path: '/library-institutional-furniture',
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Institutional & Library Furniture', path: '/library-institutional-furniture' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <PageHero
        eyebrow="Institutional & Library Furniture Manufacturer"
        title="Custom library & institutional furniture company"
        subtitle="Heavy-duty library bookstacks, acoustic study carrels, reading tables, classroom desks, and public institutional furniture engineered for multi-decade campus use."
        image="/imgs/commercial/gem-jeevan-tara-1.jpg"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Institutional Work"
            title="Projects for government & education"
          />
          <div className="mt-12">
            <ProjectGrid items={instProjects} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-accent">
              Discuss your institutional needs
            </Link>
          </div>
        </div>
      </section>
      <LandingCopy content={LANDING['library-institutional-furniture']} path="/library-institutional-furniture" />
    </>
  );
}
