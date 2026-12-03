import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Adatkezelési tájékoztató | Kamera Fehérvár',
  description:
    'Adatkezelési tájékoztató — Kamera Fehérvár (SIROTECH Kft.). Kapcsolatfelvételi űrlap, sütik, analitika és kamerarendszer-üzemeltetési felelősség.',
  alternates: { canonical: '/adatkezeles' },
};

export default function AdatkezelesPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-12 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Adatkezelési tájékoztató', url: '/adatkezeles' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Jogi tájékoztató"
            title="Adatkezelési tájékoztató"
            description="A Kamera Fehérvár (SIROTECH Informatikai és Biztonságtechnikai Kft.) adatkezelési szabályai."
            as="h1"
          />
        </div>
      </section>

      <section className="py-16 bg-bg">
        <div className="max-w-3xl mx-auto px-6 space-y-8 text-sm text-muted leading-[1.75]">
          <div className="rounded border border-accent/35 bg-surface px-4 py-3 text-xs text-silver">
            Megjegyzés: Jelen jogi tájékoztató szövegtervezet, amely véglegesítés előtt jogi szakértői ellenőrzésre
            javasolt.
          </div>

          <div className="surface-card">
            <h2 className="font-display font-semibold text-lg text-ink mb-3">1. Adatkezelő adatai</h2>
            <p>
              <strong className="text-ink">Cégnév:</strong> SIROTECH Informatikai és Biztonságtechnikai Kft.
              <br />
              <strong className="text-ink">Márkanév:</strong> Kamera Fehérvár
              <br />
              <strong className="text-ink">Székhely:</strong> 8000 Székesfehérvár, Lövölde utca 24. 4/15.
              <br />
              <strong className="text-ink">Adószám:</strong> 33056151-2-07
              <br />
              <strong className="text-ink">Cégjegyzékszám:</strong> Cg. 07-09-037603
              <br />
              <strong className="text-ink">E-mail:</strong> fehervar@sirotech.hu
              <br />
              <strong className="text-ink">Telefon:</strong> +36 70 273 5532
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">
              2. Kapcsolatfelvételi űrlap és ajánlatkérés
            </h2>
            <p>
              A weboldal kapcsolatfelvételi és igényfelmérő űrlapján megadott adatokat (név, telefonszám, e-mail cím,
              település, ingatlan típusa, rövid leírás, valamint opcionálisan a meglévő rendszer gyártója és a kamerák
              száma) kizárólag az ajánlatkérés megválaszolása, műszaki egyeztetés és kapcsolatfelvétel céljából
              kezeljük az érintett hozzájárulása (GDPR 6. cikk (1) a)) vagy szerződés előkészítése (GDPR 6. cikk (1)
              b)) alapján. Az űrlap elküldése önmagában nem minősül megrendelésnek.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">3. Analitika és sütik (cookie-k)</h2>
            <p>
              Weboldalunk Google Analytics mérést használ a látogatottsági statisztikák elemzéséhez, kizárólag az Ön
              előzetes hozzájárulását követően (Google Consent Mode alapértelmezett elutasítással). A sütibeállítások
              elfogadása nélkül analitikai süti nem kerül elhelyezésre. A mérőkódok személyes azonosításra alkalmas
              űrlapadatokat (név, telefonszám, e-mail cím) nem továbbítanak.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">4. Adatfeldolgozók és szolgáltatók</h2>
            <p>
              A weboldal üzemeltetéséhez és az ajánlatkérések kézbesítéséhez tárhely- és levelezési szolgáltatót (SMTP
              e-mail továbbítás), valamint hozzájárulás esetén analitikai szolgáltatót (Google Ireland Ltd.) veszünk
              igénybe. A személyes adatokat harmadik fél részére marketingcélból nem adjuk át.
            </p>
          </div>

          <div className="card-elevated p-6 border-accent/30">
            <h2 className="font-display font-semibold text-lg text-ink mb-2">
              5. Kamerarendszer-telepítés és a felvételek adatkezelése
            </h2>
            <p className="mb-3">
              <strong className="text-ink">
                A kamerarendszer telepítője (SIROTECH Kft.) a telepítéssel nem válik automatikusan a megrendelő
                kamerafelvételeinek adatkezelőjévé vagy adatfeldolgozójává.
              </strong>
            </p>
            <p>
              A kamerás megfigyelés célját, jogalapját, az érintettek előzetes tájékoztatását (figyelmeztető táblák és
              adatkezelési tájékoztató), a felvételek megőrzési idejét és a hozzáférési jogosultságokat az üzemeltető
              ügyfélnek kell meghatároznia. A kamerarendszer szakszerű telepítése önmagában nem jelent automatikus
              GDPR-megfelelőséget; üzleti, társasházi vagy munkahelyi környezetben adatvédelmi vagy jogi szakértő
              bevonása indokolt.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-ink mb-2">6. Az érintettek jogai</h2>
            <p>
              Ön jogosult tájékoztatást kérni személyes adatai kezeléséről, valamint kérheti azok helyesbítését,
              törlését vagy kezelésének korlátozását a{' '}
              <a href="mailto:fehervar@sirotech.hu" className="text-accent hover:underline">
                fehervar@sirotech.hu
              </a>{' '}
              e-mail címen. Jogorvoslattal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH) fordulhat.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
