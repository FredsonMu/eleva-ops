import { CATALOG, type GuideId } from './guide';

// The free-guide collection: everything that changes from one guide to the next (page copy, the
// /guides library card, previews). The PDF, cover and email texts stay in CATALOG (lib/guide.ts).
// To add a guide: an entry in CATALOG, an entry here and a page under app/ that renders
// <GuidePage guide={GUIDE_PAGES['...']} />.

export type GuideCategory = 'gestao' | 'ia';

export const GUIDE_CATEGORIES: { id: GuideCategory | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'gestao', label: 'Gestão do escritório' },
  { id: 'ia', label: 'Inteligência artificial' },
];

export type GuidePageData = {
  id: GuideId;
  category: GuideCategory;
  /** Short name used in the breadcrumb and the library card. */
  name: string;
  tags: string[];
  eyebrow: string;
  title: string;
  subtitle: string;
  /** One sentence above the cover, on the navy panel. */
  promise: string;
  meta: string;
  outcomes: string[];
  previews: { src: string; alt: string; width: number; height: number }[];
  bridge: { title: string; text: string };
  /** One line for the /guides card. */
  description: string;
  /** Number of pages, shown next to the form. */
  pages: number;
};

export const GUIDE_PAGES: Record<GuideId, GuidePageData> = {
  'gestao-juridica': {
    id: 'gestao-juridica',
    category: 'gestao',
    name: 'Gestão Jurídica Digital',
    tags: ['Gestão do escritório', 'Para sócios e gestores'],
    eyebrow: 'Guia gratuito · Gestão Jurídica Digital',
    title: 'Para que o seu escritório não dependa da memória de ninguém.',
    subtitle: 'Um guia para sócios e gestores: cinco pilares para organizar a equipa, os processos e os prazos, com modelos prontos a usar.',
    promise: 'O método, a autoavaliação e os modelos, num só guia.',
    meta: 'PDF · 15 páginas · Enviado para o seu email',
    outcomes: [
      'Saber em que fase está cada processo sem ter de perguntar.',
      'Definir um responsável para cada processo, tarefa e prazo.',
      'Aplicar um protocolo de prazos com dupla confirmação.',
      'Avaliar o escritório em 5 minutos com o Índice de Maturidade Digital.',
      'Usar modelos prontos: mapa de processos, protocolo de prazos, agenda da reunião semanal e nota de passagem.',
    ],
    previews: [
      { src: '/guides/gestao-juridica-digital-pilar.webp', alt: 'Página do pilar 1, Visibilidade', width: 700, height: 991 },
      { src: '/guides/gestao-juridica-digital-indice.webp', alt: 'Página do Índice de Maturidade Digital', width: 700, height: 991 },
      { src: '/guides/gestao-juridica-digital-modelos.webp', alt: 'Página dos modelos prontos a usar', width: 700, height: 991 },
    ],
    bridge: {
      title: 'Os cinco pilares, numa só plataforma.',
      text: 'Estamos a criar o LegalOps para pôr este método em prática no dia a dia do escritório.',
    },
    description: 'Cinco pilares para organizar a equipa, os processos e os prazos, com modelos prontos a usar.',
    pages: 15,
  },
  'ai-lawyers': {
    id: 'ai-lawyers',
    category: 'ia',
    name: 'IA para advogados',
    tags: ['Inteligência artificial', 'Para advogados'],
    eyebrow: 'Guia gratuito · Edição 01',
    title: 'IA para advogados',
    subtitle: '10 exemplos práticos para o trabalho à volta do processo: organizar informação, preparar trabalho e rever cada resultado.',
    promise: '10 exemplos práticos, com revisão do advogado em cada passo.',
    meta: 'PDF · 25 páginas · Enviado para o seu email',
    outcomes: [
      'Usar a IA para organizar apontamentos, cronologias e checklists.',
      'Testar cada exemplo com material fictício, sem dados de clientes.',
      'Saber o que rever antes de usar qualquer resultado.',
      'Proteger o segredo profissional e cumprir o RGPD ao usar IA.',
    ],
    previews: [
      { src: '/guides/ia-advogados-indice.webp', alt: 'Página do índice com os dez exemplos', width: 700, height: 990 },
      { src: '/guides/ia-advogados-exemplo.webp', alt: 'Página do exemplo 01, estruturar os apontamentos de uma consulta', width: 700, height: 990 },
      { src: '/guides/ia-advogados-aplicacao.webp', alt: 'Página com o resultado ilustrativo e a revisão do advogado', width: 700, height: 990 },
    ],
    bridge: {
      title: 'A IA ajuda a preparar o trabalho. O trabalho precisa de um sítio onde viver.',
      text: 'Estamos a criar o LegalOps: processos, tarefas, prazos e documentos do escritório num só sítio.',
    },
    description: '10 exemplos práticos para usar IA no trabalho à volta do processo, com revisão do advogado.',
    pages: 25,
  },
};

/** Library order: newest first. */
export const GUIDE_ORDER: GuideId[] = ['gestao-juridica', 'ai-lawyers'];

export const guideEdition = (id: GuideId) => CATALOG[id].editions.pt!;
