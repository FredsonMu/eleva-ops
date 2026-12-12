import { Plus, Sparkle, Squiggle } from '../Deco';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { guideEdition, type GuidePageData } from '@/lib/guide-pages';
import { GuideForm } from './GuideForm';
import { GuideStickyBar } from './GuideStickyBar';
import { type } from './type';

// Template of every free-guide page, so the guides read as one collection:
// breadcrumb and tags → hero (copy + cover on a navy panel) → outcomes → guide-specific
// sections (`children`) → author → "Por dentro do guia" → form → LegalOps card.
// Phone first (most visits come from Instagram ads): on a 390×844 screen the eyebrow, title,
// cover and button are all in the first view. Colours: navy #182848, blue #3355FF, sky #88B8F0.

const FORM_ID = 'receber';
const HERO_CTA_ID = 'guia-cta';

const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-6';
const h2 = type.h2 + ' text-[#182848] dark:text-white text-balance';
const body = type.body + ' text-[#182848]/75 dark:text-white/70';

export const guideH2 = h2;
export const guideBody = body;

/** A section of the guide page with the standard spacing and an optional heading. */
export function GuideSection({ id, title, children, className = '' }: { id?: string; title?: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={title ? id : undefined} className={'py-12 md:py-16 ' + className}>
      <div className={wrap}>
        {title && <h2 id={id} className={h2}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}

function CoverPanel({ guide }: { guide: GuidePageData }) {
  const ed = guideEdition(guide.id);
  return (
    <div className="relative flex items-center gap-5 overflow-hidden rounded-3xl bg-[#3355FF] p-5 lg:flex-col lg:items-start lg:gap-8 lg:p-10">
      <Sparkle tone="yellow" className="right-4 top-4 h-7 w-7 lg:right-8 lg:top-8 lg:h-10 lg:w-10" />
      <Plus tone="white" className="bottom-5 left-5 hidden h-4 w-4 lg:block" />
      <p className={'flex-1 text-white lg:max-w-sm lg:flex-none ' + type.h3}>
        <span className={'mb-2 block text-[#FFD23F] ' + type.eyebrow}>Guia · PDF</span>
        {guide.promise}
      </p>
      <div className="w-[118px] shrink-0 sm:w-[140px] lg:mx-auto lg:w-[250px]">
        <Image
          src={ed.cover}
          alt={`Capa do guia ${guide.name}`}
          width={ed.coverWidth}
          height={ed.coverHeight}
          sizes="(min-width: 1024px) 250px, (min-width: 640px) 140px, 118px"
          priority
          fetchPriority="high"
          className="h-auto w-full rounded-[4px] border-l-[3px] border-black/25 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.65)]"
        />
      </div>
    </div>
  );
}

export function GuidePage({ guide, children }: { guide: GuidePageData; children?: ReactNode }) {
  const ed = guideEdition(guide.id);

  return (
    <PageShell footerCta={false} after={<GuideStickyBar heroCtaId={HERO_CTA_ID} formId={FORM_ID} />}>
      {/* ── Breadcrumb, tags and hero ── */}
      <section className="relative overflow-x-clip pt-[88px] pb-12 md:pt-32 md:pb-16">
        <div className={wrap}>
          <nav aria-label="Navegação" className={'flex flex-wrap items-center gap-x-2 gap-y-2 md:gap-x-3 ' + type.small}>
            <Link href="/guides" className="inline-flex min-h-11 items-center gap-1 font-medium text-[#3355FF] dark:text-[#88B8F0] md:hidden">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />Guias
            </Link>
            <ol className="hidden items-center gap-1.5 text-[#182848]/70 dark:text-white/65 md:flex">
              <li><Link href="/guides" className="font-medium text-[#3355FF] hover:underline dark:text-[#88B8F0]">Guias</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page">{guide.name}</li>
            </ol>
            <ul className="flex flex-wrap gap-1.5 md:ml-3 md:gap-2">
              {guide.tags.map(tag => (
                <li key={tag} className="rounded-full border border-[#182848]/12 px-2 py-1 font-medium text-[13px] text-[#182848]/70 min-[390px]:px-2.5 min-[390px]:text-[14px] md:px-3 dark:border-white/15 dark:text-white/65">{tag}</li>
              ))}
            </ul>
          </nav>

          <Squiggle tone="coral" className="right-[8%] top-24 hidden h-5 w-24 md:block" />
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-16 lg:gap-y-0">
            <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
              <p className={'text-[#3355FF] dark:text-[#88B8F0] ' + type.eyebrow}>{guide.eyebrow}</p>
              <h1 className={'mt-3 text-[#182848] dark:text-white text-balance ' + type.h1}>
                {guide.title}
              </h1>
              <p className={'mt-4 max-w-xl text-pretty text-[#182848]/75 dark:text-white/70 ' + type.lead}>{guide.subtitle}</p>
            </div>

            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <CoverPanel guide={guide} />
            </div>

            <div className="lg:col-start-1 lg:row-start-2 lg:pt-8">
              <a
                id={HERO_CTA_ID}
                href={'#' + FORM_ID}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#3355FF] px-8 text-[16px] font-semibold tracking-[-0.24px] text-white transition-colors hover:bg-[#2443E6]"
              >
                Receber o guia gratuito
              </a>
              <p className={'mt-3 text-center text-[#182848]/70 dark:text-white/65 sm:text-left ' + type.small}>{guide.meta}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Outcomes ── */}
      <GuideSection id="resultados" title="Com este guia vai poder:" className="border-t border-[#182848]/10 dark:border-white/10">
        <ul className="mt-6 grid gap-4 md:max-w-3xl">
          {guide.outcomes.map(item => (
            <li key={item} className="flex gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#3355FF] dark:text-[#88B8F0]" strokeWidth={2.5} aria-hidden="true" />
              <span className={body + ' text-[#182848] dark:text-white/85'}>{item}</span>
            </li>
          ))}
        </ul>
      </GuideSection>

      {children}

      {/* ── Author ── */}
      <div className={wrap}>
        <div className="flex items-center gap-4 border-y border-[#182848]/10 py-5 dark:border-white/10">
          <Image src="/guides/autor-fredson.webp" alt="Fredson" width={96} height={96} sizes="48px" loading="lazy" className="h-12 w-12 shrink-0 rounded-full bg-white object-cover ring-1 ring-[#182848]/15 dark:ring-white/20" />
          <p className={'text-[#182848]/75 dark:text-white/70 ' + type.body}>
            Escrito por <span className="font-semibold text-[#182848] dark:text-white">Fredson</span>, cofundador da ElevaOps.
          </p>
        </div>
      </div>

      {/* ── Inside the guide: swipe on phones, three across on desktop ── */}
      <GuideSection id="por-dentro" title="Por dentro do guia">
        <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {guide.previews.map(p => (
            <li key={p.src} className="w-[85%] shrink-0 snap-start md:w-auto">
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 768px) 33vw, 85vw"
                loading="lazy"
                className="h-auto w-full rounded-lg border border-[#182848]/10 bg-white shadow-[0_12px_30px_-18px_rgba(24,40,72,0.45)] dark:border-white/10"
              />
            </li>
          ))}
        </ul>
      </GuideSection>

      {/* ── Form ── */}
      <section aria-labelledby="form-title" className="py-12 md:py-16">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] gap-8 px-5 md:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
          <div>
            <h2 id="form-title" className={h2}>Receba o guia no seu email</h2>
            <p className={'mt-3 text-[#182848]/75 dark:text-white/70 ' + type.lead}>Preencha os seus dados e enviamos o PDF de imediato.</p>
            <div className="mt-8 hidden items-center gap-5 lg:flex">
              <Image src={ed.cover} alt="" width={ed.coverWidth} height={ed.coverHeight} sizes="112px" loading="lazy" className="h-auto w-28 rounded-[3px] shadow-[0_16px_30px_-14px_rgba(24,40,72,0.55)]" />
              <p className={'text-[#182848] dark:text-white ' + type.button}>
                {guide.name}
                <span className={'mt-1 block text-[#182848]/70 dark:text-white/65 ' + type.small}>PDF · {guide.pages} páginas</span>
              </p>
            </div>
          </div>
          <GuideForm guideId={guide.id} id={FORM_ID} pdfFileName={ed.pdfFileName} />
        </div>
      </section>

      {/* ── LegalOps bridge ── */}
      <section className="pb-16 md:pb-24">
        <div className={wrap}>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B0D14] p-6 text-white ring-1 ring-white/0 dark:ring-white/10 sm:p-10 md:flex md:items-end md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <p className={'text-[#FFD23F] ' + type.eyebrow}>LegalOps</p>
              <p className={'mt-3 text-balance ' + type.h2}>{guide.bridge.title}</p>
              <p className={'mt-3 text-white/75 ' + type.lead}>{guide.bridge.text}</p>
            </div>
            <Link
              href="/legalops"
              className="mt-6 inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFD23F] px-7 text-[16px] font-semibold tracking-[-0.24px] text-[#182848] transition-colors hover:bg-white/90 md:mt-0 md:w-auto"
            >
              Conhecer o LegalOps<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
