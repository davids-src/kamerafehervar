import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Kamera családi házra és nyaralóra | Kamera Fehérvár',
  description:
    'Kamerarendszer családi házhoz és nyaralóhoz Székesfehérváron: bejárat, kapu, udvar; távoli ellenőrzés a hálózati feltételek szerint.',
  alternates: { canonical: '/csaladi-haz-nyaralo' },
};

export default function CsaladiHazPage() {
  return (
    <ServicePageLayout
      crumbs={[{ name: 'Családi ház / nyaraló', url: '/csaladi-haz-nyaralo' }]}
      eyebrow="Lakóingatlan"
      title="Kamerarendszer családi házhoz és nyaralóhoz"
      description="Családi házhoz, nyaralóhoz. Új rendszert építünk, meglévőt bővítünk, és hibával is kereshet."
      location="csaladi_haz"
      primaryCta={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
      blocks={[
        {
          title: 'Családi ház',
          text: 'Bejárat, kapu, udvar vagy más indokolt terület megfigyelése a helyszín adottságai szerint.',
        },
        {
          title: 'Nyaraló',
          text: 'Távol lévő ingatlan ellenőrzése, amennyiben a hálózati és rendszerfeltételek adottak.',
        },
        {
          title: 'Bejárat, kapu és kert',
          text: 'A kültéri megfigyelés a bejáratok, kapuk és udvarok helyszíni adottságaihoz igazodik.',
        },
        {
          title: 'Távoli rálátás',
          text: 'A rendszer és az internetkapcsolat képességeitől függően telefonról vagy számítógépről is ellenőrizhető a kamerakép.',
        },
        {
          title: 'Látható védelmi eszköz',
          text: 'A kamera jelenléte visszatartó hatású lehet, de bűncselekmény megelőzésére vagy megakadályozására nem adható garancia.',
        },
      ]}
    />
  );
}
