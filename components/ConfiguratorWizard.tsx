'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import {
  MATERIALS_DISCLAIMER,
  VAT_LABEL,
  estimateLaborFromWizard,
} from '@/lib/pricing-data';
import {
  trackConfiguratorStart,
  trackConfiguratorStep,
  trackConfiguratorComplete,
  trackConfiguratorLead,
  trackFormError,
} from '@/lib/gtag';

const STEPS = [
  {
    id: 1,
    title: 'Milyen ingatlanról van szó?',
    options: ['Családi ház', 'Nyaraló', 'Üzlet', 'Iroda', 'Raktár vagy csarnok', 'Telephely', 'Egyéb'],
  },
  {
    id: 2,
    title: 'Mekkora területet szeretne megfigyelni?',
    options: ['100 m² alatt', '100–300 m²', '300–1000 m²', '1000–3000 m²', '3000 m² felett', 'Nem tudom pontosan'],
  },
  {
    id: 3,
    title: 'Milyen kamerarendszert szeretne?',
    options: [
      'Új IP kamerarendszer',
      'Új analóg HD rendszer',
      'Meglévő rendszer bővítése',
      'Meglévő rendszer cseréje',
      'Nem tudom, szakmai segítséget kérek',
    ],
  },
  {
    id: 4,
    title: 'Hány kamerára lehet szükség?',
    options: ['1–4 kamera', '5–8 kamera', '9–16 kamera', '17–32 kamera', '32 kamera felett', 'Még nem tudom'],
  },
  {
    id: 5,
    title: 'Milyen területeket kell megfigyelni?',
    multiple: true,
    options: ['Beltér', 'Kültér', 'Bejárat', 'Kapubejáró', 'Parkoló', 'Raktár', 'Udvar', 'Egyéb'],
  },
  {
    id: 6,
    title: 'Szüksége van távoli elérésre?',
    options: ['Igen, mobiltelefonról', 'Igen, számítógépről', 'Mindkettő', 'Nem', 'Nem tudom'],
  },
  {
    id: 7,
    title: 'Van már meglévő kábelezés vagy rendszer?',
    options: ['Teljesen új telepítés', 'Van meglévő kábelezés', 'Van meglévő kamerarendszer', 'Nem tudom'],
  },
] as const;

type Answers = {
  property?: string;
  area?: string;
  system?: string;
  cameras?: string;
  zones: string[];
  remote?: string;
  existing?: string;
};

const fieldClass =
  'w-full rounded-[4px] border border-line px-3.5 py-2.5 text-sm text-ink bg-bg focus:outline-none focus:border-accent transition-colors';
const labelClass = 'block label text-silver mb-2';

function mapTask(system?: string) {
  if (system === 'Meglévő rendszer bővítése') return 'Meglévő rendszer bővítése';
  if (system === 'Meglévő rendszer cseréje') return 'Új kamerarendszer';
  return 'Új kamerarendszer';
}

function optionClass(active: boolean) {
  return `w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors duration-150 ${
    active
      ? 'border-accent bg-[#1A6BE818] text-ink font-medium'
      : 'border-line bg-bg text-muted hover:border-silver/50 hover:text-ink'
  }`;
}

export function ConfiguratorWizard() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>({ zones: [] });
  const [error, setError] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const started = useRef(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      trackConfiguratorStart();
    }
  }, []);

  const total = 8;
  const progress = (step / total) * 100;
  const estimate = estimateLaborFromWizard({
    system: answers.system,
    cameras: answers.cameras,
    existing: answers.existing,
  });

  const contactQuery = new URLSearchParams({
    tipus: estimate.taskSlug,
    szolgaltatas: estimate.label,
    ...(estimate.cameraCountParam ? { kameraszam: estimate.cameraCountParam } : {}),
  }).toString();

  const prefilledContactHref = `/kapcsolat?${contactQuery}`;

  const validate = () => {
    if (step === 1 && !answers.property) return 'Válasszon ingatlantípust.';
    if (step === 2 && !answers.area) return 'Válasszon területméretet.';
    if (step === 3 && !answers.system) return 'Válasszon rendszer típust.';
    if (step === 4 && !answers.cameras) return 'Válasszon kameraszámot.';
    if (step === 5 && answers.zones.length === 0) return 'Jelöljön legalább egy területet.';
    if (step === 6 && !answers.remote) return 'Válasszon a távoli eléréshez.';
    if (step === 7 && !answers.existing) return 'Válasszon a meglévő kábelezéshez.';
    return '';
  };

  const goNext = () => {
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setError('');
    trackConfiguratorStep(step);
    if (step === 7) {
      trackConfiguratorComplete();
    }
    setStep((s) => Math.min(total, s + 1));
  };

  const goBack = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '').trim();
    const phone = String(form.get('phone') || '').trim();
    const email = String(form.get('email') || '').trim();
    const location = String(form.get('location') || '').trim();
    const note = String(form.get('message') || '').trim();
    const consent = form.get('consent');

    if (!name || !phone || !location || !consent) {
      setError('A név, telefonszám, település és az adatkezelési hozzájárulás kötelező.');
      return;
    }

    submittingRef.current = true;
    setSubmitState('submitting');
    setSubmitError('');
    setError('');

    const task = mapTask(answers.system);
    const message = [
      'Forrás: kamerarendszer igényfelmérés (/kalkulator)',
      `Ingatlan: ${answers.property}`,
      `Terület: ${answers.area}`,
      `Rendszer: ${answers.system}`,
      `Kamerák: ${answers.cameras}`,
      `Megfigyelt területek: ${answers.zones.join(', ')}`,
      `Távoli elérés: ${answers.remote}`,
      `Meglévő kábelezés/rendszer: ${answers.existing}`,
      `Tájékoztató munkadíj-becslés: ${estimate.label} (${estimate.priceText})`,
      note ? `Megjegyzés: ${note}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task,
          property: answers.property,
          location,
          camera_count: answers.cameras,
          name,
          phone,
          email,
          message,
          consent: true,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Hiba történt a küldés során.');
      }
      trackConfiguratorLead(task);
      setSubmitState('success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Ismeretlen hiba.';
      trackFormError(msg);
      setSubmitState('error');
      setSubmitError(msg);
    } finally {
      submittingRef.current = false;
    }
  };

  if (submitState === 'success') {
    return (
      <div className="bg-surface border border-line rounded-lg p-6 sm:p-8">
        <div className="w-12 h-12 rounded bg-[#1A6BE812] border border-[#1A6BE840] text-accent flex items-center justify-center mb-5">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-ink mb-3">Az igényfelmérés elkészült.</h2>
        <p className="text-muted leading-[1.7] mb-6">
          A megadott adatok alapján előkészítjük a kamerarendszer műszaki egyeztetését és a tételes ajánlatot, amely
          külön tartalmazza a munkadíjat és a szükséges eszközöket.
        </p>

        <div className="card-elevated p-5 mb-6">
          <p className="label text-accent mb-2">Tájékoztató munkadíj-becslés ({VAT_LABEL})</p>
          <p className="font-display text-xl font-bold text-ink mb-1">{estimate.priceText}</p>
          <p className="text-xs text-muted leading-relaxed">{estimate.note}</p>
        </div>

        <ul className="space-y-2 text-sm text-muted mb-8">
          <li>Ingatlan: {answers.property}</li>
          <li>Terület: {answers.area}</li>
          <li>Rendszer: {answers.system}</li>
          <li>Kamerák: {answers.cameras}</li>
          <li>Területek: {answers.zones.join(', ')}</li>
          <li>Távoli elérés: {answers.remote}</li>
          <li>Meglévő állapot: {answers.existing}</li>
        </ul>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton href={prefilledContactHref} location="kalkulator_success" label="Ajánlatkérés előtöltve">
            Ajánlatkérés előtöltött adatokkal
            <ArrowRight size={16} aria-hidden="true" />
          </PrimaryButton>
          <SecondaryButton href="/arak" location="kalkulator_success" label="Teljes árlista">
            Teljes árlista
          </SecondaryButton>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-line rounded-lg p-6 sm:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="label text-accent">
            {step}. lépés / {total}
          </span>
          <span className="text-xs text-muted">{Math.round(progress)}%</span>
        </div>
        <div className="h-1 bg-panel rounded overflow-hidden" aria-hidden="true">
          <div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {step <= 7 && (
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-6">{STEPS[step - 1].title}</h2>
          <div className={step === 5 ? 'grid sm:grid-cols-2 gap-3' : 'grid gap-3'}>
            {STEPS[step - 1].options.map((option) => {
              const active = step === 5 ? answers.zones.includes(option) : Object.values(answers).includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  className={optionClass(active)}
                  onClick={() => {
                    setError('');
                    if (step === 1) setAnswers((a) => ({ ...a, property: option }));
                    if (step === 2) setAnswers((a) => ({ ...a, area: option }));
                    if (step === 3) setAnswers((a) => ({ ...a, system: option }));
                    if (step === 4) setAnswers((a) => ({ ...a, cameras: option }));
                    if (step === 5) {
                      setAnswers((a) => ({
                        ...a,
                        zones: a.zones.includes(option)
                          ? a.zones.filter((z) => z !== option)
                          : [...a.zones, option],
                      }));
                    }
                    if (step === 6) setAnswers((a) => ({ ...a, remote: option }));
                    if (step === 7) setAnswers((a) => ({ ...a, existing: option }));
                  }}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 8 && (
        <div className="space-y-6">
          <div className="card-elevated p-5 sm:p-6 border-accent/30">
            <div className="flex items-center gap-2 text-accent mb-2">
              <Calculator size={16} aria-hidden="true" />
              <span className="label">Tájékoztató munkadíj-becslés · {VAT_LABEL}</span>
            </div>
            <p className="text-sm text-silver font-medium mb-1">{estimate.label}</p>
            <p className="font-display text-2xl font-bold text-ink mb-2">{estimate.priceText}</p>
            <p className="text-xs text-muted leading-relaxed mb-3">{estimate.note}</p>
            <p className="text-xs text-silver/90 border-t border-line pt-3">
              {MATERIALS_DISCLAIMER} Ez az eredmény kizárólag tájékoztató munkadíj-becslés, nem minősül végleges
              árajánlatnak.
            </p>
            <div className="mt-4">
              <Link
                href={prefilledContactHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Tovább az ajánlatkérő űrlapra előtöltött kameraszámmal és munkatípussal
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-2">
              Vagy küldje el az igényfelmérést közvetlenül innen:
            </h2>
            <div>
              <label htmlFor="cfg-name" className={labelClass}>
                Név *
              </label>
              <input id="cfg-name" name="name" required className={fieldClass} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="cfg-phone" className={labelClass}>
                Telefonszám *
              </label>
              <input id="cfg-phone" name="phone" type="tel" required className={fieldClass} autoComplete="tel" />
            </div>
            <div>
              <label htmlFor="cfg-email" className={labelClass}>
                E-mail
              </label>
              <input id="cfg-email" name="email" type="email" className={fieldClass} autoComplete="email" />
            </div>
            <div>
              <label htmlFor="cfg-location" className={labelClass}>
                Település *
              </label>
              <input id="cfg-location" name="location" required className={fieldClass} placeholder="Székesfehérvár" />
            </div>
            <div>
              <label htmlFor="cfg-message" className={labelClass}>
                További megjegyzés
              </label>
              <textarea id="cfg-message" name="message" rows={3} className={`${fieldClass} resize-none`} />
            </div>
            <div className="flex items-start gap-2.5">
              <input id="cfg-consent" name="consent" type="checkbox" required className="mt-1 w-4 h-4" />
              <label htmlFor="cfg-consent" className="text-xs text-muted leading-relaxed">
                Hozzájárulok adataim kezeléséhez a kapcsolatfelvétel céljából (SIROTECH Kft.).{' '}
                <a href="/adatkezeles" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                  Adatkezelési tájékoztató
                </a>{' '}
                *
              </label>
            </div>
            {submitState === 'error' && (
              <p className="text-sm text-ink" role="alert">
                {submitError}
              </p>
            )}
            <PrimaryButton type="submit" disabled={submitState === 'submitting'} className="w-full">
              {submitState === 'submitting' ? 'Küldés folyamatban...' : 'Igényfelmérés és ajánlatkérés elküldése'}
            </PrimaryButton>
          </form>
        </div>
      )}

      {error ? (
        <p className="mt-4 text-sm text-ink" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3">
        <SecondaryButton onClick={goBack} className={step === 1 ? 'invisible' : ''}>
          <ArrowLeft size={16} aria-hidden="true" />
          Vissza
        </SecondaryButton>
        {step < 8 ? (
          <PrimaryButton onClick={goNext}>
            Tovább
            <ArrowRight size={16} aria-hidden="true" />
          </PrimaryButton>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
