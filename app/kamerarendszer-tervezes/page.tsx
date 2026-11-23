import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';
import { SystemDiagram } from '@/components/SystemDiagram';

export const metadata: Metadata = {
  title: 'Kamerarendszer tervezés Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer tervezés: kamerák helye, látómező, rögzítési igény és hálózati feltételek a helyszín alapján.',
  alternates: { canonical: '/kamerarendszer-tervezes' },
};

export default function TervezesPage() {
  return (
    <ServicePageLayout
      crumbs={[{ name: 'Kamerarendszer tervezés', url: '/kamerarendszer-tervezes' }]}
      eyebrow="Tervezés"
      title="Kamerarendszer tervezés"
      description="A kamerák helyét, látómezőjét, rögzítési igényét és a hálózati feltételeket a helyszín alapján tervezzük meg."
      location="tervezes"
      primaryCta={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
      extra={
        <div className="mt-10 rounded-lg border border-line bg-surface p-6 sm:p-10">
          <h2 className="font-display text-xl font-semibold text-ink mb-6">Egy tipikus kamerarendszer felépítése.</h2>
          <SystemDiagram />
        </div>
      }
      blocks={[
        {
          title: 'Kameraelhelyezés és látómező',
          text: 'A kamerák helyét és látómezőjét a megfigyelni kívánt területekhez és a helyszín adottságaihoz igazítjuk.',
        },
        {
          title: 'Rögzítési igény',
          text: 'A rögzítés a rendszer beállításai és a helyszín igényei szerint kerül megtervezésre. A tárolási idő a rögzítő kapacitásától is függ.',
        },
        {
          title: 'Hálózati feltételek',
          text: 'A hálózati feltételeket a helyszín alapján tervezzük meg, beleértve a helyi rögzítést és az opcionális távoli elérést.',
        },
        {
          title: 'Ésszerűen méretezett rendszer',
          text: 'Nem előre csomagolt kameradarabszámból indulunk ki. Az ajánlat alapja a megfigyelni kívánt terület, a képigény, a rögzítés, a kábelezés és a helyszín.',
        },
        {
          title: 'A kamera használatának jogszerűsége is számít',
          text: 'A megfigyelt terület, a tájékoztatás, a felvételek kezelése és a hozzáférés adatvédelmi kérdés lehet. A rendszer telepítése önmagában nem jelent jogi megfelelőségi garanciát; összetett esetben adatvédelmi vagy jogi szakértő bevonása indokolt.',
        },
      ]}
    />
  );
}
