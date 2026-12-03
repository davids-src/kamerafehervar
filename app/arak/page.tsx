import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator, CheckCircle2, Info, Phone } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';
import { TrustStrip } from '@/components/TrustStrip';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { FinalCta } from '@/components/FinalCta';
import { Reveal } from '@/components/Reveal';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/routes';
import {
  LABOR_ONLY_BADGE,
  MATERIALS_DISCLAIMER,
  PACKAGE_CATEGORY,
  PRICING_CONDITIONS,
  SERVICE_CATEGORIES,
  VAT_LABEL,
  buildQuoteHref,
  formatPricingDisplay,
  getPriceTypeLabel,
} from '@/lib/pricing-data';

export const metadata: Metadata = {
  title: 'Kamerarendszer telepítés és karbantartás árak Székesfehérváron | Kamera Fehérvár',
  description:
    'Lakossági kamerarendszer telepítési, javítási és karbantartási munkadíjak Székesfehérváron. Bruttó árak (27% ÁFA); a kamerák, rögzítők és anyagok külön fizetendők.',
  alternates: { canonical: '/arak' },
  openGraph: {
    title: 'Kamerarendszer telepítés árak Székesfehérváron | Kamera Fehérvár',
    description:
      'Átlátható lakossági kamerarendszer telepítési, bővítési, javítási és karbantartási munkadíjak Székesfehérváron.',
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
            eyebrow="Lakossági bruttó árak · 27% ÁFA"
            title="Kamerarendszer telepítés és karbantartás árak Székesfehérváron"
            description="A feltüntetett összegek kizárólag telepítési és szolgáltatási munkadíjak. A kamerák, rögzítők, merevlemezek, kábelek, kapcsolók, dobozok és egyéb anyagok külön fizetendők."
            as="h1"
          />
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <PrimaryButton href="/kapcsolat?tipus=uj" location="arak_hero" label="Ajánlatot kérek">
              Ajánlatot kérek
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton href="/kalkulator" location="arak_hero" label="Munkadíj-kalkulátor">
              <Calculator size={16} aria-hidden="true" />
              Munkadíj-kalkulátor
            </SecondaryButton>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-line bg-surface hover:border-accent/50 hover:text-accent px-4 py-2.5 text-sm font-medium text-ink transition-colors"
            >
              <Phone size={15} className="text-accent" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <TrustStrip
        items={[
          VAT_LABEL,
          'Kizárólag átlátható munkadíjak',
          'Eszközök és anyagok külön fizetendők',
        ]}
      />

      <section className="py-10 bg-bg">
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

      {/* 1. KÜLÖN BLOKK: LAKOSSÁGI TELEPÍTÉSI CSOMAGOK (MUNKADÍJAK) */}
      <section id={PACKAGE_CATEGORY.id} className="py-12 bg-surface border-y border-line scroll-mt-24">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 pb-4 border-b border-line">
              <div>
                <span className="eyebrow-chip mb-3">{LABOR_ONLY_BADGE}</span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {PACKAGE_CATEGORY.name}
                </h2>
                {PACKAGE_CATEGORY.note && (
                  <p className="mt-2 text-sm text-muted max-w-3xl leading-[1.65]">{PACKAGE_CATEGORY.note}</p>
                )}
              </div>
              <Link
                href="/kapcsolat?tipus=uj"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline shrink-0"
              >
                Csomag ajánlatkérés
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PACKAGE_CATEGORY.items.map((item) => (
              <article
                key={item.id}
                className="card-elevated p-6 flex flex-col justify-between hover:border-accent/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="eyebrow-chip">Munkadíj csomag</span>
                    <span className="text-xs text-muted">bruttó, 27% ÁFA</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-ink leading-snug mb-2">
                    {item.name}
                  </h3>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-accent mb-1 whitespace-nowrap">
                    {formatPricingDisplay(item)}
                  </p>
                  <p className="text-xs font-medium text-silver mb-4">
                    Munkadíj — az eszközök és anyagok külön fizetendők
                  </p>
                  {item.note && <p className="text-sm text-muted leading-[1.65] mb-4">{item.note}</p>}

                  {item.workSteps && item.workSteps.length > 0 && (
                    <div className="border-t border-line/80 pt-4 mb-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-silver mb-2.5">
                        A csomag műszaki tartalma:
                      </p>
                      <ul className="space-y-2">
                        {item.workSteps.map((step) => (
                          <li key={step} className="flex items-start gap-2 text-xs sm:text-sm text-muted leading-[1.55]">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Link
                  href={buildQuoteHref(item)}
                  className="inline-flex items-center justify-between w-full rounded-[4px] border border-line bg-bg hover:border-accent/50 hover:text-accent px-4 py-2.5 text-sm font-medium text-ink transition-colors mt-2"
                >
                  Ajánlatkérés erre a csomagra
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. KÜLÖNÁLLÓ SZOLGÁLTATÁSOK ÁRLISTÁJA A CSOMAGOK ALATT */}
      <section className="py-16 bg-bg">
        <div className="max-w-site mx-auto px-6 space-y-14">
          {SERVICE_CATEGORIES.map((category) => (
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

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.items.map((item) => (
                  <article
                    key={item.id}
                    className="card-elevated p-5 sm:p-6 flex flex-col justify-between hover:border-accent/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="eyebrow-chip">{getPriceTypeLabel(item.type)}</span>
                        <span className="text-xs text-muted">bruttó, 27% ÁFA</span>
                      </div>
                      <h3 className="font-display font-semibold text-lg text-ink leading-snug mb-2">{item.name}</h3>
                      <p className="font-display text-2xl font-bold text-accent mb-2 whitespace-nowrap">
                        {formatPricingDisplay(item)}
                      </p>
                      <p className="text-xs text-silver mb-3">Munkadíj · anyagköltség külön</p>
                      {item.note && <p className="text-sm text-muted leading-[1.65] mb-4">{item.note}</p>}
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

          {/* TÁRSASHÁZI ÉS EGYEDI RENDSZEREK */}
          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="eyebrow-chip mb-3">Egyedi ajánlat</span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
                Társasházi, több lépcsőházas és nagyobb kamerarendszerek
              </h2>
              <p className="text-sm text-muted leading-[1.7]">
                Társasházi, több lépcsőházas és nagyobb kamerarendszerek, illetve hosszú vagy nehezen kivitelezhető
                kábelnyomvonal, jelentős faláttörés, magasban végzett munka vagy emelőkosár esetén minden esetben
                helyszíni felmérés alapján készítünk egyedi ajánlatot.
              </p>
            </div>
            <PrimaryButton href="/kapcsolat?tipus=uj" location="arak_egyedi" label="Egyedi ajánlatkérés">
              Egyedi ajánlatkérés
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryButton>
          </div>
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
