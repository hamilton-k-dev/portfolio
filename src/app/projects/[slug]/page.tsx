import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ClientPage from '../../ClientPage';
import { CASE_STUDIES, getCaseStudy } from '../case-studies';
import { caseStudyHtml } from '../case-markup';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  const title = `${cs.name} — Case study · Hamilton Kenfack`;
  const images = [{ url: cs.hero, width: 1440, height: 900, alt: cs.title }];
  return {
    title,
    description: cs.meta,
    alternates: { canonical: `/projects/${cs.slug}` },
    openGraph: { title, description: cs.meta, images, type: 'article' },
    twitter: { card: 'summary_large_image', title, description: cs.meta, images: [cs.hero] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();
  return (
    <ClientPage
      html={caseStudyHtml(cs)}
      bodyClass="page-case"
      tweaks={{ accent: '#a855f7', accent2: '#00e5ff', blur: 18 }}
      scripts={['/js/i18n.js', '/js/chrome.js', '/js/case.js', '/js/ai-shim.js', '/js/ai.js']}
    />
  );
}
