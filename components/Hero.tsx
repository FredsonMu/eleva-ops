'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import { PREFILL_KEY } from '@/lib/contact';
import { ToolLogos } from './ToolLogos';

// Hero: the brand line with the typed word, what we do in one line, then a prompt box where visitors describe the task to solve,
// with quick suggestions, and the tools we integrate with. Sending the prompt opens the
// contact form with the text filled in.

const TYPE_MS = 38;

export function Hero() {
  const { t, language } = useLanguage();
  const examples = t('hero.examples').split('|');
  const chips = t('hero.chips').split('|');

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

  const trust = [t('hero.trust1'), t('hero.trust2'), t('hero.trust3')];

  return (
    <section className="relative bg-transparent pt-28 pb-14 md:pt-40 md:pb-24 flex items-center">

      {/* decorative shapes in the brand colours (static, no texture) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="absolute -right-20 -top-16 h-44 w-44 rounded-full bg-[#3355FF] md:-right-28 md:top-24 md:h-80 md:w-80"></span>
        <span className="absolute -left-12 bottom-6 h-14 w-36 rotate-[-18deg] rounded-full bg-[#FFD23F] md:-left-16 md:bottom-16 md:h-24 md:w-64"></span>
        <span className="absolute right-[12%] bottom-10 hidden h-20 w-20 rotate-12 rounded-2xl bg-[#182848] dark:bg-[#88B8F0] md:block"></span>
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 text-center md:px-6">
        {/* Promise first (what changes for the client), typed line completes it with how we do it. */}
        <h1 className="hero-rise text-balance text-[40px] font-semibold leading-[44px] tracking-[-1.2px] text-[#182848] dark:text-white md:text-[56px] md:leading-[60px] md:tracking-[-1.68px]">
          {t('hero.h1a')}
          <span className="mt-1 block min-h-[1.1em] text-[#3355FF] dark:text-[#88B8F0]">
            <TypeAnimation
              key={language}
              sequence={[
                t('hero.typing1'), 3000,
                t('hero.typing2'), 3000,
                t('hero.typing3'), 3000,
                t('hero.typing4'), 3000,
                t('hero.typing5'), 3000,
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              className="inline"
            />
          </span>
        </h1>

        <p className="hero-rise mt-6 max-w-2xl text-pretty text-[18px] leading-[28px] tracking-[-0.36px] text-[#182848]/80 dark:text-white/75" style={{ animationDelay: '160ms' }}>
          {t('hero.desc1')}{t('hero.desc2')}
        </p>

        <ul className="hero-rise mt-5 flex flex-wrap items-center justify-center flex-col sm:flex-row gap-x-2 gap-y-1 text-[14px] leading-[18px] font-medium text-[#182848]/68 dark:text-white/60" style={{ animationDelay: '220ms' }}>
          {trust.map((text, i) => (
            <li key={text} className="flex items-center gap-2">
              {i > 0 && <span className="hidden sm:inline text-[#182848]/25 dark:text-white/25" aria-hidden="true">·</span>}{text}
            </li>
          ))}
        </ul>

        {/* prompt */}
        <form onSubmit={send} className="hero-rise mt-8 md:mt-10 w-full max-w-3xl" style={{ animationDelay: '300ms' }}>
          <div className="rounded-[28px] border border-black/[0.06] dark:border-white/10 bg-white/90 dark:bg-[#111B33]/90 p-3 text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-shadow focus-within:shadow-[0_24px_60px_-24px_rgba(51,85,255,0.35)]">
            <label htmlFor="hero-prompt" className="sr-only">{t('hero.promptLabel')}</label>
            <textarea
              id="hero-prompt"
              ref={inputRef}
              rows={2}
              value={value}
              onChange={e => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) send(e); }}
              placeholder={reduced || focused ? examples[0] : typed}
              className="block w-full resize-none bg-transparent px-3 pt-2 text-[16px] md:text-[17px] leading-relaxed text-[#182848] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40 outline-none"
            />
            <div className="mt-2 flex items-center justify-end gap-3 px-1">
              <button
                type="submit"
                aria-label={t('hero.send')}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3355FF] text-white shadow-[0_8px_20px_-8px_rgba(51,85,255,0.8)] transition-transform hover:scale-105 active:scale-95"
              >
                <ArrowUp className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-widest text-[#182848]/68 dark:text-white/62">{t('hero.orTry')}</span>
            {chips.map(chip => (
              <button
                key={chip}
                type="button"
                onClick={() => { setValue(chip); inputRef.current?.focus(); }}
                className="rounded-full bg-[#182848]/[0.05] dark:bg-white/[0.07] px-4 py-2 text-[14px] text-[#182848]/76 dark:text-white/75 transition-colors hover:bg-[#182848]/[0.09] dark:hover:bg-white/[0.12]"
              >
                {chip}
              </button>
            ))}
          </div>
        </form>

        <ToolLogos label={t('hero.tools')} className="hero-rise mt-16 md:mt-20 w-full" />
      </div>
    </section>
  );
}
