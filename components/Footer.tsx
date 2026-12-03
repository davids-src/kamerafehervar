'use client';

import Link from 'next/link';
import { Logo } from './Logo';
import { trackPhoneClick } from '@/lib/gtag';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '@/lib/routes';

const serviceLinks = [
  { name: 'Kamerarendszer telepítés', href: '/kamerarendszer-telepites' },
  { name: 'Kamerarendszer javítás', href: '/kamerarendszer-javitas' },
  { name: 'Kamerarendszer tervezés', href: '/kamerarendszer-tervezes' },
  { name: 'Családi ház és nyaraló', href: '/csaladi-haz-nyaralo' },
  { name: 'Üzlet és telephely', href: '/uzlet-telephely' },
];

const infoLinks = [
  { name: 'Árak és munkadíjak', href: '/arak' },
  { name: 'Kalkulátor / igényfelmérés', href: '/kalkulator' },
  { name: 'Referenciák', href: '/referenciak' },
  { name: 'Kapcsolat', href: '/kapcsolat' },
  { name: 'Impresszum', href: '/impresszum' },
  { name: 'Adatkezelési tájékoztató', href: '/adatkezeles' },
  { name: 'ÁSZF', href: '/aszf' },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-line pb-24 md:pb-0">
      <div className="max-w-site mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted leading-[1.7]">
              Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron és Fejér vármegyében.
            </p>
            <p className="text-sm text-silver font-medium">SIROTECH Kft.</p>
            <div className="space-y-1 text-sm text-muted">
              <p>
                <a
                  href={PHONE_HREF}
                  onClick={() => trackPhoneClick('footer')}
                  className="hover:text-ink font-medium transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a href={`mailto:${EMAIL}`} className="hover:text-ink transition-colors">
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-ink mb-4">Szolgáltatások</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted hover:text-ink transition-colors duration-150">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-ink mb-4">Információk</h3>
            <ul className="space-y-2.5">
              {infoLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted hover:text-ink transition-colors duration-150">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-line flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <p className="text-xs text-muted leading-relaxed">
            © Kamera Fehérvár · SIROTECH Kft.
            <br />
            Székhely: 8000 Székesfehérvár, Lövölde utca 24. 4/15. | Adószám: 33056151-2-07 | Cégjegyzékszám: Cg.
            07-09-037603
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-muted">
            <Link href="/impresszum" className="hover:text-ink transition-colors">
              Impresszum
            </Link>
            <Link href="/adatkezeles" className="hover:text-ink transition-colors">
              Adatkezelési tájékoztató
            </Link>
            <Link href="/aszf" className="hover:text-ink transition-colors">
              Általános Szerződési Feltételek
            </Link>
          </div>
        </div>
        <p className="mt-4 text-[11px] text-muted/80 max-w-2xl leading-relaxed">
          A kivitelező nem adhat automatikus adatvédelmi megfelelőségi garanciát. A kamera jelenléte visszatartó
          hatású lehet, de bűncselekmény megelőzésére nem adható garancia.
        </p>
      </div>
    </footer>
  );
}
