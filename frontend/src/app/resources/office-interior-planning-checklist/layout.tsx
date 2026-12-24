import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The page is a client component, which can't export metadata. Without this it
// inherited the homepage's title and canonical, telling Google to ignore it.
export const metadata: Metadata = pageMetadata({
  path: '/resources/office-interior-planning-checklist',
  title: 'Office Interior Planning Checklist',
  description:
    'A practical checklist for planning an office interior in India, from the first site checks and budget to site work and handover.',
  socialTitle: 'Office Interior Planning Checklist — Brand Kettle BuildSpaces',
  socialDescription: 'Work through the decisions that matter before and during an office fit-out.',
  image: '/imgs/commercial/home1.webp',
  imageAlt: 'Office interior delivered by Brand Kettle BuildSpaces',
});

export default function OfficeInteriorPlanningChecklistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
