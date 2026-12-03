import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteShell } from './SiteShell';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { SectionHeading } from './SectionHeading';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { FinalCta } from './FinalCta';
import { Reveal } from './Reveal';

export interface ServiceBlock {
  title: string;
  text: string;
}

export function ServicePageLayout({
  crumbs,
  eyebrow,
  title,
  description,
  blocks,
  extra,
  location,
  primaryCta,
  secondaryCta,
}: {
  crumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  blocks: ServiceBlock[];
  extra?: ReactNode;
  location: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-8 pb-16 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[420px] h-[320px] pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at center, rgba(26,107,232,0.08) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={crumbs} className="mb-8" />
          <SectionHeading eyebrow={eyebrow} title={title} description={description} as="h1" />
        </div>
      </section>

      <section className="py-20 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {blocks.map((block, index) => (
              <Reveal key={block.title} delay={index * 0.06}>
                <article className="surface-card h-full hover:scale-[1.02]">
                  <h2 className="font-display text-lg font-semibold text-ink mb-3">{block.title}</h2>
                  <p className="text-sm text-muted leading-[1.7]">{block.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {extra}

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <PrimaryButton href={primaryCta.href} location={location} label={primaryCta.label}>
              {primaryCta.label}
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryButton>
            {secondaryCta ? (
              <SecondaryButton href={secondaryCta.href} location={location} label={secondaryCta.label}>
                {secondaryCta.label}
              </SecondaryButton>
            ) : (
              <SecondaryButton href="/arak" location={location} label="Fix munkadíjak megtekintése">
                Fix munkadíjak megtekintése
              </SecondaryButton>
            )}
          </div>

          <div className="mt-10 pt-8 border-t border-line/60 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link href="/arak" className="text-accent hover:underline font-medium">
              Árlista és munkadíjak →
            </Link>
            <Link href="/kalkulator" className="hover:text-ink transition-colors">
              Munkadíj-kalkulátor →
            </Link>
            <Link href="/kamerarendszer-telepites" className="hover:text-ink transition-colors">
              Kamerarendszer telepítés →
            </Link>
            <Link href="/kamerarendszer-javitas" className="hover:text-ink transition-colors">
              Kamerarendszer javítás →
            </Link>
            <Link href="/kamerarendszer-tervezes" className="hover:text-ink transition-colors">
              Kamerarendszer tervezés →
            </Link>
            <Link href="/kapcsolat" className="hover:text-ink transition-colors">
              Kapcsolat →
            </Link>
          </div>
        </div>
      </section>

      <FinalCta
        title="Új kamerarendszer vagy javítás?"
        description="Adja meg a helyszínt, az ingatlan típusát és röviden, mire van szüksége."
        primary={primaryCta}
        secondary={{ label: 'Megnézem a referenciákat', href: '/referenciak' }}
        location={`${location}_final`}
      />
    </SiteShell>
  );
}
