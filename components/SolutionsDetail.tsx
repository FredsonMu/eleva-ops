'use client';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { Reveal } from './Reveal';
import { tileBar, tileWindow } from './FeatureTile';
import { ExcelIcon, GmailIcon, SheetsIcon, WhatsAppIcon } from './BrandIcons';
import { PREFILL_KEY } from '@/lib/contact';
import { ToolLogos } from './ToolLogos';

// /solutions: one row per service — why it exists, what we build, when it fits — next to a
// larger looping product moment. Loops reuse the CSS in globals.css (`.loop`, `.svc-*`,
// `.pth-*`, `.sol-*`), run once the row is in view and rest on their final frame without motion.

type Lang = 'en' | 'pt';

const COPY = {
  en: {
    how: 'How it works',
    stages: ['Input', 'Process', 'Result'],
    steps: [
      ['Something happens (a form, an email, a payment)', 'The workflow runs the agreed steps', 'People only approve what needs a decision'],
      ['We map the information you use today', 'One shared place replaces scattered files', 'Each person sees what they need, up to date'],
      ['A client asks a question', 'The agent answers from your own information', 'It books or hands over to your team'],
    ],
    why: 'Why it exists',
    build: 'What we build',
    fit: 'A good fit if',
    services: [
      {
        id: 'automation', tag: 'Automation', title: 'Processes that run without manual steps.',
        why: 'Copying data and sending the same emails eats hours and causes mistakes. A system can do it reliably.',
        build: ['Connections between the tools you already use', 'Rules, reminders and approvals where a person decides', 'Clear logs of what ran and when'],
        fit: 'your team repeats the same steps every week or things fall between tools.',
      },
      {
        id: 'platforms', tag: 'Internal platforms', title: 'One place for clients, projects and team.',
        why: 'When information lives in spreadsheets and chats, nobody has the full picture.',
        build: ['Client portals and dashboards made for your process', 'One shared record per client, project or order', 'Roles and permissions for each person'],
        fit: 'you manage your operation in spreadsheets, or software you pay for doesn’t fit.',
      },
      {
        id: 'ai-agents', tag: 'AI Agents', title: 'An assistant that answers, prepares and books.',
        why: 'Your team loses focus answering the same questions. An agent handles the routine and hands over when it matters.',
        build: ['Assistants for your site, WhatsApp or email', 'Agents that qualify, book and prepare briefs', 'Human approval for anything sensitive'],
        fit: 'you get many similar questions or your team spends time preparing routine work.',
      },
    ],
    toolsTitle: 'We connect the tools you already use.',
    toolsLead: 'We build around what already works in your business. If a tool has an API, we can integrate it.',
    tools: 'Some of the tools we work with',
    cta: 'Not sure which one you need?', ctaBtn: 'Book a free diagnosis',
    talk: 'Talk to us about this', interest: 'I’m interested in: ',
    scene: {
      enquiry: 'New enquiry · Brightwell Clinic', crm: 'Added to CRM', book: 'Book a call', name: 'Name', email: 'Email',
      flow: ['Form received', 'Client created in CRM', 'Contract sent for signature', 'Invoice issued', 'Team notified'],
      nav: ['Clients', 'Projects', 'Invoices'], views: [['Brightwell Clinic', 'Cedar Marketing', 'Lumen Studio'], ['Process map', 'Client portal', 'Onboarding flow'], ['#2026-041 · Paid', '#2026-042 · Sent', '#2026-043 · Draft']],
      q: 'Hi! Can I book a consultation for Friday?', a: 'Of course. I have 10:00 or 15:00 free. Which works for you?', booked: 'Booked · Fri 10:00',
      log: 'Agent activity', steps: ['Checked the calendar', 'Created the booking', 'Sent confirmation', 'Briefed the team'],
    },
  },
  pt: {
    how: 'Como funciona',
    stages: ['Entrada', 'Processo', 'Resultado'],
    steps: [
      ['Algo acontece (um formulário, um email, um pagamento)', 'O fluxo corre os passos acordados', 'As pessoas só aprovam o que exige decisão'],
      ['Mapeamos a informação que usa hoje', 'Um lugar partilhado substitui ficheiros soltos', 'Cada pessoa vê o que precisa, sempre atualizado'],
      ['Um cliente faz uma pergunta', 'O agente responde com a informação da sua empresa', 'Marca ou passa à sua equipa'],
    ],
    why: 'Porque existe',
    build: 'O que construímos',
    fit: 'Faz sentido se',
    services: [
      {
        id: 'automation', tag: 'Automação', title: 'Processos que correm sem passos manuais.',
        why: 'Copiar dados e enviar os mesmos emails consome horas e gera erros. Um sistema faz isso com fiabilidade.',
        build: ['Ligações entre as ferramentas que já usa', 'Regras, lembretes e aprovações onde uma pessoa decide', 'Registos claros do que correu e quando'],
        fit: 'a sua equipa repete os mesmos passos todas as semanas ou há coisas que se perdem entre ferramentas.',
      },
      {
        id: 'platforms', tag: 'Plataformas internas', title: 'Um só lugar para clientes, projetos e equipa.',
        why: 'Quando a informação vive em folhas de cálculo e conversas, ninguém tem a visão completa.',
        build: ['Portais de clientes e painéis feitos para o seu processo', 'Um registo partilhado por cliente, projeto ou encomenda', 'Perfis e permissões para cada pessoa'],
        fit: 'gere a operação em folhas de cálculo, ou o software que paga não encaixa.',
      },
      {
        id: 'ai-agents', tag: 'Agentes de IA', title: 'Um assistente que responde, prepara e marca.',
        why: 'A equipa perde foco a responder às mesmas perguntas. Um agente trata da rotina e passa a uma pessoa quando importa.',
        build: ['Assistentes para o site, WhatsApp ou email', 'Agentes que qualificam, marcam e preparam resumos', 'Aprovação humana para tudo o que é sensível'],
        fit: 'recebe muitas perguntas parecidas ou a equipa perde tempo a preparar trabalho rotineiro.',
      },
    ],
    toolsTitle: 'Ligamos as ferramentas que já usa.',
    toolsLead: 'Construímos à volta do que já funciona na sua empresa. Se uma ferramenta tem API, conseguimos integrá-la.',
    tools: 'Algumas das ferramentas com que trabalhamos',
    cta: 'Não sabe qual precisa?', ctaBtn: 'Agendar diagnóstico gratuito',
    talk: 'Falar sobre esta solução', interest: 'Tenho interesse em: ',
    scene: {
      enquiry: 'Novo pedido · Clínica Brightwell', crm: 'Adicionado ao CRM', book: 'Marcar chamada', name: 'Nome', email: 'Email',
      flow: ['Formulário recebido', 'Cliente criado no CRM', 'Contrato enviado para assinatura', 'Fatura emitida', 'Equipa notificada'],
      nav: ['Clientes', 'Projetos', 'Faturas'], views: [['Clínica Brightwell', 'Cedar Marketing', 'Lumen Studio'], ['Mapa de processos', 'Portal de clientes', 'Fluxo de integração'], ['#2026-041 · Paga', '#2026-042 · Enviada', '#2026-043 · Rascunho']],
      q: 'Olá! Posso marcar uma consulta para sexta?', a: 'Claro. Tenho as 10:00 ou as 15:00 livres. Qual prefere?', booked: 'Marcado · Sex 10:00',
      log: 'Atividade do agente', steps: ['Consultou o calendário', 'Criou a marcação', 'Enviou a confirmação', 'Informou a equipa'],
    },
  },
} as const;

type Scene = (typeof COPY)[Lang]['scene'];

function AutomationScene({ s }: { s: Scene }) {
  return (
    <div className="my-auto flex w-[86%] max-w-[420px] items-center gap-4">
      <div className="hidden sm:flex flex-col gap-2" aria-hidden="true">
        {[WhatsAppIcon, GmailIcon, SheetsIcon, ExcelIcon].map((Icon, i) => (
          <span key={i} className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#16203F] shadow-sm"><Icon className="h-4 w-4" /></span>
        ))}
      </div>
      <div className={`${tileWindow} flex-1 px-4 py-3`}>
        {s.flow.map((step, i) => (
          <div key={step} className="svc-step relative flex items-center gap-3 py-2" style={{ animationDelay: `${i * 0.5}s` }}>
            {i < s.flow.length - 1 && <span className="absolute left-[8px] top-[26px] h-[calc(100%-14px)] w-px bg-black/10 dark:bg-white/15"></span>}
            <span className="svc-step-dot flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border-2">
              <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />
            </span>
            <span className="svc-step-label flex-1 text-[12px] font-semibold">{step}</span>
            <span className="text-[10px] tabular-nums text-[#182848]/68 dark:text-white/62">09:{14 + i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlatformScene({ s }: { s: Scene }) {
  return (
    <div className={`${tileWindow} w-[88%] max-w-[440px] translate-y-6 overflow-hidden`}>
      <div className="flex">
        <div className="relative w-[34%] border-r border-black/[0.06] dark:border-white/10 p-2 pb-12">
          <span className="loop sol-tab absolute inset-x-2 top-2 h-8 rounded-md bg-[#3355FF]/10"></span>
          {s.nav.map(n => (
            <span key={n} className="relative flex h-8 items-center px-2 text-[11px] font-semibold text-[#182848]/76 dark:text-white/75">{n}</span>
          ))}
          <span className={`${tileBar} relative mx-2 mt-3 block h-2 w-2/3 opacity-60`}></span>
        </div>
        <div className="grid flex-1 p-3">
          {s.views.map((rows, v) => (
            <div key={v} className="loop sol-view [grid-area:1/1]" style={{ animationDelay: `${[0, -4, -2][v]}s` }}>
              <span className="text-[11px] font-semibold text-[#182848] dark:text-white">{s.nav[v]}</span>
              {rows.map(r => (
                <div key={r} className="mt-2 flex items-center gap-2 rounded-md bg-[#182848]/[0.05] dark:bg-white/[0.05] px-2 py-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${v === 2 ? 'bg-[#febc2e]' : 'bg-[#28c840]'}`}></span>
                  <span className="truncate text-[10px] font-medium text-[#182848]/76 dark:text-white/75">{r}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgentScene({ s }: { s: Scene }) {
  return (
    <div className="my-auto grid w-[90%] max-w-[460px] grid-cols-1 sm:grid-cols-[1.25fr_1fr] gap-3">
      <div className="flex flex-col gap-2">
        <span className="svc-msg self-start rounded-2xl rounded-bl-md border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#16203F] px-3 py-2 text-[11px] text-[#182848] dark:text-white shadow-sm">{s.q}</span>
        <span className="grid justify-items-end self-end">
          <span className="svc-typing [grid-area:1/1] flex h-fit w-fit gap-1 self-start rounded-2xl rounded-br-md bg-[#3355FF] px-3 py-2.5">
            {[0, 1, 2].map(i => <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/80"></span>)}
          </span>
          <span className="svc-reply [grid-area:1/1] rounded-2xl rounded-br-md bg-[#3355FF] px-3 py-2 text-[11px] text-white shadow-sm">{s.a}</span>
        </span>
        <span className="svc-chip flex items-center gap-1.5 self-end rounded-full border border-[#28c840]/30 bg-[#28c840]/10 px-2.5 py-1 text-[10px] font-semibold text-[#1a9e33] dark:text-[#5fe07a]">
          <Check className="h-3 w-3" strokeWidth={3} />{s.booked}
        </span>
      </div>
      <div className={`${tileWindow} hidden sm:block px-3 py-2.5`}>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#182848]/68 dark:text-white/62">{s.log}</span>
        {s.steps.map((st, i) => (
          <span key={st} className="mt-2 flex items-center gap-1.5">
            <span className="loop pth-tick flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#3355FF]" style={{ animationDelay: `${0.9 + i * 0.35}s` }}>
              <Check className="h-2 w-2 text-white" strokeWidth={4} />
            </span>
            <span className="text-[10px] font-medium text-[#182848]/76 dark:text-white/75">{st}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const SCENES = [AutomationScene, PlatformScene, AgentScene];

// The scenes and their copy are also used by the /solutions hero (components/hero/SolutionsHero.tsx).
export { COPY as SOLUTIONS_COPY, SCENES as SOLUTION_SCENES };

export function SolutionsDetail() {
  const { language } = useLanguage();
  const lang: Lang = language === 'pt' ? 'pt' : 'en';
  const c = COPY[lang];

  return (
    <>
      {/* the hero's floating chips link to each section below */}
      <div className="max-w-6xl mx-auto px-5 md:px-6 py-20 md:py-28 flex flex-col gap-16 md:gap-24">
        {c.services.map((sv, i) => {
          const Scene = SCENES[i];
          return (
            <section key={sv.id} id={sv.id} className="scroll-mt-28">
              <Reveal y={32} duration={0.8} className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">
                <figure className={`relative flex h-72 sm:h-80 md:h-[24rem] items-end justify-center overflow-hidden rounded-3xl ${i % 2 ? 'bg-[#FFD23F]' : 'bg-[#DDE3FF] dark:bg-[#3355FF]/25'} ${i % 2 ? 'lg:order-2' : ''}`} aria-hidden="true">
                  <Scene s={c.scene} />
                </figure>
                <div className={`max-w-xl ${i % 2 ? 'lg:order-1' : ''}`}>
                  <span className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">0{i + 1} · {sv.tag}</span>
                  <h2 className="mt-3 font-sans text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight font-semibold text-[#182848] dark:text-white text-balance">{sv.title}</h2>
                  <p className="mt-4 text-base md:text-[17px] leading-relaxed text-[#182848]/76 dark:text-white/65 text-pretty">{sv.why}</p>
                  <ul className="mt-6 flex flex-col border-t border-black/[0.08] dark:border-white/10">
                    {sv.build.map(b => (
                      <li key={b} className="border-b border-black/[0.08] dark:border-white/10 py-2.5 text-[15px] leading-snug text-[#182848] dark:text-white/90">{b}</li>
                    ))}
                  </ul>
                  <p className="mt-6 border-l-2 border-[#3355FF] pl-4 text-[14px] leading-relaxed text-[#182848]/68 dark:text-white/65">
                    <span className="font-semibold text-brand">{c.fit}</span> {sv.fit}
                  </p>
                  {/* ask at the moment of interest; the contact form opens with the service filled in */}
                  <Link
                    href="/contact"
                    onClick={() => { try { sessionStorage.setItem(PREFILL_KEY, `${c.interest}${sv.tag}. `); } catch { /* storage blocked */ } }}
                    className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] px-5 text-[14px] font-semibold text-[#182848] dark:text-white transition-colors hover:bg-white dark:hover:bg-white/10"
                  >
                    {c.talk}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
              {/* how it works: one quiet card, input → process → result, split by hairlines */}
              <Reveal y={20} className="mt-8 md:mt-10">
                <div className="overflow-hidden rounded-2xl bg-white/70 dark:bg-white/[0.03] ring-1 ring-black/[0.07] dark:ring-white/10">
                  <p className="border-b border-black/[0.06] dark:border-white/10 px-5 py-3 text-[13px] font-semibold text-[#182848] dark:text-white">{c.how}</p>
                  <ol className="grid grid-cols-1 divide-y divide-black/[0.06] dark:divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {c.steps[i].map((st, k) => (
                      <li key={st} className="relative px-5 py-4 sm:py-5">
                        <span className="text-[12px] font-medium text-[#182848]/68 dark:text-white/62">{c.stages[k]}</span>
                        <p className="mt-1 text-[15px] leading-snug text-[#182848] dark:text-white/90">{st}</p>
                        {k < 2 && (
                          <span className="absolute -bottom-3 left-5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-[#111B33] ring-1 ring-black/[0.08] dark:ring-white/15 sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2 sm:-translate-y-1/2" aria-hidden="true">
                            <ArrowRight className="h-3 w-3 rotate-90 text-[#182848]/68 dark:text-white/62 sm:rotate-0" />
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      {/* tools we connect */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          <Reveal y={28} className="rounded-3xl bg-[#DDE3FF] dark:bg-[#3355FF]/25 px-6 py-12 md:px-14 md:py-16 text-center">
            <h2 className="mx-auto max-w-2xl font-sans text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.2] tracking-tight font-semibold text-[#182848] dark:text-white text-balance">{c.toolsTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#182848]/68 dark:text-white/62">{c.toolsLead}</p>
            <ToolLogos label={c.tools} className="mt-10" />
            <div className="mt-10 flex flex-col items-center gap-3">
              <span className="text-[15px] text-[#182848]/68 dark:text-white/62">{c.cta}</span>
              <Link href="/contact" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#3355FF] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#2443E6]">
                {c.ctaBtn}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
