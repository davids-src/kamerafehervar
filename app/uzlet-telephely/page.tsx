import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Kamerarendszer üzlethez és telephelyhez | Kamera Fehérvár',
  description:
    'Kamerás megfigyelés üzletbe és telephelyre Székesfehérváron — jogszerű használat feltételeinek figyelembevételével.',
  alternates: { canonical: '/uzlet-telephely' },
};

export default function UzletTelephelyPage() {
  return (
    <ServicePageLayout
      crumbs={[{ name: 'Üzlet / telephely', url: '/uzlet-telephely' }]}
      eyebrow="Üzleti környezet"
      title="Kamerarendszer üzlethez és telephelyhez"
      description="Üzlethez vagy telephelyhez. Új rendszert építünk, meglévőt bővítünk, és hibával is kereshet."
      location="uzlet_telephely"
      primaryCta={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
      blocks={[
        {
          title: 'Üzlet',
          text: 'Bejárat, vásárlótér vagy üzemi terület kamerás megfigyelése a jogszerű használat feltételeinek figyelembevételével.',
        },
        {
          title: 'Telephely',
          text: 'Kültéri és beltéri területek kamerás lefedése az adott helyszínhez igazítva.',
        },
        {
          title: 'Ipari helyszínek',
          text: 'A telephelyi megfigyelés a bejáratok, kereskedelmi és üzemi területek helyszíni adottságaihoz igazodik.',
        },
        {
          title: 'Visszakereshető események',
          text: 'A rögzített felvétel a megfelelő jogosultsággal és a rendszer beállításai szerint visszakereshető.',
        },
        {
          title: 'A kamera használatának jogszerűsége is számít',
          text: 'A megfigyelt terület, a tájékoztatás, a felvételek kezelése és a hozzáférés adatvédelmi kérdés lehet. A rendszer telepítése önmagában nem jelent jogi megfelelőségi garanciát; összetett esetben adatvédelmi vagy jogi szakértő bevonása indokolt.',
        },
      ]}
    />
  );
}
