import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Impresszum | Kamera Fehérvár',
  description: 'Impresszum és szolgáltatói adatok — Kamera Fehérvár (SIROTECH Kft.)',
  alternates: { canonical: '/impresszum' },
};

export default function ImpresszumPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-12 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Impresszum', url: '/impresszum' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Szolgáltatói adatok"
            title="Impresszum"
            description="A kamerafehervar.hu weboldal üzemeltetőjének hivatalos adatai."
            as="h1"
          />
        </div>
      </section>

      <section className="py-16 bg-bg">
        <div className="max-w-3xl mx-auto px-6 space-y-6 text-sm text-muted leading-[1.75]">
          <div className="rounded border border-accent/35 bg-surface px-4 py-3 text-xs text-silver">
            Megjegyzés: Jelen jogi tájékoztató szövegtervezet, amely véglegesítés előtt jogi szakértői ellenőrzésre
            javasolt.
          </div>

          <div className="surface-card space-y-3">
            <h2 className="font-display font-semibold text-lg text-ink">Szolgáltató adatai</h2>
            <p>
              <strong className="text-ink">Cégnév:</strong> SIROTECH Informatikai és Biztonságtechnikai Kft.
              <br />
              <strong className="text-ink">Rövidített név:</strong> SIROTECH Kft.
              <br />
              <strong className="text-ink">Márkanév:</strong> Kamera Fehérvár
              <br />
              <strong className="text-ink">Székhely:</strong> 8000 Székesfehérvár, Lövölde utca 24. 4/15.
              <br />
              <strong className="text-ink">Adószám:</strong> 33056151-2-07
              <br />
              <strong className="text-ink">Cégjegyzékszám:</strong> Cg. 07-09-037603
              <br />
              <strong className="text-ink">Nyilvántartó cégbíróság:</strong> Székesfehérvári Törvényszék Cégbírósága
              <br />
              <strong className="text-ink">E-mail:</strong>{' '}
              <a href="mailto:fehervar@sirotech.hu" className="text-accent hover:underline">
                fehervar@sirotech.hu
              </a>
              <br />
              <strong className="text-ink">Telefonszám:</strong>{' '}
              <a href="tel:+36702735532" className="text-accent hover:underline">
                +36 70 273 5532
              </a>
              <br />
              <strong className="text-ink">Szolgáltatási terület:</strong> Székesfehérvár és Fejér vármegye
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
