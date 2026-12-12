'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { CATALOG } from '@/lib/guide';
import { useLanguage } from '@/lib/i18n';
import { CONSENT_EVENT, getConsent } from '@/lib/consent';

// Small corner card on the homepage, Portuguese only: offers the free manual "Gestão Jurídica
// Digital" (the cover peeks out of the top edge) and leads to its page, where the form is. It
// slides in after 45% scroll or 40s and stays away for 14 days once closed (for good once
// someone follows the link).

const MANUAL = CATALOG['gestao-juridica'].editions.pt!;
const KEY = 'eleva-guide-popup';
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
const DELAY_MS = 40_000;
const SCROLL_RATIO = 0.45;

function readState(): { closedAt?: number; joined?: boolean } {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; }
}
function writeState(state: { closedAt?: number; joined?: boolean }) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked: it may show again later */ }
}

export function GuidePopup() {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const state = readState();
    if (state.joined || (state.closedAt && Date.now() - state.closedAt < SNOOZE_MS)) return;
    let done = false;
    const show = () => {
      if (done) return;
      if (getConsent() === null) { window.addEventListener(CONSENT_EVENT, show, { once: true }); return; }
      done = true;
      setOpen(true);
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > SCROLL_RATIO) show();
    };
    const timer = window.setTimeout(show, DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });
    const cleanup = () => { window.clearTimeout(timer); window.removeEventListener('scroll', onScroll); };
    return cleanup;
  }, []);

  if (!open || language !== 'pt') return null;

  const close = (joined = false) => {
    setOpen(false);
    writeState(joined ? { joined: true } : { closedAt: Date.now() });
  };

  return (
    <aside aria-label="Manual gratuito" className="guide-card-in fixed inset-x-3 bottom-3 z-[80] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[360px]">
      <div className="relative rounded-2xl border border-black/[0.08] bg-white p-4 pt-5 shadow-[0_24px_60px_-20px_rgba(0,30,90,0.35)] dark:border-white/10 dark:bg-[#111B33]">
        <div className="guide-peek absolute -top-9 left-4 w-14 rotate-[-8deg]" aria-hidden="true">
          <Image src={MANUAL.cover} alt="" width={MANUAL.coverWidth} height={MANUAL.coverHeight} sizes="56px" className="rounded-[4px] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.45)]" />
        </div>
        <button
          type="button"
          onClick={() => close()}
          aria-label="Fechar"
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-[#182848]/68 transition-colors hover:bg-[#182848]/[0.05] dark:text-white/62 dark:hover:bg-white/10"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <div className="pl-[68px] pr-6">
          <span className="block text-[11px] font-semibold uppercase tracking-widest text-brand">Manual gratuito</span>
          <p className="mt-1 text-[14px] font-semibold leading-snug text-[#182848] dark:text-white">Gestão Jurídica Digital</p>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-[#182848]/68 dark:text-white/60">
          Para sócios e gestores de escritórios de advogados: cinco pilares, um plano de quatro semanas e modelos prontos a usar.
        </p>
        <Link
          href={MANUAL.path}
          onClick={() => close(true)}
          className="mt-3 flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#3355FF] text-[13px] font-semibold text-white transition-colors hover:bg-[#2443E6]"
        >
          Receber o manual<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
