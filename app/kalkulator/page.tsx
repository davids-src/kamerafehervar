import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';
import { ConfiguratorWizard } from '@/components/ConfiguratorWizard';

export const metadata: Metadata = {
  title: 'Kamerarendszer igényfelmérés | Kamera Fehérvár',
  description:
    'Kamerarendszer igényfelmérés: ingatlan, terület, kameraszám és távoli elérés megadása ajánlatkéréshez Székesfehérváron.',
  alternates: { canonical: '/kalkulator' },
};

export default function KalkulatorPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-12 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Igényfelmérés', url: '/kalkulator' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Kalkulátor"
            title="Kamerarendszer igényfelmérés"
            description="Írja le a helyszínt és a műszaki igényt. Pontos ár a helyszín és a kivitelezési feltételek ismerete nélkül nem adható."
            as="h1"
          />
        </div>
      </section>
      <section className="py-16 bg-bg">
        <div className="max-w-3xl mx-auto px-6">
          <ConfiguratorWizard />
        </div>
      </section>
    </SiteShell>
  );
}
