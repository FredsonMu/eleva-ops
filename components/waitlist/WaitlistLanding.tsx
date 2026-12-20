import { Plus } from 'lucide-react';
import { GridLines, PixelField } from '@/components/Deco';
import { PageShell } from '@/components/PageShell';
import { Reveal } from '@/components/Reveal';
import { GuideStickyBar } from '@/components/guides/GuideStickyBar';
import { type } from '@/components/guides/type';
import { DemoVideo } from './DemoVideo';
import { WaitlistForm } from './WaitlistForm';

// /legalops: the LegalOps waitlist, in the site's own design: flat grey page, the demo video on a
// blue panel, the problem on yellow, white feature cards marked by a row of small squares (no
// icons), the form on blue and the FAQ as white cards. Phone first (visits come from Instagram).

const FORM_ID = 'waitlist';
const HERO_CTA_ID = 'waitlist-cta';

const FEATURES = [
  { title: 'Processos e fases', text: 'Em que ponto está cada processo e qual é a próxima ação.' },
  { title: 'Tarefas com responsável', text: 'O que está por fazer, em curso ou concluído, e com quem.' },
  { title: 'Prazos com confirmação', text: 'A app conta o prazo; uma segunda pessoa confirma a data.' },
  { title: 'Clientes e documentos', text: 'A informação de cada processo num só lugar.' },
  { title: 'Acessos por função', text: 'Sócio, advogado e assistente veem o que precisam.' },
  { title: 'Importação de Excel', text: 'Traga os dados que já tem, sem começar do zero.' },
];

const FAQ = [
  { q: 'Quando fica disponível?', a: 'Estamos em desenvolvimento. Quem está na waitlist é avisado primeiro.' },
  { q: 'Quanto vai custar?', a: 'Os preços serão anunciados antes do lançamento.' },
  { q: 'Os dados do escritório ficam seguros?', a: 'O LegalOps está a ser desenvolvido de acordo com o RGPD, com acessos definidos por função para proteger a informação de cada processo.' },
  { q: 'Funciona para quem trabalha sozinho?', a: 'O LegalOps foi pensado para equipas a partir de 2 pessoas, onde é preciso coordenar trabalho.' },
];

const SQUARES = ['#3355FF', '#FFD23F', '#88B8F0'];

const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-6';
const ink = 'text-[#182848] dark:text-white';
const muted = 'text-[#182848]/75 dark:text-white/70';
const accent = 'text-[#3355FF] dark:text-[#88B8F0]';

export function WaitlistLanding() {
  return (
    <PageShell footerCta={false} after={<GuideStickyBar heroCtaId={HERO_CTA_ID} formId={FORM_ID} label="Entrar na waitlist" />}>
      {/* ── Hero ── */}
      <section className="relative overflow-x-clip pt-28 pb-10 md:pt-36 md:pb-14">
        <PixelField tone="yellow" corner="tr" className="right-0 top-0 h-28 w-44 md:h-52 md:w-80" />
        <div className={wrap + ' relative z-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16'}>
          <div>
            <p className={`hero-rise ${accent} ${type.eyebrow}`}>LegalOps · Em breve</p>
            <h1 className={`hero-rise mt-4 text-balance ${ink} ${type.h1} lg:text-[56px] lg:leading-[60px] lg:tracking-[-1.68px]`} style={{ animationDelay: '80ms' }}>
              Saiba o que cada pessoa da sua equipa está a fazer — sem ter de perguntar.
            </h1>
          </div>
          <div className="hero-rise" style={{ animationDelay: '160ms' }}>
            <p className={`text-pretty ${muted} ${type.lead}`}>
              A plataforma de gestão para escritórios de advogados: processos, tarefas, prazos e documentos num só sítio.
            </p>
            <a
              id={HERO_CTA_ID}
              href={'#' + FORM_ID}
              className={`mt-6 flex min-h-[52px] items-center justify-center rounded-full bg-[#3355FF] sm:w-fit lg:w-full px-8 text-white transition-colors hover:bg-[#2443E6] ${type.button}`}
            >
              Entrar na waitlist
            </a>
            <p className={`mt-3 text-center sm:text-left ${muted} ${type.small}`}>Para escritórios com equipas a partir de 2 pessoas.</p>
          </div>
        </div>
      </section>

      {/* ── Demo video, on blue ── */}
      <section aria-label="Vídeo de apresentação do LegalOps" className="pb-6">
        <div className={wrap}>
          <div className="relative overflow-hidden rounded-3xl bg-[#3355FF] p-3 sm:p-6 md:px-16 md:pt-14 md:pb-8">
            <GridLines tone="white" fade="top" />
            <div className="relative mx-auto max-w-4xl">
              <DemoVideo />
              <p className={`mt-4 pb-1 text-center text-white/90 ${type.small}`}>O LegalOps em 74 segundos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── The problem, on yellow ── */}
      <section className="pb-16 md:pb-24">
        <div className={wrap}>
          <Reveal y={24} className="grid gap-6 rounded-3xl bg-[#FFD23F] px-6 py-9 text-[#182848] md:grid-cols-[1fr_1.1fr] md:gap-14 md:p-14">
            <p className="text-balance text-[32px] font-semibold leading-[36px] tracking-[-0.96px] md:text-[44px] md:leading-[48px] md:tracking-[-1.32px]">
              «Isto está com quem?»
            </p>
            <div className={`grid gap-4 ${type.lead}`}>
              <p>Num escritório, a informação vive em e-mails, folhas de Excel, agendas pessoais e conversas de corredor. Quem coordena passa o dia a perguntar em que ponto estão as coisas.</p>
              <p>O LegalOps põe toda a equipa a trabalhar sobre a mesma informação, e dá ao sócio a visão de conjunto. Está em desenvolvimento, e quem entra na waitlist é o primeiro a saber quando abrir.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── What it does ── */}
      <section aria-labelledby="funcionalidades" className="pb-16 md:pb-24">
        <div className={wrap}>
          <h2 id="funcionalidades" className={`${ink} ${type.h2}`}>O que vai poder fazer</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {FEATURES.map(({ title, text }, i) => (
              <li key={title} className="rounded-3xl bg-white p-6 dark:bg-white/[0.05] md:p-7">
                {/* one square lights up per card, so the row reads as a sequence */}
                <span className="flex gap-1" aria-hidden="true">
                  {FEATURES.map((f, k) => (
                    <span key={f.title} className="h-2.5 w-2.5 rounded-[2px] bg-[#182848]/10 dark:bg-white/15" style={k === i ? { backgroundColor: SQUARES[i % 3] } : undefined}></span>
                  ))}
                </span>
                <h3 className={`mt-8 ${ink} ${type.h3}`}>{title}</h3>
                <p className={`mt-1 ${muted} ${type.body}`}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Form, on blue ── */}
      <section aria-labelledby="entrar" className="pb-16 md:pb-24">
        <div className="mx-auto w-full max-w-6xl px-3 sm:px-5 md:px-6">
          <div className="relative grid gap-8 overflow-hidden rounded-3xl bg-[#3355FF] px-3 py-8 text-white sm:px-8 md:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <PixelField tone="white" corner="bl" className="bottom-0 left-0 hidden h-40 w-64 opacity-40 lg:block" />
            <div className="relative px-2 sm:px-0">
              <p className={`text-[#FFD23F] ${type.eyebrow}`}>Waitlist</p>
              <h2 id="entrar" className={`mt-3 text-white ${type.h2}`}>Seja dos primeiros a experimentar.</h2>
              <ul className={`mt-6 grid gap-4 text-white/90 ${type.body}`}>
                <li className="border-t border-white/25 pt-4"><span className="font-semibold text-white">Waitlist do LegalOps.</span> Novidades do desenvolvimento e o aviso quando abrirmos.</li>
                <li className="border-t border-white/25 pt-4"><span className="font-semibold text-white">Newsletter ElevaOps</span> (opcional). Todas as semanas, ideias práticas de automação para escritórios.</li>
              </ul>
            </div>
            <div className="relative min-w-0">
              <WaitlistForm id={FORM_ID} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq" className="pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-3xl px-5 md:px-6">
          <h2 id="faq" className={`md:text-center ${ink} ${type.h2}`}>Perguntas frequentes</h2>
          <div className="mt-8 flex flex-col gap-2.5">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl bg-white open:border-l-4 open:border-[#FFD23F] dark:bg-white/[0.05]">
                <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 md:px-6 [&::-webkit-details-marker]:hidden ${ink} ${type.h3}`}>
                  {q}
                  <Plus className="h-5 w-5 shrink-0 text-[#182848]/68 transition-transform duration-300 group-open:rotate-45 dark:text-white/62" aria-hidden="true" />
                </summary>
                <p className={`px-5 pb-5 md:px-6 ${muted} ${type.body}`}>{a}</p>
              </details>
            ))}
          </div>
          <p className={`mt-8 md:text-center ${muted} ${type.small}`}>LegalOps é um produto ElevaOps.</p>
        </div>
      </section>
    </PageShell>
  );
}
