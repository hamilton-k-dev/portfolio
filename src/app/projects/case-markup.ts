// Builds a case-study page as static markup for ClientPage. The HUD nav, page
// background, footer and tweaks panel are taken from the projects archive so
// every page shares one chrome. Both languages are rendered side by side
// (.l-en / .l-fr) and globals.css shows the one matching <html lang>, which
// i18n.js sets when the visitor switches language.
import { PROJECTS_HTML } from '../projects-markup';
import { CASE_STUDIES, type Bi, type CaseStudy } from './case-studies';

const HEADER_MARK = '<!-- ============================ HEADER ============================ -->';
const FOOTER_MARK = '<!-- ============================ FOOTER ============================ -->';
const CHROME_TOP = PROJECTS_HTML.slice(0, PROJECTS_HTML.indexOf(HEADER_MARK));
const CHROME_BOTTOM = PROJECTS_HTML.slice(PROJECTS_HTML.indexOf(FOOTER_MARK));

const WHATSAPP =
  'https://wa.me/237652070414?text=Hi%20Hamilton%2C%20I%20just%20read%20your%20case%20study%20and%20I%27d%20like%20to%20discuss%20a%20project.';

const ICON_EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg>';
const ICON_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
const ICON_NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICON_GH = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';
const ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The same element twice, once per language. */
const bi = (tag: string, b: Bi, cls = '') =>
  `<${tag} class="l-en${cls ? ' ' + cls : ''}">${esc(b.en)}</${tag}><${tag} class="l-fr${cls ? ' ' + cls : ''}" lang="fr">${esc(b.fr)}</${tag}>`;
const t = (en: string, fr: string) => bi('span', { en, fr });

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function section(n: number, title: Bi, body: string) {
  return `
  <section class="case-block" data-reveal>
    <div class="case-num">${String(n).padStart(2, '0')}</div>
    <div class="case-body">
      ${bi('h2', title)}
      ${body}
    </div>
  </section>`;
}

export function caseStudyHtml(cs: CaseStudy): string {
  const i = CASE_STUDIES.indexOf(cs);
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];

  const actions = [
    cs.links.live &&
      `<a class="btn btn-primary" href="${cs.links.live}" target="_blank" rel="noopener noreferrer">${ICON_EXT}${t('Open the live demo', 'Ouvrir la démo')}</a>`,
    cs.links.github &&
      `<a class="btn btn-ghost" href="${cs.links.github}" target="_blank" rel="noopener noreferrer">${ICON_GH}${t('Source code', 'Code source')}</a>`,
  ]
    .filter(Boolean)
    .join('\n      ');

  const blocks: string[] = [];
  let n = 1;
  blocks.push(section(n++, { en: 'The challenge', fr: 'Le problème' }, bi('p', cs.challenge)));
  blocks.push(section(n++, { en: 'The approach', fr: "L'approche" }, bi('p', cs.approach)));
  blocks.push(
    section(
      n++,
      { en: 'What I built', fr: "Ce que j'ai construit" },
      `<ul class="case-features">${cs.features.map((f) => `<li>${t(f.en, f.fr)}</li>`).join('')}</ul>`,
    ),
  );
  blocks.push(
    section(
      n++,
      { en: 'Under the hood', fr: 'Sous le capot' },
      `<div class="case-eng">${cs.engineering
        .map((e) => `<article class="case-eng-card glass">${bi('h3', e.t)}${bi('p', e.d)}</article>`)
        .join('')}</div>`,
    ),
  );
  if (cs.gallery.length) {
    blocks.push(
      section(
        n++,
        { en: 'In pictures', fr: 'En images' },
        `<div class="case-gallery">${cs.gallery
          .map(
            (g) => `<figure class="case-shot${g.mobile ? ' is-mobile' : ''}">
          <img src="${g.src}" alt="${esc(g.cap.en)}" width="${g.mobile ? 780 : 1440}" height="${g.mobile ? 1688 : 900}" loading="lazy" />
          <figcaption>${t(g.cap.en, g.cap.fr)}</figcaption>
        </figure>`,
          )
          .join('')}</div>`,
      ),
    );
  }
  blocks.push(section(n++, { en: 'Where it stands', fr: 'Où en est le projet' }, bi('p', cs.outcome)));

  return `${CHROME_TOP}
<!-- ============================ CASE STUDY ============================ -->
<header class="archive-head case-head">
  <a class="back" href="/projects">${ICON_BACK}${t('All projects', 'Tous les projets')}</a>
  <div class="eyebrow">${t(`${cs.cat.en} · ${cs.year}`, `${cs.cat.fr} · ${cs.year}`)}</div>
  <h1 class="case-title">${esc(cs.name)}</h1>
  ${bi('p', cs.lede, 'case-lede')}
  <div class="case-actions">
      ${actions}
  </div>
</header>

<main class="case">
  <figure class="case-hero glass" data-reveal>
    <div class="case-bar"><i></i><i></i><i></i><span>${esc(host(cs.links.live ?? cs.title))}</span></div>
    <img src="${cs.hero}" alt="${esc(cs.title)}" width="1440" height="900" />
  </figure>

  <dl class="case-meta">
    <div><dt>${t('Role', 'Rôle')}</dt><dd>${t(cs.role.en, cs.role.fr)}</dd></div>
    <div><dt>${t('Year', 'Année')}</dt><dd>${cs.year}</dd></div>
    <div><dt>${t('Status', 'Statut')}</dt><dd>${t(cs.status.en, cs.status.fr)}</dd></div>
    <div class="wide"><dt>Stack</dt><dd class="case-stack">${cs.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</dd></div>
  </dl>
  ${blocks.join('\n')}

  <aside class="case-cta glass" data-reveal>
    ${bi('h2', { en: 'Want something like this for your business?', fr: 'Tu veux quelque chose de similaire pour ton entreprise ?' })}
    ${bi('p', { en: 'Tell me what you need — I reply fast, in English or French.', fr: 'Dis-moi ce dont tu as besoin — je réponds vite, en français ou en anglais.' })}
    <div class="case-actions">
      <a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer">${ICON_WA}${t('Chat on WhatsApp', 'Écrire sur WhatsApp')}</a>
      <a class="btn btn-ghost" href="/#contact">${ICON_NEXT}${t('Start a project', 'Démarrer un projet')}</a>
    </div>
  </aside>

  <a class="case-next" href="/projects/${next.slug}">
    <span class="case-next-k">${t('Next case study', 'Étude de cas suivante')}</span>
    <span class="case-next-t">${esc(next.name)} ${ICON_NEXT}</span>
  </a>
</main>

${CHROME_BOTTOM}`;
}
