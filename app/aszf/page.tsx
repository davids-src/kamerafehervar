import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Általános Szerződési Feltételek | Kamera Fehérvár',
  description: 'Általános Szerződési Feltételek — Kamera Fehérvár (SIROTECH Kft.)',
  alternates: { canonical: '/aszf' },
};

export default function AszfPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-12 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Általános Szerződési Feltételek', url: '/aszf' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Jogi feltételek"
            title="Általános Szerződési Feltételek (ÁSZF)"
            description="A Kamera Fehérvár (SIROTECH Kft.) kamerarendszer-telepítési, bővítési és javítási szolgáltatásainak általános feltételei."
            as="h1"
          />
        </div>
      </section>

      <section className="py-16 bg-bg">
        <div className="max-w-3xl mx-auto px-6 space-y-8 text-sm text-muted leading-[1.75]">
          <div className="rounded border border-accent/35 bg-surface px-4 py-3 text-xs text-silver">
            Megjegyzés: Jelen jogi dokumentum szövegtervezet, amely véglegesítés előtt jogi szakértői ellenőrzésre
            javasolt.
          </div>

          <div className="surface-card">
            <h2 className="font-display font-semibold text-lg text-ink mb-3">1. Szolgáltató megnevezése</h2>
            <p>
              A Kamera Fehérvár szolgáltatást a <strong className="text-ink">SIROTECH Kft.</strong> (SIROTECH
              Informatikai és Biztonságtechnikai Kft.) nyújtja.
              <br />
              Székhely: 8000 Székesfehérvár, Lövölde utca 24. 4/15.
              <br />
              Adószám: 33056151-2-07 | Cégjegyzékszám: Cg. 07-09-037603
              <br />
              E-mail: fehervar@sirotech.hu | Telefonszám: +36 70 273 5532
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">2. A szolgáltatás tárgya</h2>
            <p>
              A szolgáltatás tárgya kizárólag kamerarendszer tervezés, telepítés, kivitelezés, javítás, bővítés és
              karbantartás. A weboldalon leadott űrlap kapcsolatfelvételi / ajánlatkérési megkeresés, önmagában nem
              minősül megrendelésnek vagy szerződéskötésnek.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">
              3. Árazás, munkadíjak és anyagköltség
            </h2>
            <p>
              A weboldalon közzétett árak bruttó (27% ÁFÁ-t tartalmazó) fix munkadíjak, illetve induló díjak. A kamerák,
              NVR rögzítők, merevlemezek (HDD), PoE switchek, kábelek, dobozok, csatornák, tápegységek és minden egyéb
              szerelési anyag külön tételt képeznek az ajánlatban. Többletmunka (pl. falvésés, földmunka, emelőkosaras
              munka) csak előzetesen elfogadott fix ajánlat alapján végezhető.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">4. Adatvédelem és felelősség</h2>
            <p>
              A rendszer telepítése önmagában nem jelent automatikus adatvédelmi (GDPR) megfelelőségi garanciát. A
              telepítő nem válik a megrendelő kamerafelvételeinek adatkezelőjévé; a megfigyelés célját, jogalapját,
              tájékoztatását és megőrzési idejét az üzemeltető ügyfél határozza meg. A kamera jelenléte visszatartó
              hatású lehet, de bűncselekmény megelőzésére vagy megakadályozására nem adható garancia.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">5. Garancia és számlázás</h2>
            <p>
              A telepített eszközökre és elvégzett munkákra a hatályos jogszabályok szerinti jótállást és szavatosságot
              biztosítjuk. Minden munkáról hivatalos áfás számlát állítunk ki.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
