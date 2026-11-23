import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Kamerarendszer telepítés Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer kivitelezés: kábelezés, kamera és rögzítő telepítése, hálózati beállítás, próba és átadás Székesfehérváron.',
  alternates: { canonical: '/kamerarendszer-telepites' },
};

export default function TelepitesPage() {
  return (
    <ServicePageLayout
      crumbs={[{ name: 'Kamerarendszer telepítés', url: '/kamerarendszer-telepites' }]}
      eyebrow="Kivitelezés"
      title="Kamerarendszer telepítés"
      description="Kábelezés, kamera és rögzítő telepítése, hálózati beállítás, próba és átadás."
      location="telepites"
      primaryCta={{ label: 'Ajánlatot kérek', href: '/kapcsolat?tipus=uj' }}
      blocks={[
        {
          title: 'Helyszíni adottságok',
          text: 'A kamerák helyét, látómezőjét, rögzítési igényét és a hálózati feltételeket a helyszín alapján tervezzük meg.',
        },
        {
          title: 'Kameraelhelyezés és kábelezés',
          text: 'A telepítés a megfigyelni kívánt területekhez igazodik: kábelezés, kamera- és rögzítő-telepítés a helyszín szerint.',
        },
        {
          title: 'Rögzítő és hálózati beállítás',
          text: 'A kamera és NVR/DVR telepítése után a hálózati beállítást, a próbát és az átadást is elvégezzük.',
        },
        {
          title: 'Ésszerű méretezés',
          text: 'Nem előre csomagolt kameradarabszámból indulunk ki. Az ajánlat alapja a megfigyelni kívánt terület, a képigény, a rögzítés, a kábelezés és a helyszín. Az ajánlatban az eszközök és a kivitelezés legyen egyértelműen követhető.',
        },
        {
          title: 'Márkák',
          text: 'Hikvision · Dahua · VideoSec. Meglévő rendszer javításánál először azonosítjuk a pontos típust és a kompatibilitást.',
        },
      ]}
    />
  );
}
