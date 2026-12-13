'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import { PREFILL_KEY } from '@/lib/contact';
import { ToolLogos } from './ToolLogos';
import { PixelField } from './Deco';

// Hero, kept to the essentials: a two-line title whose second line types how we do it, one
// sentence, a single-line prompt and the tools we integrate with. Sending the prompt opens the
// contact form with the text filled in.

const TYPE_MS = 38;

export function Hero() {
  const { t, language } = useLanguage();
  const examples = t('hero.examples').split('|');

  const [value, setValue] = useState('');
  const [typed, setTyped] = useState('');
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // typed placeholder: writes an example, holds it, then moves to the next one
  useEffect(() => {
    if (reduced || focused || value) return;
    let ex = 0, i = 0, hold = 0;
    const tick = () => {
      const text = examples[ex];
      if (i < text.length) { i += 1; setTyped(text.slice(0, i)); return; }
      if (++hold > 60) { ex = (ex + 1) % examples.length; i = 0; hold = 0; setTyped(''); }
    };
    const id = window.setInterval(tick, TYPE_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, focused, value, language]);

  const send = (e?: FormEvent) => {
    e?.preventDefault();
    const text = value.trim();
    const box = document.getElementById('message') as HTMLTextAreaElement | null;
    if (!box) {
      try { if (text) sessionStorage.setItem(PREFILL_KEY, text); } catch { /* storage blocked */ }
      router.push('/contact');
      return;
    }
    if (box && text) box.value = text;
    document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    window.setTimeout(() => (document.getElementById(text ? 'name' : 'message') as HTMLElement | null)?.focus({ preventScroll: true }), reduced ? 0 : 700);
  };

  return (
    <section className="relative overflow-x-clip bg-transparent pt-28 pb-14 md:pt-40 md:pb-24 flex items-center">

      {/* two quiet pixel fields, one in each upper/lower corner (behind the content) */}
      <PixelField tone="blue" corner="tr" className="right-0 top-0 h-32 w-48 md:h-56 md:w-[22rem]" />
      <PixelField tone="yellow" corner="bl" className="bottom-24 left-0 hidden h-28 w-44 md:block md:h-40 md:w-64" />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 text-center md:px-6">
        {/* Promise first (what changes for the client), typed line completes it with how we do it. */}
        <h1 className="hero-rise text-balance text-[38px] font-semibold leading-[42px] tracking-[-1.2px] sm:text-[48px] sm:leading-[52px] sm:tracking-[-1.44px] text-[#182848] dark:text-white md:text-[64px] md:leading-[68px] md:tracking-[-1.92px]">
          {t('hero.h1a')}
          <span className="mt-1 block min-h-[2.4em] text-[#3355FF] dark:text-[#88B8F0] sm:min-h-[1.2em]">
            <TypeAnimation
              key={language}
              sequence={[
                t('hero.typing1'), 3000,
                t('hero.typing2'), 3000,
                t('hero.typing3'), 3000,
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              className="inline"
            />
          </span>
        </h1>

        <p className="hero-rise mt-5 max-w-xl text-pretty text-[18px] leading-[28px] tracking-[-0.36px] text-[#182848]/80 dark:text-white/75" style={{ animationDelay: '160ms' }}>
          {t('hero.desc1')}
        </p>

        {/* prompt */}
        <form onSubmit={send} className="hero-rise mt-8 md:mt-10 w-full max-w-xl" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-2 rounded-full border border-black/[0.06] bg-white p-2 pl-5 text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)] transition-shadow focus-within:shadow-[0_24px_60px_-24px_rgba(51,85,255,0.35)] dark:border-white/10 dark:bg-[#111B33]">
            <label htmlFor="hero-prompt" className="sr-only">{t('hero.promptLabel')}</label>
            <textarea
              id="hero-prompt"
              ref={inputRef}
              rows={1}
              value={value}
              onChange={e => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) send(e); }}
              placeholder={reduced || focused ? t('hero.promptLabel') : typed || t('hero.promptLabel')}
              className="block h-11 min-w-0 flex-1 resize-none overflow-hidden whitespace-nowrap bg-transparent py-2.5 text-[16px] leading-6 text-[#182848] outline-none placeholder:text-black/40 dark:text-white dark:placeholder:text-white/40"
            />
            <button
              type="submit"
              aria-label={t('hero.send')}
              className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#3355FF] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#2443E6] sm:px-5"
            >
              <span className="hidden sm:inline">{t('hero.send')}</span>
              <ArrowUp className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </form>

        <ToolLogos label={t('hero.tools')} className="hero-rise mt-16 md:mt-20 w-full" />
      </div>
    </section>
  );
}
