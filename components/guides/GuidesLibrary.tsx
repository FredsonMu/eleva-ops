'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { type } from './type';
import { GridLines } from '../Deco';
import { GUIDE_CATEGORIES, GUIDE_ORDER, GUIDE_PAGES, guideEdition, type GuideCategory } from '@/lib/guide-pages';

// /guides as a library, in the site's own language: a split opening (copy on the left, the covers
// fanned out on a yellow panel with a fine grid on the right), category chips that filter with a
// smooth re-layout (motion), and one card per guide whose cover sits on a blue or yellow panel.
// The cards come from GUIDE_PAGES (lib/guide-pages.ts): a new guide there shows up here.

const PANELS = ['bg-[#3355FF]', 'bg-[#FFD23F]'];

export function GuidesLibrary() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState<GuideCategory | 'todos'>('todos');
  const all = GUIDE_ORDER.map(id => GUIDE_PAGES[id]);
  const guides = all.filter(g => category === 'todos' || g.category === category);
  const fan = all.slice(0, 3).map(g => guideEdition(g.id));

  return (
    <>
      <section className="pt-[104px] pb-10 md:pt-36 md:pb-16">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className={'text-[#3355FF] dark:text-[#88B8F0] ' + type.eyebrow}>Guias gratuitos</p>
            <h1 className={'mt-3 max-w-3xl text-[#182848] dark:text-white text-balance ' + type.h1Library}>
              Guias práticos para escritórios de advogados
            </h1>
            <p className={'mt-5 max-w-xl text-[#182848]/75 dark:text-white/70 ' + type.leadLibrary}>
              Escritos a partir do que vemos nos escritórios, com fontes verificadas e modelos prontos a usar. Chegam ao seu email em PDF.
            </p>
          </div>

          {/* covers fanned out on a yellow panel */}
          <div className="relative flex h-64 items-end justify-center overflow-hidden rounded-3xl bg-[#FFD23F] sm:h-72 md:h-80" aria-hidden="true">
            <GridLines tone="navy" fade="center" cell={24} />
            {fan.map((ed, i) => {
              const spread = fan.length === 1 ? [0] : fan.length === 2 ? [-1, 1] : [-1, 0, 1];
              const d = spread[i];
              return (
                <motion.div
                  key={ed.path}
                  initial={reduced ? false : { y: 80, opacity: 0, rotate: 0 }}
                  animate={{ y: 0, opacity: 1, rotate: d * 7 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 20, delay: 0.25 + i * 0.12 }}
                  className="absolute bottom-[-12%] w-[34%] max-w-[170px] origin-bottom"
                  style={{ left: `calc(50% + ${d * 22}% - 17%)`, zIndex: 10 - Math.abs(d) }}
                >
                  <Image src={ed.cover} alt="" width={ed.coverWidth} height={ed.coverHeight} sizes="170px" priority={i === 0} className="h-auto w-full rounded-[4px] shadow-[0_24px_40px_-18px_rgba(24,40,72,0.6)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-6">
          <div role="group" aria-label="Filtrar por categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            {GUIDE_CATEGORIES.map(c => {
              const on = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCategory(c.id)}
                  className={`relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-medium tracking-[-0.14px] transition-colors ${on ? 'text-white' : 'bg-white text-[#182848]/80 hover:text-[#182848] dark:bg-white/[0.06] dark:text-white/70'}`}
                >
                  {on && <motion.span layoutId="guide-chip" className="absolute inset-0 rounded-full bg-[#3355FF]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="relative">{c.label}</span>
                </button>
              );
            })}
          </div>

          <motion.ul layout={!reduced} className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {guides.map((g, i) => {
                const ed = guideEdition(g.id);
                const blue = all.indexOf(g) % 2 === 0;
                return (
                  <motion.li
                    key={g.id}
                    layout={!reduced}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Link href={ed.path} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white dark:bg-white/[0.05]">
                      <div className={`relative flex aspect-[4/3] items-end justify-center overflow-hidden px-10 pt-8 ${PANELS[blue ? 0 : 1]}`}>
                        <GridLines tone={blue ? 'white' : 'navy'} fade="top" cell={22} />
                        <Image
                          src={ed.cover}
                          alt=""
                          width={ed.coverWidth}
                          height={ed.coverHeight}
                          sizes="(min-width: 1024px) 180px, 45vw"
                          priority={i === 0}
                          className="relative w-[48%] max-w-[190px] translate-y-6 -rotate-2 rounded-t-[4px] shadow-[0_24px_40px_-18px_rgba(0,20,80,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-3 group-hover:rotate-0 motion-reduce:transition-none"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className={'flex items-center gap-1.5 text-[#182848]/65 dark:text-white/60 ' + type.small}>
                          <FileText className="h-4 w-4" aria-hidden="true" />PDF · {g.pages} páginas
                        </p>
                        <h2 className={'mt-2 text-[#182848] dark:text-white ' + type.h3}>{g.name}</h2>
                        <p className={'mt-1.5 flex-1 text-[#182848]/70 dark:text-white/65 ' + type.body}>{g.description}</p>
                        <span className={'mt-4 inline-flex items-center gap-1.5 text-[#3355FF] dark:text-[#88B8F0] ' + type.button}>
                          Receber o guia<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>
    </>
  );
}
