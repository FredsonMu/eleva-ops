'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { COUNTRIES } from '@/lib/countries';
import { CONTACT_EVENT, PREFILL_KEY } from '@/lib/contact';
import { revealStyle, useInView } from './Reveal';
import { Plus, Sparkle } from './Deco';

const TEAM = ['eduardo', 'fredson', 'miguel'];

export function Contact() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [iso, setIso] = useState('PT');
  useEffect(() => {
    let text: string | null = null;
    try { text = sessionStorage.getItem(PREFILL_KEY); sessionStorage.removeItem(PREFILL_KEY); } catch { /* storage blocked */ }
    if (!text) return;
    const box = document.getElementById('message') as HTMLTextAreaElement | null;
    if (box) box.value = text;
    document.getElementById('name')?.focus({ preventScroll: true });
  }, []);
  const [topicPicked, setTopicPicked] = useState('');
  const pickTopic = (topic: string) => {
    setTopicPicked(topic);
    const box = document.getElementById('message') as HTMLTextAreaElement | null;
    if (box && !box.value.trim()) { box.value = topic + ': '; box.focus(); }
  };
  const country = COUNTRIES.find(c => c.iso === iso) ?? COUNTRIES[0];
  const [sectionRef, inView] = useInView<HTMLElement>('0px 0px -25% 0px');
  // Staggered reveal: each item waits 0.1s longer than the previous one.
  const reveal = (i: number) => revealStyle({ y: 30, duration: 0.8, delay: i * 0.1 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get form data
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
    const number = (form.elements.namedItem('phone') as HTMLInputElement).value.trim();
    const phone = number ? `${country.dial} ${number}` : '';

    setFormState('loading');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, message }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormState('success');
      form.reset(); // Clear the form
      window.dispatchEvent(new CustomEvent(CONTACT_EVENT));
    } catch (error) {
      console.error(error);
      setFormState('error');
    }
  };

  const field = 'w-full rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] px-4 py-3 min-h-12 text-[16px] text-[#182848] dark:text-white placeholder:text-black/35 dark:placeholder:text-white/35 outline-none transition-[border-color,box-shadow] focus:border-[#3355FF] focus:shadow-[0_0_0_4px_rgba(51,85,255,0.12)]';
  const label = 'mb-1.5 block text-[13px] font-medium text-[#182848]/76 dark:text-white/65';

  return (
    <section ref={sectionRef} id="contact" className={`py-16 md:py-24 relative z-10 bg-transparent ${inView ? 'in-view' : ''}`}>
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <div style={reveal(0)} className="reveal grid grid-cols-1 lg:grid-cols-2 relative items-start gap-8 lg:gap-16 rounded-3xl bg-[#DDE3FF] dark:bg-white/[0.05] p-5 sm:p-10 md:p-14">
          <Sparkle tone="yellow" className="right-5 top-5 h-8 w-8 md:right-10 md:top-10 md:h-12 md:w-12" />
          <Plus tone="blue" className="left-[46%] bottom-8 hidden h-4 w-4 lg:block" />

          {/* pitch */}
          <div>
            <span className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{t('contact.label')}</span>
            <h1 className="mt-3 font-sans text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight font-semibold text-[#182848] dark:text-white text-balance">
              {t('contact.title1')}<span className="text-[#182848]/68 dark:text-white/62">{t('contact.title2')}</span>
            </h1>
            <p className="mt-5 max-w-md text-base md:text-lg leading-relaxed text-[#182848]/68 dark:text-white/60 text-pretty">
              {t('contact.desc')}
            </p>
            <ul className="mt-8 flex flex-col border-t border-black/[0.08] dark:border-white/10">
              {(['contact.p1', 'contact.p2', 'contact.p3'] as const).map(k => (
                <li key={k} className="border-b border-black/[0.08] dark:border-white/10 py-3 text-[15px] font-medium text-[#182848] dark:text-white">
                  {t(k)}
                </li>
              ))}
            </ul>
            {/* real faces next to the form: the people who will read the message */}
            <div className="mt-8 flex items-center gap-3">
              <span className="flex -space-x-2.5" aria-hidden="true">
                {TEAM.map(name => (
                  <Image key={name} src={`/team/${name}.webp`} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-[#f6f6f7] dark:ring-[#0E1730] bg-[#bfe3fb]" />
                ))}
              </span>
              <span className="max-w-[16rem] text-[14px] leading-snug text-[#182848]/68 dark:text-white/60">{t('contact.team')}</span>
            </div>
          </div>

          {formState === 'success' ? (
            <div role="status" className="flex flex-col items-start rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#111B33] p-6 sm:p-8 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.3)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#28c840]/15">
                <Check className="h-5 w-5 text-[#1a9e33] dark:text-[#5fe07a]" strokeWidth={3} aria-hidden="true" />
              </span>
              <p className="mt-5 font-sans text-xl font-semibold tracking-tight text-[#182848] dark:text-white">{t('contact.sentTitle')}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#182848]/68 dark:text-white/60">{t('contact.sentDesc')}</p>
              <button type="button" onClick={() => setFormState('idle')} className="mt-6 text-[14px] font-semibold text-brand">{t('contact.sendAnother')}</button>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#111B33] p-5 sm:p-7 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.3)]">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="name" className={label}>{t('contact.name')}</label>
                <input type="text" id="name" name="name" required autoComplete="name" enterKeyHint="next" className={field} />
              </div>
              <div>
                <label htmlFor="email" className={label}>{t('contact.email')}</label>
                <input type="email" id="email" name="email" required autoComplete="email" inputMode="email" enterKeyHint="next" className={field} />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="phone" className={label}>{t('contact.phone')} <span className="text-[#182848]/68 dark:text-white/62">{t('contact.optional')}</span></label>
              <div className="flex rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] transition-[border-color,box-shadow] focus-within:border-[#3355FF] focus-within:shadow-[0_0_0_4px_rgba(51,85,255,0.12)]">
                {/* country code: native select (accessible, good on mobile) under a compact country + code label */}
                <div className="relative flex shrink-0 items-center border-r border-black/10 dark:border-white/10">
                  <span className="pointer-events-none flex items-center gap-1.5 pl-3.5 pr-2 text-[15px] text-[#182848] dark:text-white" aria-hidden="true">
                    <span className="rounded-md bg-[#182848]/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#182848]/68 dark:text-white/70">{country.iso}</span>{country.dial}
                    <ChevronDown className="h-3.5 w-3.5 text-[#182848]/68 dark:text-white/62" />
                  </span>
                  <select
                    aria-label={t('contact.country')}
                    value={country.iso}
                    onChange={e => setIso(e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  >
                    {COUNTRIES.map(c => (
                      <option key={c.iso} value={c.iso}>{c.name} ({c.dial})</option>
                    ))}
                  </select>
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel-national"
                  inputMode="tel"
                  pattern="[0-9 ()\-]{6,20}"
                  title={t('contact.phoneHint')}
                  placeholder="912 345 678"
                  className="min-w-0 flex-1 rounded-r-xl bg-transparent px-4 py-3 min-h-12 text-[16px] text-[#182848] dark:text-white placeholder:text-black/35 dark:placeholder:text-white/35 outline-none"
                />
              </div>
            </div>
            <fieldset className="mt-5">
              <legend className={label}>{t('contact.topic')}</legend>
              <div className="flex flex-wrap gap-2">
                {t('contact.topics').split('|').map(topic => (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={topicPicked === topic}
                    onClick={() => pickTopic(topic)}
                    className={`min-h-11 rounded-full border px-4 text-[14px] font-medium transition-colors ${topicPicked === topic ? 'border-[#3355FF] bg-[#3355FF] text-white' : 'border-[#182848]/20 bg-white text-[#182848] hover:border-[#3355FF] dark:border-white/20 dark:bg-white/[0.04] dark:text-white'}`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-5">
              <label htmlFor="message" className={label}>{t('contact.message')}</label>
              <textarea id="message" name="message" required rows={4} className={`${field} resize-none`} placeholder={t('contact.placeholder')} />
            </div>
            {formState === 'error' && (
              <p role="alert" className="mt-4 rounded-xl bg-[#ff5f57]/10 px-4 py-3 text-[14px] text-[#c4302b] dark:text-[#ff8a84]">{t('contact.error')}</p>
            )}
            <button
              type="submit"
              disabled={formState === 'loading'}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3355FF] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#2443E6] disabled:opacity-70"
            >
              {formState === 'loading'
                ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true"></span>{t('contact.loading')}</>
                : <>{t('contact.submit')}<ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
            </button>
          </form>
          )}
        </div>
      </div>
    </section>
  );
}
