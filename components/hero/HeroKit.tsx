'use client';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

// Building blocks for the inner page heroes. They share the homepage's language (page
// background, type scale, `.hero-rise` entrance, soft panels, dark pill buttons), while each
// page arranges them in its own layout: split, editorial, mirrored or inside a panel.

type CtaLink = { href: string; label: string };

const rise = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function HeroSection({ children, className = '', deco }: { children: ReactNode; className?: string; deco?: ReactNode }) {
  return (
    <section className="relative overflow-x-clip bg-transparent pt-28 pb-16 md:pt-36 md:pb-24">
      {deco}
      <div className={`relative z-10 mx-auto w-full max-w-6xl px-5 md:px-6 ${className}`}>{children}</div>
    </section>
  );
}

export const heroTitle = 'font-sans font-semibold leading-[1.05] tracking-tighter text-[#182848] dark:text-white text-balance';
export const heroLead = 'text-lg md:text-xl leading-[1.6] tracking-tight text-[#182848]/68 dark:text-white/65 text-pretty';

// Label, title, lead and the call-to-action pair, left-aligned (the default) or centred.
export function HeroCopy({ label, title, lead, primary, secondary, align = 'left', titleSize = 'text-[clamp(2.2rem,4.4vw,3.6rem)]' }: {
  label: string;
  title: ReactNode;
  lead: string;
  primary?: CtaLink;
  secondary?: CtaLink;
  align?: 'left' | 'center';
  titleSize?: string;
}) {
  const center = align === 'center';
  return (
    <div className={center ? 'flex flex-col items-center text-center' : ''}>
      <span className="hero-rise block text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{label}</span>
      <h1 className={`hero-rise mt-4 ${titleSize} ${heroTitle}`} style={rise(80)}>{title}</h1>
      <p className={`hero-rise mt-6 max-w-xl ${heroLead}`} style={rise(160)}>{lead}</p>
      <div className="hero-rise mt-8" style={rise(240)}>
        <HeroCtas primary={primary} secondary={secondary} align={align} />
      </div>
    </div>
  );
}

// Primary: the free diagnosis, with the faces of the people who answer (or a page-specific
// primary, e.g. the guide). Secondary: a page-specific link.
export function HeroCtas({ primary, secondary, align = 'left' }: { primary?: CtaLink; secondary?: CtaLink; align?: 'left' | 'center' }) {
  const { t } = useLanguage();
  const center = align === 'center';
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${center ? 'justify-center' : ''}`}>
      <Link href={primary?.href ?? '/contact'} className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#3355FF] px-7 text-[16px] font-semibold tracking-[-0.24px] text-white transition-colors hover:bg-[#2443E6]">
        {primary?.label ?? t('contact.submit')}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
      {secondary && (
        <Link href={secondary.href} className="group inline-flex min-h-12 items-center gap-1.5 text-[16px] font-semibold text-[#182848] underline decoration-[#FFD23F] decoration-[3px] underline-offset-[6px] dark:text-white">
          {secondary.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

// The soft panel the homepage uses for its product moments (services tiles, method rows).
export const stagePanel = 'rounded-3xl bg-[#FFE69A] dark:bg-white/[0.05]';
export { rise };
