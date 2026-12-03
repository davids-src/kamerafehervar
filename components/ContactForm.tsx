'use client';

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { trackFormStart, trackGenerateLead, trackFormError } from '@/lib/gtag';
import { PrimaryButton } from './PrimaryButton';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export const TASK_OPTIONS = [
  'Új kamerarendszer',
  'Meglévő rendszer bővítése',
  'Kamerarendszer javítása',
  'Karbantartás',
] as const;

export type TaskOption = (typeof TASK_OPTIONS)[number];

const PROPERTY_OPTIONS = [
  'Családi ház',
  'Nyaraló',
  'Lakás',
  'Üzlet / iroda',
  'Telephely / műhely / raktár',
  'Egyéb',
];

const BRAND_OPTIONS = ['Hikvision', 'Dahua', 'VideoSec', 'Más', 'Nem tudom'];

const EXISTING_TASKS: TaskOption[] = [
  'Meglévő rendszer bővítése',
  'Kamerarendszer javítása',
  'Karbantartás',
];

function taskFromTipus(tipus: string | null): TaskOption {
  switch (tipus) {
    case 'javitas':
      return 'Kamerarendszer javítása';
    case 'bovites':
      return 'Meglévő rendszer bővítése';
    case 'karbantartas':
      return 'Karbantartás';
    case 'uj':
    default:
      return 'Új kamerarendszer';
  }
}

const fieldClass =
  'w-full rounded-[4px] border border-line px-3.5 py-2.5 text-sm text-ink bg-bg focus:outline-none focus:border-accent transition-colors';
const labelClass = 'block label text-silver mb-2';

export function ContactForm({ defaultTask, className = '' }: { defaultTask?: TaskOption; className?: string }) {
  const searchParams = useSearchParams();
  const initialTask = defaultTask ?? taskFromTipus(searchParams.get('tipus'));
  const prefilledService = searchParams.get('szolgaltatas') || '';
  const prefilledCameraCount = searchParams.get('kameraszam') || '';

  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [task, setTask] = useState<TaskOption>(initialTask);
  const [cameraCount, setCameraCount] = useState(prefilledCameraCount);
  const [messageText, setMessageText] = useState(
    prefilledService ? `Kiválasztott szolgáltatás: ${prefilledService}\n` : ''
  );
  const [hasStarted, setHasStarted] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!defaultTask) {
      setTask(taskFromTipus(searchParams.get('tipus')));
    }
    const cam = searchParams.get('kameraszam');
    if (cam) {
      setCameraCount(cam);
    }
    const srv = searchParams.get('szolgaltatas');
    if (srv) {
      setMessageText((prev) => (prev ? prev : `Kiválasztott szolgáltatás: ${srv}\n`));
    }
  }, [searchParams, defaultTask]);

  const showExistingFields = EXISTING_TASKS.includes(task);

  const handleStart = () => {
    if (!hasStarted) {
      setHasStarted(true);
      trackFormStart(task);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setState('submitting');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const locationVal = (formData.get('location') as string) || '';
    const propertyVal = (formData.get('property') as string) || '';

    const data = {
      task,
      property: propertyVal,
      location: locationVal,
      brand: showExistingFields ? formData.get('brand') : undefined,
      camera_count: cameraCount || formData.get('camera_count') || undefined,
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      message: messageText || formData.get('message'),
      consent: formData.get('consent'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Hiba történt a küldés során.');
      }

      trackGenerateLead({
        task,
        property: propertyVal,
        location_region: locationVal,
      });

      setState('success');
      setMessageText('');
      setCameraCount('');
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Ismeretlen hiba.';
      trackFormError(msg);
      setState('error');
      setErrorMsg(msg);
    } finally {
      submittingRef.current = false;
    }
  };

  if (state === 'success') {
    return (
      <div className={`bg-surface rounded-lg p-8 border border-line text-left ${className}`}>
        <div className="w-12 h-12 rounded bg-[#1A6BE812] border border-[#1A6BE840] text-accent flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display font-semibold text-xl text-ink mb-2">Megkaptuk a megkeresését</h3>
        <p className="text-sm text-muted mb-6 leading-relaxed">
          Köszönjük, hogy írt a Kamera Fehérvár oldalán. A feladat részleteinek egyeztetéséhez a megadott
          elérhetőségen jelentkezünk.
        </p>
        <button
          onClick={() => setState('idle')}
          className="text-sm text-accent hover:text-accent-hover font-semibold transition-colors"
        >
          Új megkeresés küldése
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleStart}
      className={`bg-surface rounded-lg p-6 sm:p-7 border border-line space-y-4 ${className}`}
      noValidate={false}
    >
      {prefilledService && (
        <div className="rounded border border-accent/35 bg-accent/10 px-4 py-2.5 text-xs text-silver">
          Előtöltött tétel: <strong className="text-ink">{prefilledService}</strong>
          {prefilledCameraCount ? ` (${prefilledCameraCount} kamera)` : ''}
        </div>
      )}

      <div>
        <label htmlFor="task" className={labelClass}>
          Miben segíthetünk? *
        </label>
        <select
          id="task"
          value={task}
          onChange={(e) => setTask(e.target.value as TaskOption)}
          className={fieldClass}
          required
        >
          {TASK_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="property" className={labelClass}>
          Ingatlan *
        </label>
        <select id="property" name="property" required className={fieldClass} defaultValue="">
          <option value="" disabled>
            Válasszon…
          </option>
          {PROPERTY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="location" className={labelClass}>
          Település / telepítés helye *
        </label>
        <input type="text" id="location" name="location" required placeholder="Székesfehérvár" className={fieldClass} />
      </div>

      {showExistingFields && (
        <div>
          <label htmlFor="brand" className={labelClass}>
            Meglévő rendszer gyártója, ha ismert
          </label>
          <select id="brand" name="brand" className={fieldClass} defaultValue="Nem tudom">
            {BRAND_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="camera_count" className={labelClass}>
          {showExistingFields ? 'Jelenlegi kamerák száma, ha ismert' : 'Kamerák tervezett száma'}
        </label>
        <input
          type="number"
          id="camera_count"
          name="camera_count"
          min={1}
          placeholder={showExistingFields ? 'pl. 4' : 'pl. 2 vagy 4'}
          value={cameraCount}
          onChange={(e) => setCameraCount(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            Név *
          </label>
          <input type="text" id="name" name="name" required className={fieldClass} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Telefonszám *
          </label>
          <input type="tel" id="phone" name="phone" required className={fieldClass} autoComplete="tel" />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail
        </label>
        <input type="email" id="email" name="email" className={fieldClass} autoComplete="email" />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Rövid leírás *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder={
            showExistingFields
              ? 'Írja le röviden a meglévő rendszer állapotát, a kamerák elhelyezését vagy a tapasztalt hibát…'
              : 'Írja le röviden az elképzelést, a megfigyelni kívánt területeket vagy a helyszín adottságait…'
          }
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          required
          className="mt-1 w-4 h-4 rounded border-line bg-bg text-accent focus:ring-accent"
        />
        <label htmlFor="consent" className="text-xs text-muted leading-relaxed">
          Hozzájárulok adataim kezeléséhez a kapcsolatfelvétel céljából (SIROTECH Kft.).{' '}
          <a href="/adatkezeles" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
            Adatkezelési tájékoztató
          </a>
          <span> *</span>
        </label>
      </div>

      <p className="text-xs text-muted leading-relaxed">
        Az űrlap elküldése kapcsolatfelvételi / ajánlatkérési megkeresés, önmagában nem minősül megrendelésnek.
      </p>

      {state === 'error' && (
        <div className="rounded border border-line bg-panel px-4 py-3" role="alert">
          <p className="text-sm text-ink">{errorMsg}</p>
        </div>
      )}

      <PrimaryButton type="submit" disabled={state === 'submitting'} className="w-full">
        {state === 'submitting' ? 'Küldés folyamatban...' : 'Ajánlatkérés elküldése'}
      </PrimaryButton>
    </form>
  );
}
