import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

// Shared tile for the services and path sections: a soft panel with a small product moment
// (decorative), then an optional eyebrow, title, copy and footer underneath.
export const tileWindow = 'rounded-xl border border-black/[0.08] dark:border-white/10 bg-white dark:bg-[#111B33] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.25)]';
export const tileBar = 'rounded-full bg-[#182848]/[0.08] dark:bg-white/10';

const TONES = {
  yellow: 'bg-[#FFD23F] dark:bg-[#FFD23F]',
  blue: 'bg-[#DDE3FF] dark:bg-[#3355FF]/30',
  sky: 'bg-[#3355FF] dark:bg-[#3355FF]',
} as const;

export function FeatureTile({
  children,
  eyebrow,
  title,
  desc,
  footer,
  delay = 0,
  id,
  tone = 'blue',
}: {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  desc: string;
  footer?: ReactNode;
  delay?: number;
  id?: string;
  tone?: 'yellow' | 'blue' | 'sky';
}) {
  return (
    <Reveal y={28} duration={0.8} delay={delay} rootMargin="0px 0px -60px 0px" className="flex flex-col">
      <figure id={id} className={`scroll-mt-28 relative flex h-60 md:h-72 items-end justify-center overflow-hidden rounded-2xl ${TONES[tone]}`} aria-hidden="true">
        <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/25"></span>
        <span className="absolute -left-4 bottom-10 h-10 w-10 rotate-12 rounded-lg bg-[#182848]/10"></span>
        {children}
      </figure>
      {eyebrow && <span className="mt-6 text-[11px] font-semibold uppercase tracking-widest text-[#182848]/68 dark:text-white/62">{eyebrow}</span>}
      <h3 className={`${eyebrow ? 'mt-2' : 'mt-6'} font-sans text-lg md:text-xl font-semibold tracking-tight text-[#182848] dark:text-white`}>{title}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#182848]/68 dark:text-white/60">{desc}</p>
      {footer}
    </Reveal>
  );
}
