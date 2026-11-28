import type { Metadata } from 'next';
import { LanguageProvider } from '@/lib/i18n';
import { GUIDE_PAGES, guideEdition } from '@/lib/guide-pages';
import { GuidePage, GuideSection, guideBody } from '@/components/guides/GuidePage';
import { GuideFont } from '@/components/guides/GuideFont';
import { type } from '@/components/guides/type';

const guide = GUIDE_PAGES['gestao-juridica'];
const ed = guideEdition('gestao-juridica');
const title = 'Para que o seu escritório não dependa da memória de ninguém · Guia gratuito';
const description = 'Guia gratuito para sócios e gestores de escritórios de advogados: cinco pilares para organizar a equipa, os processos e os prazos, com modelos prontos a usar.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: ed.path },
  openGraph: {
    type: 'website',
    url: ed.path,
    siteName: 'ElevaOps',
    locale: 'pt_PT',
    title,
    description,
    images: [{ url: ed.ogImage, width: 1200, height: 630, alt: 'Gestão Jurídica Digital: guia gratuito da ElevaOps' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [ed.ogImage] },
};

const PILLARS = [
  { title: 'Visibilidade', text: 'Saber em que fase está cada processo e o que falta fazer, sem ter de perguntar.' },
  { title: 'Responsabilidade', text: 'Cada processo, tarefa e prazo com um responsável definido.' },
  { title: 'Controlo de prazos', text: 'Prazos num só sítio, confirmados por uma segunda pessoa.' },
  { title: 'Informação centralizada', text: 'Os documentos de cada processo num só lugar, com acessos por função.' },
  { title: 'Ritmo de gestão', text: 'Uma reunião semanal com agenda fixa e indicadores simples.' },
];

export default function GestaoJuridicaPage() {
  return (
    <LanguageProvider initialLanguage="pt" scoped>
      <GuideFont>
      <GuidePage guide={guide}>
        <GuideSection id="pilares" title="Os cinco pilares" className="pt-0 md:pt-0">
          <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p, i) => (
              <li key={p.title} className="border-t border-[#182848]/10 pt-4 dark:border-white/10">
                <span className={'font-medium tabular-nums text-[#3355FF] dark:text-[#88B8F0] ' + type.small}>0{i + 1}</span>
                <h3 className={'mt-1 text-[#182848] dark:text-white ' + type.h3}>{p.title}</h3>
                <p className={'mt-1.5 ' + guideBody}>{p.text}</p>
              </li>
            ))}
          </ol>
        </GuideSection>
      </GuidePage>
      </GuideFont>
    </LanguageProvider>
  );
}
