'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { Reveal } from './Reveal';

// Homepage summary of "The Path": the four stages in one row, with a link to /method.
export function MethodPreview() {
  const { t } = useLanguage();
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <Reveal y={30} duration={0.8} className="rounded-3xl bg-white dark:bg-white/[0.05] p-6 sm:p-10 md:p-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{t('nav.method')}</span>
              <h2 className="mt-3 max-w-xl font-sans text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight font-semibold text-[#182848] dark:text-white text-balance">
                {t('meth.title1')}
              </h2>
            </div>
            <Link href="/method" className="group inline-flex w-fit shrink-0 items-center gap-1.5 text-[15px] font-semibold text-brand">
              {t('prev.howWeWork')}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {([1, 2, 3, 4] as const).map(n => (
              <li key={n} className="border-t-2 border-[#182848] dark:border-white/40 pt-5">
                <span className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-[13px] font-bold ${['bg-[#FFD23F] text-[#182848]', 'bg-[#FF7A5C] text-[#182848]', 'bg-[#3355FF] text-white', 'bg-[#BBD0FF] text-[#182848]'][n - 1]}`}>0{n}</span>
                <p className="mt-2 text-lg font-semibold tracking-tight text-[#182848] dark:text-white">{t(`meth.s${n}.t` as const)}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#182848]/68 dark:text-white/60">{t(`meth.s${n}.g` as const)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
