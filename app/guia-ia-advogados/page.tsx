import type { Metadata } from 'next';
import { BookOpenCheck, ShieldCheck } from 'lucide-react';
import { LanguageProvider } from '@/lib/i18n';
import { GUIDE_PAGES, guideEdition } from '@/lib/guide-pages';
import { GuidePage, GuideSection, guideBody } from '@/components/guides/GuidePage';
import { GuideFont } from '@/components/guides/GuideFont';
import { type } from '@/components/guides/type';

const guide = GUIDE_PAGES['ai-lawyers'];
const ed = guideEdition('ai-lawyers');
const title = 'IA para advogados: guia prático gratuito';
const description = '10 exemplos práticos para usar IA no trabalho à volta do processo, com material fictício, o pedido à IA e a revisão do advogado. Guia gratuito da ElevaOps.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ed.path },
  openGraph: {
    type: 'website',
    url: ed.path,
    siteName: 'ElevaOps',
    locale: 'pt_PT',
    title,
    description,
    images: [{ url: ed.ogImage, width: 1200, height: 630, alt: 'IA para advogados: guia prático gratuito da ElevaOps' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [ed.ogImage] },
};

const EXAMPLES = [
  { area: 'Consulta', title: 'Estruturar os apontamentos de uma consulta' },
  { area: 'Factos e documentos', title: 'Construir uma cronologia com origem verificável' },
  { area: 'Preparação', title: 'Preparar perguntas para a reunião com o cliente' },
  { area: 'Documentação', title: 'Criar uma checklist de documentos em falta' },
  { area: 'Leitura e síntese', title: 'Resumir um documento sem perder as ressalvas' },
  { area: 'Revisão', title: 'Comparar duas versões de uma cláusula' },
  { area: 'Comunicação', title: 'Preparar uma atualização clara para o cliente' },
  { area: 'Continuidade', title: 'Preparar uma nota de passagem para um colega' },
  { area: 'Pesquisa', title: 'Preparar a pesquisa jurídica e verificar as fontes' },
  { area: 'Organização', title: 'Transformar decisões validadas num plano de trabalho' },
];

const METHOD = [
  { step: 'Material fictício', text: 'Um caso inventado, para testar sem usar dados de clientes.' },
  { step: 'Pedido à IA', text: 'A instrução pronta a adaptar à ferramenta aprovada pelo escritório.' },
  { step: 'Resultado ilustrativo', text: 'O tipo de resposta a esperar, para comparar com a sua.' },
  { step: 'Revisão do advogado', text: 'O que confirmar antes de usar o resultado no trabalho.' },
];

const num = type.small + ' font-medium tabular-nums text-[#3355FF] dark:text-[#88B8F0]';

export default function GuiaIaAdvogadosPage() {
  return (
    <LanguageProvider initialLanguage="pt" scoped>
      <GuideFont>
      <GuidePage guide={guide}>
        <GuideSection id="exemplos" title="Dez tarefas delimitadas, da consulta à pesquisa jurídica." className="pt-0 md:pt-0">
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {EXAMPLES.map((ex, i) => (
              <li key={ex.title} className="flex gap-4 border-t border-[#182848]/10 py-4 dark:border-white/10">
                <span className={num}>{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className={'block text-[#182848]/70 dark:text-white/65 ' + type.small}>{ex.area}</span>
                  <span className={'mt-0.5 block text-[#182848] dark:text-white ' + type.h3}>{ex.title}</span>
                </span>
              </li>
            ))}
          </ol>
        </GuideSection>

        <GuideSection id="metodo" title="Para usar, não só para ler.">
          <p className={'mt-3 max-w-2xl ' + guideBody}>Cada exemplo está organizado em quatro partes.</p>
          <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m, i) => (
              <li key={m.step} className={'border-t-2 pt-4 ' + (i === 3 ? 'border-[#3355FF] dark:border-[#88B8F0]' : 'border-[#182848]/15 dark:border-white/15')}>
                <span className={num}>0{i + 1}</span>
                <h3 className={'mt-1 text-[#182848] dark:text-white ' + type.h3}>{m.step}</h3>
                <p className={'mt-1.5 ' + guideBody}>{m.text}</p>
              </li>
            ))}
          </ol>
        </GuideSection>

        <GuideSection>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex gap-4 rounded-2xl border border-[#182848]/10 p-5 dark:border-white/10 sm:p-6">
              <BookOpenCheck className="h-6 w-6 shrink-0 text-[#3355FF] dark:text-[#88B8F0]" aria-hidden="true" />
              <p className={guideBody}>
                <span className="font-semibold text-[#182848] dark:text-white">Baseado em investigação publicada.</span> O guia cita estudos sobre erros e limites dos modelos em trabalho jurídico (Journal of Legal Analysis, Minnesota Law Review, entre outros) e explica o que deve ficar sob controlo do advogado.
              </p>
            </div>
            <div className="flex gap-4 rounded-2xl border border-[#182848]/10 p-5 dark:border-white/10 sm:p-6">
              <ShieldCheck className="h-6 w-6 shrink-0 text-[#3355FF] dark:text-[#88B8F0]" aria-hidden="true" />
              <p className={guideBody}>
                <span className="font-semibold text-[#182848] dark:text-white">Todos os casos são fictícios.</span> Os exemplos são métodos de trabalho, não pareceres. A qualificação jurídica e a decisão final continuam sempre com o advogado.
              </p>
            </div>
          </div>
        </GuideSection>
      </GuidePage>
      </GuideFont>
    </LanguageProvider>
  );
}
