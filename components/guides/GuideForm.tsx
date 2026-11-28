'use client';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { Check, Download, Loader2 } from 'lucide-react';
import { LIMITS, type GuideId } from '@/lib/guide';
import { ROLES } from '@/lib/waitlist-options';
import { captureTracking, getTracking } from '../guide/tracking';
import { LEAD_EVENT } from '../guide/GuideLeadForm';
import { PhoneInput } from '../PhoneInput';
import { type } from './type';

// The form of every free guide: name, email and role (required), office and phone (optional),
// two optional boxes (ElevaOps newsletter, LegalOps waitlist), never pre-ticked. Posts to
// /api/guide-lead, which stores the lead and emails the PDF. Mobile first: one column, 48px
// fields, 16px text (no iOS zoom), errors under each field, the values are kept on error.
// On success the PDF can be opened right away, in case the email is late or in spam.

type Field = 'firstName' | 'email' | 'role' | 'phone';
type Errors = Partial<Record<Field, string>>;

export const GUIDE_FORM_DONE = 'eleva:guide-form-done';

const input =
  'block h-12 w-full rounded-xl border bg-white px-4 text-[16px] text-[#182848] placeholder:text-[#182848]/40 outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#3355FF] focus:ring-4 focus:ring-[#3355FF]/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-white/40';
const border = (bad?: string) => (bad ? 'border-red-600 dark:border-red-400' : 'border-[#182848]/15 dark:border-white/15');
const select = "appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22%238a8f98%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M2%204l4%204%204-4%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[position:right_16px_center] bg-no-repeat pr-10 [&>option]:text-[#182848]";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={'mb-1.5 block text-[#182848] dark:text-white ' + type.body}>
        {label}{optional ? <span className="font-normal text-[#182848]/70 dark:text-white/65"> (opcional)</span> : <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <p id={id + '-e'} className={'mt-1.5 text-red-700 dark:text-red-400 ' + type.small}>{error}</p>}
    </div>
  );
}

const aria = (id: string, error?: string) => ({ 'aria-invalid': !!error, 'aria-describedby': error ? id + '-e' : undefined });

function check(field: Field, value: string, form?: HTMLFormElement): string {
  if (field === 'firstName') return value ? '' : 'Introduza o seu nome.';
  if (field === 'email') {
    if (!value) return 'Introduza o seu email.';
    const el = form?.elements.namedItem('email') as HTMLInputElement | null;
    return el && !el.validity.valid ? 'Introduza um email válido (ex.: nome@escritorio.pt).' : '';
  }
  if (field === 'role') return value ? '' : 'Escolha a sua função.';
  const digits = value.replace(/\D/g, '').length;
  return value && (digits < 8 || digits > 20) ? 'Introduza um número de telemóvel válido.' : '';
}

export function GuideForm({ guideId, id, pdfFileName }: { guideId: GuideId; id?: string; pdfFileName: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState('');
  const [done, setDone] = useState({ email: '', download: '' });
  const startedAt = useRef(0);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const ids = { firstName: useId(), email: useId(), role: useId(), phone: useId(), office: useId(), news: useId(), waitlist: useId() };

  useEffect(() => {
    startedAt.current = Date.now();
    captureTracking();
  }, []);
  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  // Check a field when it is left; clear its error as soon as it is fixed.
  function onBlur(field: Field, value: string, form: HTMLFormElement | null) {
    const message = check(field, value.trim(), form ?? undefined);
    setErrors(prev => {
      if (!message && !prev[field]) return prev;
      const next = { ...prev };
      if (message) next[field] = message; else delete next[field];
      return next;
    });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== 'idle') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();

    const next: Errors = {};
    for (const field of ['firstName', 'email', 'role', 'phone'] as Field[]) {
      const message = check(field, value(field), form);
      if (message) next[field] = message;
    }
    setErrors(next);
    setError('');
    const first = (['firstName', 'email', 'role', 'phone'] as Field[]).find(f => next[f]);
    if (first) {
      document.getElementById(ids[first])?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/guide-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: value('firstName'),
          email: value('email'),
          role: value('role'),
          companyName: value('office'),
          phone: value('phone'),
          marketingConsent: data.get('newsletter') === 'on',
          waitlist: data.get('waitlist') === 'on',
          language: 'pt',
          guideId,
          website: value('website'), // honeypot
          startedAt: startedAt.current,
          tracking: getTracking(),
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        if (result?.field) setErrors({ [result.field]: result.error });
        setError(result?.error ?? 'Não foi possível enviar. Tente novamente.');
        setStatus('idle');
        return;
      }
      setDone({ email: value('email'), download: result.download });
      setStatus('done');
      window.dispatchEvent(new CustomEvent(LEAD_EVENT, { detail: { leadId: result.leadId, guide: result.guide } }));
      window.dispatchEvent(new Event(GUIDE_FORM_DONE));
    } catch {
      setError('Não foi possível contactar o servidor. Verifique a ligação e tente novamente.');
      setStatus('idle');
    }
  }

  if (status === 'done') {
    return (
      <div id={id} className="scroll-mt-24 rounded-2xl border border-[#182848]/10 bg-white p-6 text-center dark:border-white/10 dark:bg-[#0f1729] sm:p-8" role="status">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#182848] text-white dark:bg-white dark:text-[#182848]">
          <Check className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <h3 ref={doneRef} tabIndex={-1} className="mt-4 text-balance text-[24px] font-semibold leading-[32px] tracking-[-0.6px] text-[#182848] outline-none dark:text-white">
          Enviámos o guia para o seu email.
        </h3>
        <p className={'mx-auto mt-2 max-w-sm text-[#182848]/70 dark:text-white/65 ' + type.body}>
          Enviado para <span className="break-all font-semibold text-[#182848] dark:text-white">{done.email}</span>. Se não chegar num minuto, veja na pasta de spam ou promoções.
        </p>
        {done.download && (
          <a
            href={done.download}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#182848] px-6 text-[16px] font-semibold text-white transition-colors hover:bg-[#101d36] dark:bg-white dark:text-[#182848] dark:hover:bg-white/90"
          >
            <Download className="h-5 w-5" aria-hidden="true" />Descarregar agora
          </a>
        )}
        <p className={'mt-3 text-[#182848]/70 dark:text-white/65 ' + type.small}>{pdfFileName.replace(/\.pdf$/i, '')} · PDF</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={submit} noValidate className="scroll-mt-24 rounded-2xl border border-[#182848]/10 bg-white p-5 dark:border-white/10 dark:bg-[#0f1729] sm:p-7">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id={ids.firstName} label="Nome" error={errors.firstName}>
            <input id={ids.firstName} name="firstName" type="text" autoComplete="name" autoCapitalize="words" maxLength={LIMITS.firstName}
              onBlur={e => onBlur('firstName', e.currentTarget.value, e.currentTarget.form)} className={`${input} ${border(errors.firstName)}`} {...aria(ids.firstName, errors.firstName)} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id={ids.email} label="Email" error={errors.email}>
            <input id={ids.email} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} maxLength={LIMITS.email}
              onBlur={e => onBlur('email', e.currentTarget.value, e.currentTarget.form)} className={`${input} ${border(errors.email)}`} {...aria(ids.email, errors.email)} />
          </Field>
        </div>
        <Field id={ids.role} label="Função" error={errors.role}>
          <select id={ids.role} name="role" defaultValue="" onChange={e => onBlur('role', e.currentTarget.value, e.currentTarget.form)}
            className={`${input} ${select} ${border(errors.role)}`} {...aria(ids.role, errors.role)}>
            <option value="" disabled>Selecione</option>
            {ROLES.map(role => <option key={role} value={role}>{role}</option>)}
          </select>
        </Field>
        <Field id={ids.office} label="Nome do escritório" optional>
          <input id={ids.office} name="office" type="text" autoComplete="organization" maxLength={LIMITS.companyName} className={`${input} ${border()}`} />
        </Field>
        <div className="sm:col-span-2">
          <Field id={ids.phone} label="Telemóvel" optional error={errors.phone}>
            <PhoneInput
              id={ids.phone}
              countryLabel="Indicativo do país"
              className={`h-12 rounded-xl border bg-white transition-[border-color,box-shadow] focus-within:border-[#3355FF] focus-within:ring-4 focus-within:ring-[#3355FF]/15 dark:bg-white/[0.04] ${border(errors.phone)}`}
              inputClassName="px-4 text-[16px] text-[#182848] placeholder:text-[#182848]/40 dark:text-white dark:placeholder:text-white/40"
            />
          </Field>
        </div>
      </div>

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-5 grid gap-1">
        {([
          [ids.news, 'newsletter', 'Quero também receber a newsletter semanal da ElevaOps sobre automação e soluções digitais.'],
          [ids.waitlist, 'waitlist', 'Quero entrar na waitlist do LegalOps, a plataforma de gestão para escritórios de advogados que estamos a criar.'],
        ] as const).map(([cid, name, text]) => (
          <label key={name} htmlFor={cid} className="-mx-2 flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5">
            <input id={cid} name={name} type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#3355FF]" />
            <span className="text-[14px] leading-[20px] tracking-[-0.14px] text-[#182848]/75 dark:text-white/70">{text}</span>
          </label>
        ))}
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl bg-red-600/[0.07] px-4 py-3 text-[15px] font-medium text-red-700 dark:text-red-300">{error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#182848] px-6 text-[16px] font-semibold tracking-[-0.24px] text-white transition-colors hover:bg-[#101d36] disabled:cursor-wait disabled:opacity-80 dark:bg-white dark:text-[#182848] dark:hover:bg-white/90"
      >
        {status === 'sending' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />A enviar…</> : 'Receber o guia gratuito'}
      </button>

      <p className="mt-4 text-[14px] leading-[20px] tracking-[-0.14px] text-[#182848]/70 dark:text-white/65">
        Pode cancelar a qualquer momento. Os seus dados são tratados de acordo com a nossa{' '}
        <Link href="/privacy-policy" className="font-medium text-[#3355FF] underline underline-offset-2 dark:text-[#88B8F0]">Política de Privacidade</Link>.
      </p>
    </form>
  );
}
