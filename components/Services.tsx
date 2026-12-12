'use client';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from './Reveal';
import { FeatureTile as Tile, tileBar, tileWindow } from './FeatureTile';
import { useLanguage } from '@/lib/i18n';
import { BrandMark } from './BrandMark';
import { siGmail, siGoogledrive, siGooglesheets, siSlack, siStripe, siWhatsapp } from 'simple-icons';

// "What we do" as three quiet tiles: a small looping product moment in a soft panel, with the
// title and copy underneath. Loops are plain CSS (`.svc-*` in globals.css) and only run once
// the tile has scrolled into view; without motion each tile shows its finished state.

const win = tileWindow;
const bar = tileBar;

export function Services({ header = true, more = false }: { header?: boolean; more?: boolean } = {}) {
  const { t } = useLanguage();
  const title = (key: Parameters<typeof t>[0]) => `${t(key).replace(/\s*\n\s*/, ' ')}.`;

  return (
    <section id="servicos" className={`relative bg-transparent ${header ? 'pt-24 md:pt-32' : 'pt-10 md:pt-14'} pb-20 md:pb-28 overflow-hidden`}>
      <div className="w-full max-w-6xl mx-auto px-5 md:px-6">

        {/* Header */}
        {header && (
        <Reveal y={30} duration={0.7} className="mb-12 md:mb-20 flex flex-col items-center text-center">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight font-sans font-semibold text-[#182848] dark:text-white max-w-3xl text-balance">
            {t('serv.title')}
          </h2>
          <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[#182848]/68 dark:text-white/62 text-pretty">
            {t('serv.intro')}
          </p>
        </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12 md:gap-y-16">

          {/* 02 · Steps that run by themselves */}
          <Tile tone="yellow" id="automation" title={title('serv.2.title')} desc={t('serv.2.desc')} delay={0.1}>
            <div className={`${win} mb-auto mt-auto w-[78%] max-w-[320px] px-4 py-3`}>
              {(['serv.v2.s1', 'serv.v2.s2', 'serv.v2.s3', 'serv.v2.s4'] as const).map((k, i) => (
                <div key={k} className="svc-step relative flex items-center gap-3 py-2" style={{ animationDelay: `${i * 0.6}s` }}>
                  {i < 3 && <span className="absolute left-[8px] top-[26px] h-[calc(100%-14px)] w-px bg-black/10 dark:bg-white/15"></span>}
                  <span className="svc-step-dot flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border-2">
                    <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />
                  </span>
                  <BrandMark icon={[siGmail, siGooglesheets, siStripe, siSlack][i]} className="h-3.5 w-3.5" />
                  <span className="svc-step-label flex-1 text-[12px] font-semibold">{t(k)}</span>
                  <span className="text-[10px] tabular-nums text-[#182848]/68 dark:text-white/62">09:{14 + i}</span>
                </div>
              ))}
            </div>
          </Tile>

          {/* 03 · Scattered files land in one place */}
          <Tile tone="blue" id="platforms" title={title('serv.3.title')} desc={t('serv.3.desc')} delay={0}>
            <div className="absolute inset-x-0 top-6 flex justify-center gap-2">
              {(['clients.xlsx', 'contratos.pdf', 'pedidos.csv'] as const).map((f, i) => (
                <span key={f} className="svc-file inline-flex items-center gap-1 rounded-lg border border-black/[0.08] dark:border-white/10 bg-white dark:bg-[#16203F] px-2.5 py-1 text-[10px] font-semibold text-[#182848]/68 dark:text-white/60 shadow-sm" style={{ animationDelay: `${i * 0.2}s` }}><BrandMark icon={[siGooglesheets, siGoogledrive, siGmail][i]} className="h-3 w-3" />{f}</span>
              ))}
            </div>
            <div className={`${win} w-[82%] max-w-[360px] translate-y-6 overflow-hidden`}>
              <div className="flex">
                <div className="w-[26%] border-r border-black/[0.06] dark:border-white/10 p-3 pb-10">
                  <span className={`${bar} block h-2 w-3/4`}></span>
                  <span className="mt-3 block h-2 w-full rounded-full bg-[#3355FF]/30"></span>
                  <span className={`${bar} mt-3 block h-2 w-2/3`}></span>
                  <span className={`${bar} mt-3 block h-2 w-3/4`}></span>
                </div>
                <div className="flex-1 p-3">
                  <span className="text-[11px] font-semibold text-[#182848] dark:text-white">{t('serv.v3.title')}</span>
                  {['Brightwell Clinic', 'Cedar Marketing', 'Lumen Studio'].map((name, i) => (
                    <div key={name} className="svc-row mt-2 flex items-center gap-2 rounded-md px-1.5 py-1" style={{ animationDelay: `${i * 0.2}s` }}>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]"></span>
                      <span className="flex-1 truncate text-[10px] font-medium text-[#182848]/76 dark:text-white/70">{name}</span>
                      <span className="rounded-full bg-[#3355FF]/10 px-1.5 py-0.5 text-[9px] font-semibold text-brand">{t('serv.v1.active')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Tile>

          {/* 04 · An assistant that answers and books */}
          <Tile tone="sky" id="ai-agents" title={title('serv.4.title')} desc={t('serv.4.desc')} delay={0.1}>
            <div className="mb-auto mt-auto flex w-[80%] max-w-[330px] flex-col gap-2.5">
              <span className="flex items-center gap-1.5 self-start text-[10px] font-semibold text-[#182848]"><BrandMark icon={siWhatsapp} className="h-3.5 w-3.5" />WhatsApp</span>
              <span className="svc-msg self-start rounded-2xl rounded-bl-md border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#16203F] px-3.5 py-2 text-[12px] text-[#182848] dark:text-white shadow-sm">
                {t('serv.v4.q')}
              </span>
              <span className="grid justify-items-end self-end">
                <span className="svc-typing [grid-area:1/1] flex h-fit w-fit gap-1 self-start rounded-2xl rounded-br-md bg-[#3355FF] px-3 py-2.5">
                  {[0, 1, 2].map(i => <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/80"></span>)}
                </span>
                <span className="svc-reply [grid-area:1/1] rounded-2xl rounded-br-md bg-[#3355FF] px-3.5 py-2 text-[12px] text-white shadow-sm">
                  {t('serv.v4.a')}
                </span>
              </span>
              <span className="svc-chip flex items-center gap-1.5 self-end rounded-full border border-[#28c840]/30 bg-[#28c840]/10 px-2.5 py-1 text-[10px] font-semibold text-[#1a9e33] dark:text-[#5fe07a]">
                <Check className="h-3 w-3" strokeWidth={3} />
                {t('serv.v4.booked')}
              </span>
            </div>
          </Tile>

        </div>
        {more && (
          <div className="mt-12 md:mt-16 flex justify-center">
            <Link href="/solutions" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#3355FF] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#2443E6]">
              {t('serv.more')}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
