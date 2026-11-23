import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardList,
  Eye,
  Home,
  Moon,
  Search,
  Shield,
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

export const metadata: Metadata = {
  title: 'Kamerarendszer Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron. Családi ház, nyaraló, üzlet és telephely.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Kamerarendszer Székesfehérváron | Kamera Fehérvár',
    description:
      'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron. Családi ház, nyaraló, üzlet és telephely.',
  },
};

const benefits = [
  {
    title: 'Távoli rálátás',
    text: 'A rendszer és az internetkapcsolat képességeitől függően telefonról vagy számítógépről is ellenőrizhető a kamerakép.',
    icon: Eye,
  },
  {
    title: 'Visszakereshető események',
    text: 'A rögzített felvétel a megfelelő jogosultsággal és a rendszer beállításai szerint visszakereshető.',
    icon: Search,
  },
  {
    title: 'Éjszakai megfigyelés',
    text: 'A megfelelő kamerával és elhelyezéssel gyenge fényviszonyok között is használható képet lehet elérni.',
    icon: Moon,
  },
  {
    title: 'Látható védelmi eszköz',
    text: 'A kamera jelenléte visszatartó hatású lehet, de bűncselekmény megelőzésére vagy megakadályozására nem adható garancia.',
    icon: Shield,
  },
];

const useCases = [
  {
    title: 'Családi ház',
    text: 'Bejárat, kapu, udvar vagy más indokolt terület megfigyelése a helyszín adottságai szerint.',
    href: '/csaladi-haz-nyaralo',
    icon: Home,
  },
  {
    title: 'Nyaraló',
    text: 'Távol lévő ingatlan ellenőrzése, amennyiben a hálózati és rendszerfeltételek adottak.',
    href: '/csaladi-haz-nyaralo',
    icon: Sun,
  },
  {
    title: 'Üzlet',
    text: 'Bejárat, vásárlótér vagy üzemi terület kamerás megfigyelése a jogszerű használat feltételeinek figyelembevételével.',
    href: '/uzlet-telephely',
    icon: Store,
  },
  {
    title: 'Telephely',
    text: 'Kültéri és beltéri területek kamerás lefedése az adott helyszínhez igazítva.',
    href: '/uzlet-telephely',
    icon: Building2,
  },
];

const services = [
  {
    title: 'Tervezés',
    text: 'A kamerák helyét, látómezőjét, rögzítési igényét és a hálózati feltételeket a helyszín alapján tervezzük meg.',
    href: '/kamerarendszer-tervezes',
    icon: ClipboardList,
  },
  {
    title: 'Kivitelezés',
    text: 'Kábelezés, kamera és rögzítő telepítése, hálózati beállítás, próba és átadás.',
    href: '/kamerarendszer-telepites',
    icon: Camera,
  },
  {
    title: 'Javítás',
    text: 'Nincs kép, hibás kamera, rögzítési vagy elérési probléma esetén először azonosítjuk a rendszert és a hiba körét.',
    href: '/kamerarendszer-javitas',
    icon: Wrench,
  },
  {
    title: 'Bővítés',
    text: 'Új kamera vagy rögzítési kapacitás hozzáadása előtt ellenőrizzük a meglévő rendszer kompatibilitását.',
    href: '/kamerarendszer-javitas',
    icon: ArrowRight,
  },
  {
    title: 'Karbantartás',
    text: 'A rendszer állapotának, képének, rögzítésének és szükséges beállításainak egyeztetett ellenőrzése.',
    href: '/kapcsolat?tipus=karbantartas',
    icon: CheckCircle2,
  },
];

export default function HomePage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute left-0 top-0 w-[520px] h-[420px] pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at 20% 20%, rgba(26,107,232,0.16) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-site mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <HeroReveal>
            <span className="eyebrow-chip">Kamerarendszerek · tervezés · kivitelezés</span>
            <h1 className="font-display mt-6 text-[36px] sm:text-[48px] lg:text-[60px] font-bold text-ink tracking-[-0.04em] leading-[1.05]">
              Kamerarendszer Székesfehérváron – tervezés, telepítés és javítás.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted leading-[1.7] max-w-xl">
              Családi házhoz, nyaralóhoz, üzlethez vagy telephelyhez. Új rendszert építünk, meglévőt bővítünk, és
              hibával is kereshet.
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
          </HeroReveal>
          <HeroReveal delay={0.12}>
            <div className="relative aspect-[4/3] rounded-lg border border-line overflow-hidden bg-surface">
              <Image
                src="/kep_kezdolapra.png"
                alt="Kamerarendszer tervezés és telepítés – kamera, kábelezés és rögzítés"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(10,10,12,0.55), rgba(10,10,12,0.08) 45%)' }}
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      <TrustStrip
        items={[
          'Székesfehérvár és Fejér vármegye',
          'Otthontól ipari telephelyig',
          'Tervezés, telepítés és javítás',
        ]}
      />

      <section className="py-28 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading title="Új rendszer vagy meglévővel van probléma?" />
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <Reveal delay={0.06}>
              <article className="surface-card h-full hover:scale-[1.02]">
                <h3 className="font-display text-xl font-semibold text-ink mb-3">Új kamerarendszer</h3>
                <p className="text-muted leading-[1.7] mb-6">
                  Tervezés, eszközválasztás, kábelezés, telepítés, rögzítés és átadás.
                </p>
                <PrimaryButton href="/kapcsolat?tipus=uj" location="intent_split" label="Új rendszert szeretnék">
                  Új rendszert szeretnék
                  <ArrowRight size={16} aria-hidden="true" />
                </PrimaryButton>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="surface-card h-full hover:scale-[1.02]">
                <h3 className="font-display text-xl font-semibold text-ink mb-3">Meglévő kamerarendszer</h3>
                <p className="text-muted leading-[1.7] mb-6">
                  Nincs kép, hibás egy kamera, nem működik a rögzítés, távoli elérés vagy bővíteni szeretné a
                  rendszert.
                </p>
                <SecondaryButton
                  href="/kapcsolat?tipus=javitas"
                  location="intent_split"
                  label="Javítást / bővítést kérek"
                >
                  Javítást / bővítést kérek
                </SecondaryButton>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading title="Mire használható egy jól megtervezett kamerarendszer?" />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <article className="surface-card h-full hover:scale-[1.02]">
                    <Icon className="w-5 h-5 text-accent mb-4" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-display font-semibold text-ink mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-[1.7]">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading title="Kamerarendszerek különböző környezetekhez" />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <Link href={item.href} className="surface-card h-full block hover:scale-[1.02] group">
                    <Icon className="w-5 h-5 text-accent mb-4" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-display font-semibold text-ink mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-[1.7] mb-4">{item.text}</p>
                    <span className="text-sm text-accent inline-flex items-center gap-1">
                      Részletek
                      <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading title="A teljes kamerás feladattal kereshet." />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <Link href={item.href} className="surface-card h-full block hover:scale-[1.02] group">
                    <Icon className="w-5 h-5 text-accent mb-4" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-display font-semibold text-ink mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-[1.7]">{item.text}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Méretezés"
              title="Ésszerűen méretezett rendszer, felesleges eszközök nélkül."
              description="Nem előre csomagolt kameradarabszámból indulunk ki. Az ajánlat alapja a megfigyelni kívánt terület, a képigény, a rögzítés, a kábelezés és a helyszín."
            />
            <p className="mt-4 text-sm text-muted leading-[1.7] max-w-xl">
              Az ajánlatban az eszközök és a kivitelezés legyen egyértelműen követhető.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="surface-card">
              <h3 className="font-display font-semibold text-ink mb-3">Kamerarendszer helyszíni felmérése</h3>
              <p className="text-sm text-muted leading-[1.7] mb-6">
                A kamerák helyét, látómezejét, a szükséges eszközöket, a kábelezést és a rendszer műszaki feltételeit
                a helyszín adottságai alapján egyeztetjük.
              </p>
              <PrimaryButton href="/kapcsolat?tipus=uj" location="assessment" label="Felmérést kérek">
                Felmérést kérek
              </PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-surface border-y border-line">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading eyebrow="Eszközök" title="Márkák, amelyekkel dolgozunk." />
            <p className="mt-4 text-muted leading-[1.7] max-w-2xl">
              Hikvision · Dahua · VideoSec. Meglévő rendszer javításánál először azonosítjuk a pontos típust és a
              kompatibilitást.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Hikvision', 'Dahua', 'VideoSec'].map((brand) => (
                <div key={brand} className="rounded-lg border border-line bg-bg px-6 py-5">
                  <p className="font-mono text-sm tracking-wide text-silver">{brand}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-28 bg-bg">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading title="Egy tipikus kamerarendszer felépítése." />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-10 rounded-lg border border-line bg-surface p-6 sm:p-10">
              <SystemDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Referenciák"
              title="Korábbi kamerarendszer-projektjeink"
              description="Néhány elvégzett kamerarendszer Székesfehérváron és Fejér vármegyében. A részletek anonimizálva szerepelnek."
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

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              title="A kamera használatának jogszerűsége is számít."
              description="A megfigyelt terület, a tájékoztatás, a felvételek kezelése és a hozzáférés adatvédelmi kérdés lehet. A rendszer telepítése önmagában nem jelent jogi megfelelőségi garanciát; összetett esetben adatvédelmi vagy jogi szakértő bevonása indokolt."
            />
          </Reveal>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Igényfelmérés"
              title="Írja le a kamerarendszer-igényét lépésről lépésre."
              description="Az igényfelmérés strukturáltan gyűjti a helyszín, a terület és a rendszer típusát. Pontos ár a helyszín ismerete nélkül nem jelenik meg."
            />
          </Reveal>
          <div className="mt-8">
            <PrimaryButton href="/kalkulator" location="home_configurator" label="Igényfelmérés indítása">
              Igényfelmérés indítása
            </PrimaryButton>
          </div>
        </div>
      </section>

      <section className="py-28 bg-bg border-t border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading eyebrow="Gyakori kérdések" title="A telepítés előtt ezeket szokták megkérdezni." />
          </Reveal>
          <div className="mt-10 max-w-3xl">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <section className="py-8 bg-surface border-y border-line">
        <div className="max-w-site mx-auto px-6">
          <p className="text-xs text-muted">
            A Kamera Fehérvár szolgáltatást a <span className="font-semibold text-ink">SIROTECH Kft.</span> nyújtja.
          </p>
        </div>
      </section>

      <FinalCta
        title="Új kamerarendszer vagy javítás?"
        description="Adja meg a helyszínt, az ingatlan típusát és röviden, mire van szüksége."
        primary={{ label: 'Ajánlatkérés', href: '/kapcsolat' }}
        secondary={{ label: 'Igényfelmérés', href: '/kalkulator' }}
      />
    </SiteShell>
  );
}
