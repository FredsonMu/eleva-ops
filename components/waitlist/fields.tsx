'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Check, Loader2 } from 'lucide-react';
import { PhoneInput } from '../PhoneInput';

// Pieces of the LegalOps waitlist form, in the same style as the guide forms (navy #182848,
// blue #3355FF, DM Sans sizes, 48px fields, 16px text so iOS does not zoom).

export const formCard =
  'scroll-mt-24 rounded-2xl border border-[#182848]/10 bg-white p-5 dark:border-white/10 dark:bg-[#0f1729] sm:p-7';

export const control =
  'h-12 w-full rounded-xl border border-[#182848]/15 dark:border-white/15 bg-white dark:bg-white/[0.04] px-4 text-[16px] text-[#182848] dark:text-white placeholder:text-[#182848]/40 dark:placeholder:text-white/40 outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#3355FF] focus:ring-4 focus:ring-[#3355FF]/15 aria-[invalid=true]:border-red-600 [&>option]:text-[#182848]';

export const selectControl = control + " appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22%238a8f98%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M2%204l4%204%204-4%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[position:right_16px_center] bg-no-repeat pr-10";

export const Optional = () => <span className="font-normal text-[#182848]/70 dark:text-white/65">(opcional)</span>;

/** aria props for a field with an error shown under it (id + '-e'). */
export const invalidProps = (id: string, error?: string) => ({ 'aria-invalid': !!error, 'aria-describedby': error ? id + '-e' : undefined });

export function Row({ id, label, error, children }: { id: string; label: ReactNode; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[16px] leading-[24px] tracking-[-0.24px] text-[#182848] dark:text-white">{label}</label>
      {children}
      {error && <p id={id + '-e'} className="mt-1.5 text-[14px] leading-[18px] tracking-[-0.14px] text-red-700 dark:text-red-400">{error}</p>}
    </div>
  );
}

export function PhoneField({ id, error }: { id: string; error?: string }) {
  return (
    <Row id={id} label="Telemóvel *" error={error}>
      <PhoneInput
        id={id}
        countryLabel="Indicativo do país"
        className={`h-12 rounded-xl border bg-white transition-[border-color,box-shadow] duration-200 focus-within:border-[#3355FF] focus-within:ring-4 focus-within:ring-[#3355FF]/15 dark:bg-white/[0.04] ${error ? 'border-red-600' : 'border-[#182848]/15 dark:border-white/15'}`}
        inputClassName="px-4 text-[16px] text-[#182848] placeholder:text-[#182848]/40 dark:text-white dark:placeholder:text-white/40"
      />
    </Row>
  );
}

export function Checkbox({ id, name, children, error }: { id: string; name: string; children: ReactNode; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="-mx-2 flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5">
        <input id={id} name={name} type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#3355FF]" {...invalidProps(id, error)} />
        <span className="text-[14px] leading-[20px] tracking-[-0.14px] text-[#182848]/75 dark:text-white/70">{children}</span>
      </label>
      {error && <p id={id + '-e'} className="mt-0.5 pl-8 text-[14px] leading-[18px] tracking-[-0.14px] text-red-700 dark:text-red-400">{error}</p>}
    </div>
  );
}

export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <input name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormError({ message }: { message: string }) {
  return message ? <p role="alert" className="mt-4 rounded-xl bg-red-600/[0.07] px-4 py-3 text-[14px] leading-[20px] text-red-700 dark:text-red-300">{message}</p> : null;
}

export function SubmitButton({ sending, children }: { sending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={sending}
      className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#182848] px-8 text-[16px] font-semibold tracking-[-0.24px] text-white transition-colors hover:bg-[#101d36] disabled:cursor-wait disabled:opacity-80 dark:bg-white dark:text-[#182848] dark:hover:bg-white/90"
    >
      {sending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />A enviar…</> : children}
    </button>
  );
}

export function PrivacyNote() {
  return (
    <p className="mt-4 text-[14px] leading-[20px] tracking-[-0.14px] text-[#182848]/70 dark:text-white/65">
      Pode cancelar a qualquer momento. Os seus dados são tratados de acordo com a nossa{' '}
      <Link href="/privacy-policy" className="font-medium text-[#3355FF] underline underline-offset-2 hover:no-underline dark:text-[#88B8F0]">Política de Privacidade</Link>.
    </p>
  );
}

export function Done({ id, title, children, headingRef }: { id?: string; title: string; children?: ReactNode; headingRef: React.Ref<HTMLHeadingElement> }) {
  return (
    <div id={id} className={formCard + ' guide-pop text-center sm:p-10'} role="status">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#182848] text-white dark:bg-white dark:text-[#182848]">
        <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
      </span>
      <h3 ref={headingRef} tabIndex={-1} className="mt-4 text-[24px] font-semibold leading-[32px] tracking-[-0.6px] text-[#182848] outline-none dark:text-white">{title}</h3>
      {children}
    </div>
  );
}

/** Basic client check of the phone the PhoneInput puts in its hidden field ("+351 912 345 678"). */
export function phoneError(phone: string) {
  const digits = phone.replace(/\D/g, '');
  if (!phone) return 'Introduza o seu número de telemóvel.';
  return digits.length < 8 || digits.length > 20 ? 'Introduza um número válido.' : '';
}
