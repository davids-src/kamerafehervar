import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { SectionHeading } from '@/components/SectionHeading';
import { TrustStrip } from '@/components/TrustStrip';
import { FinalCta } from '@/components/FinalCta';
import { ReferenceGallery } from '@/components/ReferenceGallery';
import { Reveal } from '@/components/Reveal';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PHONE_HREF } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Kamerarendszer referenciák | Kamera Fehérvár',
  description:
    'Elvégzett kamerarendszer-projektek Székesfehérváron és Fejér vármegyében. Otthontól üzleten át ipari telephelyekig.',
  alternates: { canonical: '/referenciak' },
  openGraph: {
    title: 'Kamerarendszer referenciák | Kamera Fehérvár',
    description:
      'Elvégzett kamerarendszer-projektek Székesfehérváron és Fejér vármegyében. Otthontól üzleten át ipari telephelyekig.',
  },
};

export default function ReferenciakPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-16 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at center, rgba(26,107,232,0.07) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Referenciák', url: '/referenciak' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Elvégzett munkáink"
            title="Referenciáink"
            description="Néhány elvégzett kamerarendszer-projektünk Székesfehérváron és Fejér vármegyében. Otthontól üzleten át ipari telephelyekig."
            as="h1"
          />
        </div>
      </section>

      <TrustStrip
        items={[
          'Székesfehérvár és Fejér vármegye',
          'Otthontól ipari telephelyig',
          'Tervezés, kivitelezés és rendszerbővítés',
        ]}
      />

      <section className="py-28 bg-bg border-b border-line/50">
        <div className="max-w-site mx-auto px-6">
          <Reveal>
            <SectionHeading eyebrow="Projektek" title="Elvégzett kamerarendszer-projektek" className="mb-10" />
          </Reveal>
          <ReferenceGallery />
        </div>
      </section>

      <section className="py-10 bg-surface/50 border-b border-line/50">
        <div className="max-w-site mx-auto px-6">
          <p className="font-mono text-xs text-muted leading-[1.6]">
            Ügyfeleinktől kérésre referenciát biztosítunk. Az adatvédelem érdekében a bemutatott projektek részletei
            anonimizálva szerepelnek.
          </p>
        </div>
      </section>

      <FinalCta
        eyebrow="Ajánlat"
        title="Szeretne hasonló kamerarendszert?"
        description="Kérjen ajánlatot, és munkatársunk felveszi Önnel a kapcsolatot a pontos műszaki részletek egyeztetéséhez."
        primary={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
        secondary={{ label: 'Telefonos kapcsolat', href: PHONE_HREF }}
        location="referenciak"
      />
    </SiteShell>
  );
}
