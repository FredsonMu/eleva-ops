'use client';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

// "How it works" for one solution, without icons: three columns on a white card, each with a
// large number and a row of small squares that goes from scattered (before) to aligned (the
// system) to complete (after). The squares fill in once when the card comes into view.
// Stacked on phones, three columns from md.

const SQUARES = 10;
// which squares are lit in each stage: scattered → half aligned → all
const LIT = [
  [0, 3, 4, 8],
  [0, 1, 2, 3, 4, 5],
  Array.from({ length: SQUARES }, (_, i) => i),
];
const COLOR = ['#FFD23F', '#3355FF', '#3355FF'];

export function HowItWorks({ title, stages, steps }: { title: string; stages: readonly string[]; steps: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const show = inView || !!reduced;

  return (
    <div ref={ref} className="rounded-3xl bg-white p-6 dark:bg-white/[0.05] md:p-8">
      <p className="text-[14px] font-medium uppercase tracking-[0.02em] text-[#3355FF] dark:text-[#88B8F0]">{title}</p>
      <ol className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#182848]/10 dark:md:divide-white/10">
        {steps.map((step, k) => (
          <li key={step} className="md:px-8 md:first:pl-0 md:last:pr-0">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[40px] font-bold leading-none tracking-tight text-[#182848] dark:text-white">0{k + 1}</span>
              <span className="text-[14px] font-medium text-[#182848]/65 dark:text-white/60">{stages[k]}</span>
            </div>
            <div className="mt-4 flex gap-1" aria-hidden="true">
              {Array.from({ length: SQUARES }, (_, i) => {
                const lit = LIT[k].includes(i);
                return (
                  <motion.span
                    key={i}
                    className="h-2.5 flex-1 rounded-[2px]"
                    initial={false}
                    animate={{ backgroundColor: show && lit ? COLOR[k] : 'rgba(24,40,72,0.08)' }}
                    transition={{ duration: 0.3, delay: reduced ? 0 : 0.2 + k * 0.35 + i * 0.04 }}
                  />
                );
              })}
            </div>
            <p className="mt-4 text-[17px] leading-[26px] text-[#182848] dark:text-white text-pretty">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
