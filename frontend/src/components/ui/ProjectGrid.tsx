import type { Project } from '@/lib/data';
import Reveal from './Reveal';
import Image from 'next/image';
import Link from 'next/link';
import { cleanImagePath } from '@/lib/imageUtils';

export default function ProjectGrid({ items }: { items: Project[] | null }) {
  if (!items || !Array.isArray(items) || items.length === 0) return null;

  return (
    <div className="grid gap-6 sm:gap-8 sm:grid-cols-2">
      {items.map((p, i) => {
        let displayImage = cleanImagePath(p.image);
        if (p.slug === 'gucci') displayImage = '/imgs/commercial/gucci-green.webp';
        if (p.slug === 'malabar-gold') displayImage = '/imgs/commercial/malabar-gold-cover.webp';
        if (p.slug === 'png') displayImage = '/imgs/commercial/png1.jpg';

        return (
          <Reveal key={p.slug} index={i % 2} as="div">
            <Link href={`/portfolio/${p.slug}`} className="group block h-full">
              <article className="project-card-1">
                {/* Image */}
                <Image
                  src={displayImage}
                  alt={p.alt || `${p.name} — ${p.category}`}
                  className="project-card-2"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                />

                {/* Dark Vignette Overlay for Text Legibility */}
                <div className="project-card-3" />

                {/* Top Category Badge */}
                <div className="project-card-4">
                  <span className="project-card-5">
                    {p.category}
                  </span>
                  {p.area && (
                    <span className="project-card-6">
                      {p.area} sq ft
                    </span>
                  )}
                </div>

                {/* Bottom Details Content */}
                <div className="project-card-7">
                  {p.location && (
                    <span className="project-card-8">
                      {p.location}
                    </span>
                  )}
                  <h3 className="project-card-9">
                    {p.name}
                  </h3>
                  
                  <div className="project-card-10">
                    <span className="project-card-11">
                      View Turnkey Case Study
                    </span>
                    <span className="project-card-12">
                      →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
