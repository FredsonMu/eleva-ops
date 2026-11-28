import { CalendarCheck, ChevronDown, FileSpreadsheet, FolderOpen, GitBranch, ListChecks, ShieldCheck } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { GuideStickyBar } from '@/components/guides/GuideStickyBar';
import { type } from '@/components/guides/type';
import { DemoVideo } from './DemoVideo';
import { WaitlistForm } from './WaitlistForm';

// /legalops: the LegalOps waitlist. Same language as the guide pages (DM Sans, navy #182848,
// blue #3355FF, sky #88B8F0): a short hero, the product demo video, the problem in one line,
// what it does, the form on a navy panel and the FAQ. Phone first (visits come from Instagram).

const FORM_ID = 'waitlist';
const HERO_CTA_ID = 'waitlist-cta';

const FEATURES = [
  { icon: GitBranch, title: 'Processos e fases', text: 'Em que ponto está cada processo e qual é a próxima ação.' },
  { icon: ListChecks, title: 'Tarefas com responsável', text: 'O que está por fazer, em curso ou concluído, e com quem.' },
  { icon: CalendarCheck, title: 'Prazos com confirmação', text: 'A app conta o prazo; uma segunda pessoa confirma a data.' },
  { icon: FolderOpen, title: 'Clientes e documentos', text: 'A informação de cada processo num só lugar.' },
  { icon: ShieldCheck, title: 'Acessos por função', text: 'Sócio, advogado e assistente veem o que precisam.' },
  { icon: FileSpreadsheet, title: 'Importação de Excel', text: 'Traga os dados que já tem, sem começar do zero.' },
];

const FAQ = [
  { q: 'Quando fica disponível?', a: 'Estamos em desenvolvimento. Quem está na waitlist é avisado primeiro.' },
  { q: 'Quanto vai custar?', a: 'Os preços serão anunciados antes do lançamento.' },
  { q: 'Os dados do escritório ficam seguros?', a: 'O LegalOps está a ser desenvolvido de acordo com o RGPD, com acessos definidos por função para proteger a informação de cada processo.' },
  { q: 'Funciona para quem trabalha sozinho?', a: 'O LegalOps foi pensado para equipas a partir de 2 pessoas, onde é preciso coordenar trabalho.' },
];

const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-6';
const ink = 'text-[#182848] dark:text-white';
const muted = 'text-[#182848]/75 dark:text-white/70';
const accent = 'text-[#3355FF] dark:text-[#88B8F0]';

export function WaitlistLanding() {
  return (
    <PageShell footerCta={false} after={<GuideStickyBar heroCtaId={HERO_CTA_ID} formId={FORM_ID} label="Entrar na waitlist" />}>
      {/* ── Hero ── */}
      <section className="pt-[104px] pb-8 md:pt-36 md:pb-12">
        <div className={wrap + ' md:text-center'}>
          <p className={`${accent} ${type.eyebrow}`}>LegalOps · Em breve</p>
          <h1 className={`mx-auto mt-3 max-w-4xl text-balance ${ink} ${type.h1} lg:text-[56px] lg:leading-[60px] lg:tracking-[-1.68px]`}>
            Saiba o que cada pessoa da sua equipa está a fazer — sem ter de perguntar.
          </h1>
          <p className={`mx-auto mt-4 max-w-2xl text-pretty ${muted} ${type.lead}`}>
            A plataforma de gestão para escritórios de advogados: processos, tarefas, prazos e documentos num só sítio.
          </p>
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
            <a
              id={HERO_CTA_ID}
              href={'#' + FORM_ID}
              className={`inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#182848] px-8 text-white transition-colors hover:bg-[#101d36] dark:bg-white dark:text-[#182848] dark:hover:bg-white/90 ${type.button}`}
            >
              Entrar na waitlist
            </a>
          </div>
          <p className={`mt-3 text-center ${muted} ${type.small}`}>Para escritórios com equipas a partir de 2 pessoas.</p>
        </div>
      </section>

      {/* ── Demo video ── */}
      <section aria-label="Vídeo de apresentação do LegalOps" className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-5xl px-3 sm:px-5 md:px-6">
          <DemoVideo />
          <p className={`mt-3 text-center ${muted} ${type.small}`}>O LegalOps em 74 segundos.</p>
        </div>
      </section>

      {/* ── The problem, in one line ── */}
      <section className="border-t border-[#182848]/10 py-14 dark:border-white/10 md:py-20">
        <div className={wrap + ' grid gap-6 md:grid-cols-[1fr_1.1fr] md:gap-16'}>
          <p className={`text-[32px] font-semibold leading-[36px] tracking-[-0.96px] md:text-[44px] md:leading-[48px] md:tracking-[-1.32px] ${ink}`}>
            «Isto está com quem?»
          </p>
          <div className={`grid gap-4 ${muted} ${type.lead}`}>
            <p>Num escritório, a informação vive em e-mails, folhas de Excel, agendas pessoais e conversas de corredor. Quem coordena passa o dia a perguntar em que ponto estão as coisas.</p>
            <p>O LegalOps põe toda a equipa a trabalhar sobre a mesma informação, e dá ao sócio a visão de conjunto. Estamos a construí-lo com escritórios reais.</p>
          </div>
        </div>
      </section>

      {/* ── What it does ── */}
      <section aria-labelledby="funcionalidades" className="pb-14 md:pb-24">
        <div className={wrap}>
          <h2 id="funcionalidades" className={`${ink} ${type.h2}`}>O que vai poder fazer</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 border-t border-[#182848]/10 pt-5 dark:border-white/10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#182848] text-white dark:bg-white/10">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <h3 className={`${ink} ${type.h3}`}>{title}</h3>
                  <p className={`mt-1 ${muted} ${type.body}`}>{text}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Form, on a navy panel ── */}
      <section aria-labelledby="entrar" className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-6xl px-3 sm:px-5 md:px-6">
          <div className="grid gap-8 rounded-3xl bg-[#182848] px-5 py-8 text-white ring-1 ring-white/0 dark:ring-white/10 sm:px-8 md:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <p className={`text-[#88B8F0] ${type.eyebrow}`}>Waitlist</p>
              <h2 id="entrar" className={`mt-3 text-white ${type.h2}`}>Seja dos primeiros a experimentar.</h2>
              <ul className={`mt-6 grid gap-4 text-white/80 ${type.body}`}>
                <li className="border-t border-white/15 pt-4"><span className="font-semibold text-white">Waitlist do LegalOps.</span> Novidades do desenvolvimento e o aviso quando abrirmos.</li>
                <li className="border-t border-white/15 pt-4"><span className="font-semibold text-white">Newsletter ElevaOps</span> (opcional). Todas as semanas, ideias práticas de automação para escritórios.</li>
              </ul>
            </div>
            <WaitlistForm id={FORM_ID} />
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq" className="pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-3xl px-5 md:px-6">
          <h2 id="faq" className={`${ink} ${type.h2}`}>Perguntas frequentes</h2>
          <div className="mt-6 divide-y divide-[#182848]/10 border-y border-[#182848]/10 dark:divide-white/10 dark:border-white/10">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group">
                <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden ${ink} ${type.h3}`}>
                  {q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-[#182848]/50 transition-transform duration-200 group-open:rotate-180 dark:text-white/50" aria-hidden="true" />
                </summary>
                <p className={`pb-5 pr-9 ${muted} ${type.body}`}>{a}</p>
              </details>
            ))}
          </div>
          <p className={`mt-8 ${muted} ${type.small}`}>LegalOps é um produto ElevaOps.</p>
        </div>
      </section>
    </PageShell>
  );
}
