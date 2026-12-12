'use client';
import { useLanguage } from '@/lib/i18n';
import { Reveal } from './Reveal';

// /contact: the three steps after a message, with a progress line that fills in a loop.
const COPY = {
  en: {
    label: 'What happens next',
    steps: [
      { t: 'We reply by the next working day', d: 'Whoever reads your message is the person who will lead the conversation.' },
      { t: 'A diagnosis conversation', d: 'We learn how you work today and where a system would help most, with no commitment.' },
      { t: 'A proposal with a fixed price', d: 'You see what will be done, and for how much, before you decide.' },
    ],
  },
  pt: {
    label: 'O que acontece a seguir',
    steps: [
      { t: 'Respondemos no próximo dia útil', d: 'Quem lê a sua mensagem é quem vai conduzir a conversa.' },
      { t: 'Uma conversa de diagnóstico', d: 'Percebemos como trabalha hoje e onde um sistema ajudaria mais, sem compromisso.' },
      { t: 'Uma proposta com preço fechado', d: 'Vê o que vai ser feito, e por quanto, antes de decidir.' },
    ],
  },
} as const;

export function ContactNext() {
  const { language } = useLanguage();
  const c = COPY[language === 'pt' ? 'pt' : 'en'];
  return (
    <section className="pb-6 md:pb-10">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <Reveal y={24}>
          <span className="block text-center text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{c.label}</span>
          <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.steps.map((s, i) => (
              <li key={s.t}>
                <span className="block h-[2px] w-full overflow-hidden rounded-full bg-[#182848]/[0.08] dark:bg-white/10">
                  <span className="loop pth-meter block h-full w-full rounded-full bg-[#3355FF]" style={{ animationDelay: `${i * 0.6}s` }}></span>
                </span>
                <span className="mt-4 block text-[11px] font-semibold uppercase tracking-widest text-[#182848]/68 dark:text-white/62">0{i + 1}</span>
                <p className="mt-1.5 text-lg font-semibold tracking-tight text-[#182848] dark:text-white">{s.t}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#182848]/68 dark:text-white/60">{s.d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
