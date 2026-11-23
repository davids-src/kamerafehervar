import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Kamerarendszer javítás Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer javítás Székesfehérváron: nincs kép, hibás kamera, rögzítési vagy elérési probléma — először azonosítjuk a rendszert.',
  alternates: { canonical: '/kamerarendszer-javitas' },
};

export default function JavitasPage() {
  return (
    <ServicePageLayout
      crumbs={[{ name: 'Kamerarendszer javítás', url: '/kamerarendszer-javitas' }]}
      eyebrow="Szerviz"
      title="Kamerarendszer javítás és bővítés"
      description="Nincs kép, hibás egy kamera, nem működik a rögzítés, távoli elérés vagy bővíteni szeretné a rendszert."
      location="javitas"
      primaryCta={{ label: 'Kamerát javíttatnék', href: '/kapcsolat?tipus=javitas' }}
      secondaryCta={{ label: 'Bővítést kérek', href: '/kapcsolat?tipus=bovites' }}
      blocks={[
        {
          title: 'Nincs kép vagy hibás kamera',
          text: 'Nincs kép, hibás kamera, rögzítési vagy elérési probléma esetén először azonosítjuk a rendszert és a hiba körét.',
        },
        {
          title: 'Rögzítési és távoli elérés',
          text: 'Ha a rögzítés vagy a távoli elérés nem működik, a rendszer típusát, a hálózati feltételeket és a beállításokat ellenőrizzük.',
        },
        {
          title: 'Bővítés',
          text: 'Új kamera vagy rögzítési kapacitás hozzáadása előtt ellenőrizzük a meglévő rendszer kompatibilitását.',
        },
        {
          title: 'Kompatibilitás',
          text: 'Hikvision · Dahua · VideoSec. Meglévő rendszer javításánál először azonosítjuk a pontos típust és a kompatibilitást.',
        },
        {
          title: 'Karbantartás',
          text: 'A rendszer állapotának, képének, rögzítésének és szükséges beállításainak egyeztetett ellenőrzése.',
        },
      ]}
    />
  );
}
