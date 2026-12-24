import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The page is a client component, which can't export metadata. Without this it
// inherited the homepage's title and canonical, telling Google to ignore it.
export const metadata: Metadata = pageMetadata({
  path: '/resources/fit-out-cost-calculator',
  title: 'Commercial Fit-Out Cost Calculator',
  description:
    'Estimate the cost of an office, retail, jewellery showroom or co-working fit-out in India by area, finish level and city.',
  socialTitle: 'Fit-Out Cost Calculator — Brand Kettle BuildSpaces',
  socialDescription: 'Get an indicative fit-out budget by area, space type, finish level and city.',
  image: '/imgs/commercial/home1.webp',
  imageAlt: 'Commercial interior delivered by Brand Kettle BuildSpaces',
});

export default function FitOutCostCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
