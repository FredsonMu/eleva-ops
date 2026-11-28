'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GUIDE_CATEGORIES, GUIDE_ORDER, GUIDE_PAGES, guideEdition, type GuideCategory } from '@/lib/guide-pages';

// /guides as a library: category chips that filter on the device, then one card per guide with
// the cover on the same navy panel as the guide pages, so the guides read as one collection.
// The cards come from GUIDE_PAGES (lib/guide-pages.ts): a new guide there shows up here.

export function GuidesLibrary() {
  const [category, setCategory] = useState<GuideCategory | 'todos'>('todos');
  const guides = GUIDE_ORDER.map(id => GUIDE_PAGES[id]).filter(g => category === 'todos' || g.category === category);

  return (
    <section className="pt-[88px] pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-6">
        <h1 className="max-w-3xl text-[clamp(1.9rem,6vw,3.2rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#182848] dark:text-white text-balance">
          Guias práticos para escritórios de advogados
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-[1.55] text-[#182848]/75 dark:text-white/70 md:text-[19px]">
          Guias gratuitos, com fontes verificadas e modelos prontos a usar.
        </p>

        <div role="group" aria-label="Filtrar por categoria" className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
          {GUIDE_CATEGORIES.map(c => {
            const on = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(c.id)}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-[15px] font-medium transition-colors ${on
                  ? 'border-[#182848] bg-[#182848] text-white dark:border-white dark:bg-white dark:text-[#182848]'
                  : 'border-[#182848]/15 text-[#182848]/75 hover:border-[#182848]/40 dark:border-white/15 dark:text-white/70 dark:hover:border-white/40'}`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => {
            const ed = guideEdition(g.id);
            return (
              <li key={g.id}>
                <Link href={ed.path} className="group flex h-full flex-col">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-[#182848] p-6 ring-1 ring-white/0 dark:ring-white/10">
                    <Image
                      src={ed.cover}
                      alt=""
                      width={ed.coverWidth}
                      height={ed.coverHeight}
                      sizes="(min-width: 1024px) 160px, 40vw"
                      priority={i === 0}
                      className="h-full w-auto rounded-[3px] border-l-[3px] border-black/25 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3355FF] dark:text-[#88B8F0]">Guia · PDF</p>
                  <h2 className="mt-1.5 text-[20px] font-semibold leading-snug tracking-tight text-[#182848] dark:text-white">{g.name}</h2>
                  <p className="mt-1.5 flex-1 text-[16px] leading-[1.5] text-[#182848]/70 dark:text-white/65">{g.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#3355FF] dark:text-[#88B8F0]">
                    Ver o guia<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
