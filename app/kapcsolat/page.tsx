import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Phone, Mail } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { ContactForm } from '@/components/ContactForm';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SectionHeading } from '@/components/SectionHeading';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Kapcsolat / ajánlatkérés | Kamera Fehérvár',
  description: 'Ajánlatkérés kamerarendszer tervezésre, telepítésre, bővítésre vagy javításra Székesfehérváron.',
  alternates: { canonical: '/kapcsolat' },
};

export default function KapcsolatPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-bg pt-10 pb-16 border-b border-line/50">
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-6">
          <Breadcrumb items={[{ name: 'Kapcsolat', url: '/kapcsolat' }]} className="mb-8" />
          <SectionHeading
            eyebrow="Ajánlatkérés"
            title="Új kamerarendszer vagy javítás?"
            description="Adja meg a helyszínt, az ingatlan típusát és röviden, mire van szüksége."
            as="h1"
          />
        </div>
      </section>

      <section className="py-20 bg-bg">
        <div className="max-w-site mx-auto px-6 grid lg:grid-cols-5 gap-10 lg:gap-14">
          <div className="lg:col-span-2 space-y-6">
            <div className="surface-card">
              <p className="label text-accent mb-4">Elérhetőség</p>
              <p className="flex items-center gap-2 text-sm text-ink mb-3">
                <Phone size={16} className="text-accent" aria-hidden="true" />
                <a href={PHONE_HREF} className="hover:text-accent transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2 text-sm text-ink">
                <Mail size={16} className="text-accent" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className="hover:text-accent transition-colors">
                  {EMAIL}
                </a>
              </p>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Az űrlap elküldése kapcsolatfelvételi / ajánlatkérési megkeresés, önmagában nem minősül megrendelésnek.
            </p>
          </div>
          <div className="lg:col-span-3">
            <Suspense fallback={<div className="bg-surface rounded-lg border border-line p-8 text-muted text-sm">Űrlap betöltése…</div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
