import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator, CheckCircle2, Info } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';
import { TrustStrip } from '@/components/TrustStrip';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { FinalCta } from '@/components/FinalCta';
import { Reveal } from '@/components/Reveal';
import {
  MATERIALS_DISCLAIMER,
  PRICING_CATEGORIES,
  PRICING_CONDITIONS,
  VAT_LABEL,
  buildQuoteHref,
  formatPricingDisplay,
  getPriceTypeLabel,
} from '@/lib/pricing-data';

export const metadata: Metadata = {
  title: 'Kamerarendszer telepítés árak Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer telepítés, bővítés és javítás fix munkadíjai Székesfehérváron. Bruttó árak 27% ÁFÁ-val; a kamerák, rögzítők és anyagok külön tételt képeznek.',
  alternates: { canonical: '/arak' },
  openGraph: {
    title: 'Kamerarendszer telepítés árak Székesfehérváron | Kamera Fehérvár',
    description:
      'Fix díjas kamerarendszer telepítési, bővítési és javítási munkadíjak Székesfehérváron (bruttó árak, 27% ÁFA).',
  },
};

export default function ArakPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-16 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[380px] pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at center, rgba(26,107,232,0.1) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Árak', url: '/arak' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Fix díjas munkadíjak · 27% ÁFA"
            title="Kamerarendszer telepítés árak Székesfehérváron"
            description="A kamerarendszer telepítési munkadíját előre meghatározott, átlátható tételek alapján számoljuk. A kamerák, rögzítők, merevlemezek és egyéb anyagok külön szerepelnek az ajánlatban."
            as="h1"
          />
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <PrimaryButton href="/kapcsolat?tipus=uj" location="arak_hero" label="Ajánlatot kérek">
              Ajánlatot kérek
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton href="/kalkulator" location="arak_hero" label="Munkadíj-kalkulátor">
              <Calculator size={16} aria-hidden="true" />
              Munkadíj-kalkulátor
            </SecondaryButton>
          </div>
        </div>
      </section>

      <TrustStrip
        items={[
          VAT_LABEL,
          'Kizárólag munkadíjak — nincs rejtett óradíj',
          'Eszközök és anyagok külön tételesen',
        ]}
      />

      <section className="py-12 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <div className="rounded-lg border border-accent/30 bg-surface p-5 sm:p-6 flex items-start gap-4">
            <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-muted leading-[1.7]">
              <p className="text-ink font-semibold mb-1">Fontos tudnivaló az árakról</p>
              <p>
                {VAT_LABEL}. {MATERIALS_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-bg">
        <div className="max-w-site mx-auto px-6 space-y-14">
          {PRICING_CATEGORIES.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 pb-4 border-b border-line">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">{category.name}</h2>
                    {category.note && <p className="mt-2 text-sm text-muted">{category.note}</p>}
                  </div>
                  <Link
                    href={`/kapcsolat?tipus=${category.defaultTaskSlug}&szolgaltatas=${encodeURIComponent(category.name)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline shrink-0"
                  >
                    Ajánlatkérés ebben a kategóriában
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => (
                  <article
                    key={item.id}
                    className="card-elevated p-6 flex flex-col justify-between hover:border-accent/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="eyebrow-chip">{getPriceTypeLabel(item.type)}</span>
                        <span className="text-xs text-muted">bruttó, 27% ÁFA</span>
                      </div>
                      <h3 className="font-display font-semibold text-lg text-ink leading-snug mb-3">{item.name}</h3>
                      <p className="font-display text-2xl font-bold text-accent mb-3">{formatPricingDisplay(item)}</p>
                      {item.note && <p className="text-sm text-muted leading-[1.65] mb-5">{item.note}</p>}
                    </div>
                    <Link
                      href={buildQuoteHref(item)}
                      className="inline-flex items-center justify-between w-full rounded-[4px] border border-line bg-surface hover:border-accent/50 hover:text-accent px-4 py-2.5 text-sm font-medium text-ink transition-colors mt-2"
                    >
                      Ajánlatkérés erre a tételre
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-surface border-y border-line">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Feltételek"
              title="Árazási és kivitelezési feltételek"
              description="Minden munkánkat előre egyeztetett, átlátható feltételek mellett végezzük."
            />
          </Reveal>
          <ul className="mt-8 grid md:grid-cols-2 gap-4">
            {PRICING_CONDITIONS.map((condition) => (
              <li
                key={condition}
                className="card-elevated p-4 sm:p-5 flex items-start gap-3 text-sm text-muted leading-[1.65]"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <span>{condition}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link href="/kamerarendszer-telepites" className="hover:text-ink transition-colors">
              Kamerarendszer telepítés →
            </Link>
            <Link href="/kamerarendszer-javitas" className="hover:text-ink transition-colors">
              Kamerarendszer javítás →
            </Link>
            <Link href="/kamerarendszer-tervezes" className="hover:text-ink transition-colors">
              Kamerarendszer tervezés →
            </Link>
            <Link href="/kalkulator" className="text-accent hover:underline font-medium">
              Munkadíj-kalkulátor →
            </Link>
            <Link href="/kapcsolat" className="hover:text-ink transition-colors">
              Kapcsolat →
            </Link>
          </div>
        </div>
      </section>

      <FinalCta
        title="Szeretne tételes, végleges árajánlatot?"
        description="Adja meg a helyszínt és a kameraszámot, vagy indítsa el a munkadíj-kalkulátort. Az eszközöket és a munkadíjat tételesen külön tüntetjük fel."
        primary={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
        secondary={{ label: 'Munkadíj-kalkulátor', href: '/kalkulator' }}
        location="arak_final"
      />
    </SiteShell>
  );
}
