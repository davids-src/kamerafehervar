import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  Sun,
  Wrench,
} from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { SystemDiagram } from '@/components/SystemDiagram';
import { HeroReveal, Reveal } from '@/components/Reveal';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { SectionHeading } from '@/components/SectionHeading';
import { TrustStrip } from '@/components/TrustStrip';
import { FinalCta } from '@/components/FinalCta';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ReferenceCard } from '@/components/ReferenceCard';
import { FAQ_ITEMS } from '@/lib/faq';
import { REFERENCE_PROJECTS } from '@/lib/references';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/routes';
import {
  MATERIALS_DISCLAIMER,
  VAT_LABEL,
  buildQuoteHref,
  formatPricingDisplay,
  getFeaturedPricingItems,
  getPriceTypeLabel,
} from '@/lib/pricing-data';

export const metadata: Metadata = {
  title: 'Kamerarendszer telepítés Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron és Fejér vármegyében. Fix munkadíjak, tételes ajánlat családi házhoz, nyaralóhoz, üzlethez és telephelyhez.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Kamerarendszer telepítés Székesfehérváron | Kamera Fehérvár',
    description:
      'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron és Fejér vármegyében. Fix munkadíjak, tételes ajánlat.',
  },
};

const useCases = [
  {
    title: 'Családi ház',
    text: 'Bejárat, kapu, udvar és gépjárműbeálló megfigyelése a helyszín adottságai szerint, rendezett kábelezéssel.',
    href: '/csaladi-haz-nyaralo',
    icon: Home,
  },
  {
    title: 'Nyaraló',
    text: 'Távol lévő ingatlan ellenőrzése telefonról vagy számítógépről, amennyiben a hálózati feltételek adottak.',
    href: '/csaladi-haz-nyaralo',
    icon: Sun,
  },
  {
    title: 'Üzlet',
    text: 'Bejárat, eladótér és kasszazóna kamerás megfigyelése a jogszerű használat feltételeinek figyelembevételével.',
    href: '/uzlet-telephely',
    icon: Store,
  },
  {
    title: 'Társasház és telephely',
    text: 'Kültéri és beltéri területek, parkolók, raktárak és közös terek egyedi fix ajánlat alapján méretezett lefedése.',
    href: '/uzlet-telephely',
    icon: Building2,
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Ajánlatkérés',
    text: 'Megadja a helyszínt, az ingatlan típusát és a feladatot (új telepítés, bővítés vagy javítás).',
  },
  {
    step: '02',
    title: 'Helyszíni felmérés',
    text: 'Egyeztetjük a kamerák pontos helyét, látómezejét, a kábelnyomvonalat és a hálózati feltételeket.',
  },
  {
    step: '03',
    title: 'Tételes ajánlat',
    text: 'Átlátható ajánlatot adunk: külön szerepel a fix munkadíj, valamint a kamerák, NVR, HDD és anyagok.',
  },
  {
    step: '04',
    title: 'Kivitelezés',
    text: 'Szakszerű kábelezés, kamera- és rögzítőtelepítés, hálózati és mobilos elérés beállítása.',
  },
  {
    step: '05',
    title: 'Átadás és próba',
    text: 'Közös kép- és rögzítési próba, kezelési tájékoztató és hivatalos áfás számlázás.',
  },
];

const postInquirySteps = [
  {
    title: '1. Gyors visszahívás és előzetes egyeztetés',
    text: 'Átnézzük az elküldött igényt, és telefonon egyeztetjük a helyszín alapadatait, valamint a lehetséges megoldásokat.',
  },
  {
    title: '2. Helyszíni szemle vagy kompatibilitás-vizsgálat',
    text: 'Új rendszernél megtervezzük a kamerakiosztást és a kábelutat; javításnál vagy bővítésnél azonosítjuk a meglévő eszközöket.',
  },
  {
    title: '3. Írásos, tételes ajánlat elfogadás utáni indulással',
    text: 'Munkát csak előzetesen elfogadott, tételes ajánlat alapján végzünk – rejtett költségek és meglepetések nélkül.',
  },
];

export default function HomePage() {
  const featuredPrices = getFeaturedPricingItems();

  return (
    <SiteShell>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-bg pt-14 pb-16 lg:pt-24 lg:pb-24">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute left-0 top-0 w-[540px] h-[440px] pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at 20% 20%, rgba(26,107,232,0.18) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-site mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <HeroReveal>
            <span className="eyebrow-chip">Székesfehérvár · Fejér vármegye · Fix munkadíjak</span>
            <h1 className="font-display mt-5 text-[32px] sm:text-[44px] lg:text-[52px] font-bold text-ink tracking-[-0.03em] leading-[1.08]">
              Kamerarendszer telepítés Székesfehérváron – tervezés, kivitelezés és javítás
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted leading-[1.7] max-w-xl">
              Kamerarendszert építünk családi házakhoz, nyaralókhoz, üzletekhez, társasházakhoz és telephelyekhez. A
              helyszínhez igazítjuk a kamerák elhelyezését, a kábelezést, a rögzítést és a távoli elérést.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <PrimaryButton href="/kapcsolat?tipus=uj" location="hero" label="Ajánlatot kérek">
                Ajánlatot kérek
                <ArrowRight size={18} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton href="/kapcsolat?tipus=javitas" location="hero" label="Kamerát javíttatnék">
                Kamerát javíttatnék
              </SecondaryButton>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-1.5 text-silver hover:text-accent transition-colors font-medium"
              >
                <Phone size={14} className="text-accent" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
              <Link href="/arak" className="inline-flex items-center gap-1 text-accent hover:underline font-medium">
                Fix munkadíjak megtekintése
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link href="/kalkulator" className="hover:text-ink transition-colors">
                Munkadíj-kalkulátor
              </Link>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.1}>
            <div className="relative aspect-[4/3] rounded-lg border border-line overflow-hidden bg-surface shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)]">
              <Image
                src="/kep_kezdolapra.png"
                alt="Kamerarendszer tervezés és telepítés Székesfehérváron – kültéri kamera, kábelezés és NVR rögzítés"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(11,13,18,0.65), rgba(11,13,18,0.08) 45%)' }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded bg-[#0B0D12]/85 backdrop-blur-md border border-line/80 px-4 py-2.5 text-xs">
                <span className="text-ink font-medium">Hikvision · Dahua · VideoSec</span>
                <span className="text-accent font-mono uppercase tracking-wider">{VAT_LABEL}</span>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      <TrustStrip
        items={[
          'Székesfehérvár és Fejér vármegye',
          'Átlátható, fix díjas munkadíjak (27% ÁFA)',
          'Kizárólag kamerarendszerekre szakosodva',
        ]}
      />

      {/* 2. LAKOSSÁGI ÉS ÜZLETI FELHASZNÁLÁSI TERÜLETEK */}
      <section className="py-20 lg:py-24 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Felhasználási területek"
              title="Lakossági és üzleti kamerarendszerek"
              description="Minden helyszín más: a megfigyelendő zónák, a fényviszonyok és a kábelezési lehetőségek alapján tervezzük meg a rendszert."
            />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <Link href={item.href} className="surface-card h-full flex flex-col justify-between group">
                    <div>
                      <div className="w-10 h-10 rounded bg-panel border border-line flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5 text-accent" strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-semibold text-lg text-ink mb-2">{item.title}</h3>
                      <p className="text-sm text-muted leading-[1.7] mb-4">{item.text}</p>
                    </div>
                    <span className="text-sm text-accent inline-flex items-center gap-1 font-medium">
                      Részletek
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ÚJ KAMERARENDSZER VAGY MEGLÉVŐ RENDSZER HIBÁJA? */}
      <section className="py-20 lg:py-24 bg-surface border-y border-line">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Hogyan segíthetünk?"
              title="Új kamerarendszer vagy meglévő rendszer hibája?"
            />
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <Reveal delay={0.05}>
              <article className="card-elevated p-7 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded bg-accent/15 border border-accent/30 flex items-center justify-center">
                      <Camera className="w-5 h-5 text-accent" aria-hidden="true" />
                    </div>
                    <span className="label text-accent">Tervezés és kivitelezés</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-ink mb-3">Új kamerarendszer telepítése</h3>
                  <p className="text-muted leading-[1.7] mb-6">
                    Tervezés, kamerakiosztás, kábelnyomvonal kiépítés, NVR rögzítő és mobilos távoli elérés
                    beállítása, közös próba és átadás.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <PrimaryButton href="/kapcsolat?tipus=uj" location="intent_split" label="Ajánlatot kérek">
                    Ajánlatot kérek
                    <ArrowRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="/kamerarendszer-telepites" location="intent_split" label="Telepítés menete">
                    Telepítés menete
                  </SecondaryButton>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="card-elevated p-7 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded bg-accent/15 border border-accent/30 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-accent" aria-hidden="true" />
                    </div>
                    <span className="label text-accent">Szerviz és bővítés</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-ink mb-3">
                    Meglévő kamerarendszer javítása vagy bővítése
                  </h3>
                  <p className="text-muted leading-[1.7] mb-6">
                    Nincs kép, hibás kamera, rögzítési hiba, akadozó távoli elérés vagy új kamera hozzáadása — először
                    azonosítjuk a rendszert és a kompatibilitást.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <PrimaryButton href="/kapcsolat?tipus=javitas" location="intent_split" label="Kamerát javíttatnék">
                    Kamerát javíttatnék
                    <ArrowRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="/kamerarendszer-javitas" location="intent_split" label="Javítás és bővítés">
                    Javítás és bővítés
                  </SecondaryButton>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. TELEPÍTÉSI FOLYAMAT ÖT LÉPÉSBEN */}
      <section className="py-20 lg:py-24 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Munkamenet"
              title="Telepítési folyamat öt lépésben"
              description="Átlátható műszaki egyeztetés és kivitelezés az első kapcsolatfelvételtől a rendszer átadásáig."
            />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05}>
                <article className="surface-card h-full p-6 flex flex-col">
                  <span className="font-mono text-xs font-semibold text-accent tracking-widest mb-3">
                    {item.step}. LÉPÉS
                  </span>
                  <h3 className="font-display font-semibold text-lg text-ink mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-[1.65]">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 rounded-lg border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <h3 className="font-display text-lg font-semibold text-ink">Egy tipikus kamerarendszer felépítése</h3>
              <Link href="/kamerarendszer-tervezes" className="text-xs text-accent hover:underline font-medium">
                Kamerarendszer tervezés részletei →
              </Link>
            </div>
            <SystemDiagram />
          </div>
        </div>
      </section>

      {/* 5. KIEMELT FIX MUNKADÍJAK */}
      <section className="py-20 lg:py-24 bg-surface border-y border-line">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <SectionHeading
                eyebrow="Átlátható díjazás"
                title="Kiemelt fix munkadíjak"
                description={`${VAT_LABEL}. ${MATERIALS_DISCLAIMER}`}
              />
              <div className="shrink-0">
                <SecondaryButton href="/arak" location="home_pricing" label="Teljes árlista megtekintése">
                  Teljes árlista megtekintése
                  <ArrowRight size={16} aria-hidden="true" />
                </SecondaryButton>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPrices.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.04}>
                <article className="card-elevated p-6 h-full flex flex-col justify-between hover:border-accent/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="eyebrow-chip">
                        {item.unit === 'csomag' ? 'Munkadíj csomag' : getPriceTypeLabel(item.type)}
                      </span>
                      <span className="text-xs text-muted">bruttó, 27% ÁFA</span>
                    </div>
                    <h3 className="font-display font-semibold text-ink text-lg leading-snug mb-2">{item.name}</h3>
                    <p className="font-display text-2xl font-bold text-accent mb-1 whitespace-nowrap">
                      {formatPricingDisplay(item)}
                    </p>
                    <p className="text-xs font-medium text-silver mb-3">
                      Munkadíj · az eszközök és anyagok külön fizetendők
                    </p>
                    {item.note && <p className="text-sm text-muted leading-[1.65] mb-4">{item.note}</p>}
                    {item.workSteps && item.workSteps.length > 0 && (
                      <ul className="space-y-1.5 border-t border-line/70 pt-3 mb-5">
                        {item.workSteps.map((step) => (
                          <li key={step} className="flex items-start gap-2 text-xs text-muted leading-[1.5]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <Link
                    href={buildQuoteHref(item)}
                    className="inline-flex items-center justify-between w-full rounded-[4px] border border-line bg-surface hover:border-accent/50 hover:text-accent px-4 py-2.5 text-sm font-medium text-ink transition-colors"
                  >
                    Ajánlatkérés erre a munkára
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VALÓDI REFERENCIÁK */}
      <section className="py-20 lg:py-24 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Referenciák"
              title="Valódi, elvégzett kamerarendszerek"
              description="Korábbi kivitelezéseink Székesfehérváron és Fejér vármegyében. A helyszínek és ügyfelek védelme érdekében anonimizálva."
            />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REFERENCE_PROJECTS.slice(0, 3).map((project, index) => (
              <ReferenceCard key={project.id} project={project} index={index} />
            ))}
          </div>
          <div className="mt-8">
            <SecondaryButton href="/referenciak" location="home_references" label="Összes referencia megtekintése">
              Összes referencia megtekintése
              <ArrowRight size={16} aria-hidden="true" />
            </SecondaryButton>
          </div>
        </div>
      </section>

      {/* 7. MI TÖRTÉNIK AZ AJÁNLATKÉRÉS UTÁN? */}
      <section className="py-20 lg:py-24 bg-surface border-y border-line">
        <div className="max-w-site mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Következő lépések"
                  title="Mi történik az ajánlatkérés után?"
                  description="Nincs kötelezettség és nincs sablonos becslés: a helyszín alapján tételesen egyeztetünk."
                />
                <div className="mt-7 flex flex-wrap gap-3">
                  <PrimaryButton href="/kalkulator" location="home_post_inquiry" label="Munkadíj-kalkulátor">
                    Munkadíj-kalkulátor indítása
                    <ArrowRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="/kapcsolat" location="home_post_inquiry" label="Közvetlen ajánlatkérés">
                    Közvetlen ajánlatkérés
                  </SecondaryButton>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {postInquirySteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.05}>
                  <div className="card-elevated p-5 sm:p-6 flex items-start gap-4">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display font-semibold text-ink text-base mb-1">{step.title}</h3>
                      <p className="text-sm text-muted leading-[1.65]">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SZOLGÁLTATÁSI TERÜLET */}
      <section className="py-20 bg-bg border-b border-line/50">
        <div className="max-w-site mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center">
          <Reveal>
            <div className="flex items-center gap-2 text-accent mb-3">
              <MapPin size={18} aria-hidden="true" />
              <span className="label">Szolgáltatási terület</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-4">
              Székesfehérvár és Fejér vármegye
            </h2>
            <p className="text-muted leading-[1.7]">
              Helyszíni felmérést, új kamerarendszer telepítést, meglévő rendszerek javítását, bővítését és
              karbantartását Székesfehérváron és Fejér vármegyében vállaljuk.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="surface-card flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display font-semibold text-ink mb-2">Jogszerű használat és adatkezelés</h3>
                <p className="text-sm text-muted leading-[1.7]">
                  A kamerarendszer telepítése önmagában nem jelent automatikus adatvédelmi megfelelőséget. A megfigyelés
                  célját, jogalapját, tájékoztatását és megőrzési idejét az üzemeltető ügyfél határozza meg.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. GYAKORI KÉRDÉSEK */}
      <section className="py-20 lg:py-24 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading eyebrow="Gyakori kérdések" title="A telepítés előtt ezeket szokták megkérdezni." />
          </Reveal>
          <div className="mt-10 max-w-3xl">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link href="/arak" className="text-accent hover:underline font-medium">
              Árak és feltételek →
            </Link>
            <Link href="/kamerarendszer-telepites" className="text-muted hover:text-ink transition-colors">
              Kamerarendszer telepítés →
            </Link>
            <Link href="/kamerarendszer-javitas" className="text-muted hover:text-ink transition-colors">
              Kamerarendszer javítás →
            </Link>
            <Link href="/kamerarendszer-tervezes" className="text-muted hover:text-ink transition-colors">
              Kamerarendszer tervezés →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-6 bg-surface border-t border-line">
        <div className="max-w-site mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted">
            A Kamera Fehérvár szolgáltatást a <span className="font-semibold text-ink">SIROTECH Kft.</span> nyújtja.
          </p>
          <p className="text-xs text-muted">Hikvision · Dahua · VideoSec rendszerek telepítése és szervize</p>
        </div>
      </section>

      {/* 10. KAPCSOLAT ÉS AJÁNLATKÉRÉS */}
      <FinalCta
        title="Új kamerarendszer vagy javítás?"
        description="Adja meg a helyszínt, az ingatlan típusát és röviden, mire van szüksége. Tételes, átlátható ajánlattal válaszolunk."
        primary={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
        secondary={{ label: 'Árak megtekintése', href: '/arak' }}
      />
    </SiteShell>
  );
}
