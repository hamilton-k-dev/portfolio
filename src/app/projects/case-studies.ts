// Case studies for the four flagship projects. Every fact here comes from the
// project's own repository or its live deployment; nothing is estimated.

export type Bi = { en: string; fr: string };

export type CaseStudy = {
  slug: string;
  title: string;
  name: string;
  year: number;
  cat: Bi;
  status: Bi;
  role: Bi;
  lede: Bi;
  stack: string[];
  links: { live?: string; github?: string };
  hero: string;
  challenge: Bi;
  approach: Bi;
  features: Bi[];
  engineering: { t: Bi; d: Bi }[];
  gallery: { src: string; cap: Bi; mobile?: boolean }[];
  outcome: Bi;
  meta: string;
};

const SOLO: Bi = {
  en: 'Solo — product, design, front-end, back-end, deployment',
  fr: 'Seul — produit, design, front-end, back-end, déploiement',
};

// Production URL of the Diaspora Cameroun blog (Vercel).
const DIASPORA_URL = 'https://diaspora-cameroun.vercel.app';

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'schoolx',
    name: 'SchoolX',
    title: 'SchoolX — School Management SaaS',
    year: 2026,
    cat: { en: 'School SaaS · EdTech', fr: 'SaaS scolaire · EdTech' },
    status: { en: 'Live beta', fr: 'Bêta en ligne' },
    role: SOLO,
    lede: {
      en: 'A multi-tenant platform for francophone schools: grades, timetables, attendance and printable report cards — each school on its own subdomain, with its own branding.',
      fr: 'Une plateforme multi-établissements pour les écoles francophones : notes, emplois du temps, présences et bulletins imprimables — chaque école sur son propre sous-domaine, à ses couleurs.',
    },
    stack: ['Next.js 16', 'TypeScript', 'BetterAuth', 'Prisma 7', 'Neon Postgres', 'Tailwind v4', 'next-intl', 'Zod', 'Resend', 'Cloudinary'],
    links: { live: 'https://schoolx-beta.vercel.app' },
    hero: '/img/cases/schoolx/desktop.webp',
    challenge: {
      en: 'Many schools still run grades, timetables and report cards on paper or spreadsheets. Building a timetable by hand takes days, and every report card means recomputing averages, coefficients and rankings for each student. On top of that, each school wants a tool that carries its own name and identity — not a generic one.',
      fr: "Beaucoup d'écoles gèrent encore les notes, les emplois du temps et les bulletins sur papier ou sur Excel. Construire un emploi du temps à la main prend des jours, et chaque bulletin oblige à recalculer moyennes, coefficients et rangs pour chaque élève. En plus, chaque école veut un outil qui porte son nom et son identité — pas un logiciel générique.",
    },
    approach: {
      en: 'One platform, many schools. Each school gets an isolated space resolved from its subdomain or its own domain, three roles with permissions checked on the server, and a French-first interface with English one click away.',
      fr: "Une seule plateforme, plusieurs écoles. Chaque école a son espace isolé, reconnu à partir de son sous-domaine ou de son propre nom de domaine, trois rôles dont les permissions sont vérifiées côté serveur, et une interface en français par défaut, avec l'anglais à un clic.",
    },
    features: [
      { en: 'Multi-tenant: subdomain or custom domain per school, with tenant binding', fr: 'Multi-établissements : sous-domaine ou domaine personnalisé par école, avec isolation stricte' },
      { en: 'Three roles — super admin, school admin, teacher', fr: 'Trois rôles — super admin, admin d’école, enseignant' },
      { en: 'Students, teachers, classes and subjects with coefficients, photo upload and Excel import', fr: 'Élèves, enseignants, classes et matières avec coefficients, photos et import Excel' },
      { en: 'Weekly timetable with conflict detection and automatic generation', fr: 'Emploi du temps hebdomadaire avec détection des conflits et génération automatique' },
      { en: 'Attendance in three states — present, absent, late', fr: 'Présences en trois états — présent, absent, en retard' },
      { en: 'Inline grade editor with a floating save bar and closed-period rules', fr: 'Saisie des notes en tableau, barre d’enregistrement flottante et règles de période close' },
      { en: 'Report cards with ranking and mention, printed as branded A4 documents', fr: 'Bulletins avec rang et mention, imprimés en A4 aux couleurs de l’école' },
      { en: 'Audit log with undo, in-app notifications, light and dark themes', fr: 'Journal d’audit avec annulation, notifications, thème clair et sombre' },
    ],
    engineering: [
      {
        t: { en: 'A real timetable solver', fr: 'Un vrai solveur d’emploi du temps' },
        d: {
          en: 'Timetables come from a backtracking solver written in plain TypeScript and kept out of server code so it can be unit-tested. Hard constraints are never broken — no teacher or class double-booked, teacher unavailability, weekly hour quotas, PE in the morning, twinned classes — while softer preferences such as preferred days and core subjects in the morning are scored.',
          fr: "Les emplois du temps sont produits par un solveur à retour arrière (backtracking) écrit en TypeScript pur, isolé du code serveur pour pouvoir être testé. Les contraintes dures ne sont jamais violées — aucun enseignant ni aucune classe en double, indisponibilités, quotas d'heures, EPS le matin, classes jumelées — tandis que les préférences (jours préférés, matières principales le matin) sont notées.",
        },
      },
      {
        t: { en: 'Tenant isolation from the hostname', fr: 'Isolation des écoles par le nom de domaine' },
        d: {
          en: 'The school is resolved from the request host and cached per request. The dashboard layout then checks that a school admin or teacher only ever reaches their own school.',
          fr: "L'école est déduite du nom de domaine de la requête, avec un cache par requête. La mise en page du tableau de bord vérifie ensuite qu'un admin ou un enseignant n'accède qu'à sa propre école.",
        },
      },
      {
        t: { en: 'Grade rules enforced on the server', fr: 'Règles de notation appliquées côté serveur' },
        d: {
          en: 'Once an exam period is closed, only the school admin can change a grade, and every such change is flagged and shown with a badge — enforced in the server action, not just hidden in the UI.',
          fr: "Une fois une période d'examen clôturée, seul l'admin de l'école peut modifier une note, et chaque modification est marquée d'un badge — la règle est appliquée dans l'action serveur, pas seulement masquée dans l'interface.",
        },
      },
      {
        t: { en: '25 data models, demo-ready', fr: '25 modèles de données, prêt pour la démo' },
        d: {
          en: 'Schools, years, classes, coefficients, timetable slots, exam periods, grades, report cards and an audit log live in 25 Prisma models on Neon Postgres. A demo mode captures magic-link emails in an internal inbox, so anyone can try the product without a mail server.',
          fr: "Écoles, années, classes, coefficients, créneaux, périodes d'examen, notes, bulletins et journal d'audit tiennent dans 25 modèles Prisma sur Neon Postgres. Un mode démo capture les e-mails de connexion dans une boîte interne, pour tester le produit sans serveur mail.",
        },
      },
    ],
    gallery: [
      { src: '/img/cases/schoolx/mobile.webp', mobile: true, cap: { en: 'The landing page on a phone', fr: 'La page d’accueil sur téléphone' } },
    ],
    outcome: {
      en: 'SchoolX is live as a public beta. AI-written report-card comments are the next feature on the roadmap.',
      fr: 'SchoolX est en ligne en bêta publique. Les appréciations de bulletins rédigées par IA sont la prochaine fonctionnalité prévue.',
    },
    meta: 'Case study: SchoolX, a multi-tenant school management SaaS with automatic timetable generation, grades and printable report cards.',
  },
  {
    slug: 'phishguard',
    name: 'PhishGuard',
    title: 'PhishGuard — Phishing Link Scanner',
    year: 2026,
    cat: { en: 'Security tool', fr: 'Outil de sécurité' },
    status: { en: 'Live', fr: 'En ligne' },
    role: SOLO,
    lede: {
      en: 'Paste a suspicious link and get a 0–100 risk score in seconds, with every warning sign explained — no account needed.',
      fr: 'Colle un lien suspect et obtiens un score de risque de 0 à 100 en quelques secondes, avec chaque signal d’alerte expliqué — sans créer de compte.',
    },
    stack: ['Next.js 16', 'TypeScript', 'better-auth', 'Prisma 7', 'Neon Postgres', 'Recharts', 'Tailwind v4'],
    links: { live: 'https://phishing-detection-app-delta.vercel.app', github: 'https://github.com/hamilton-k-dev/phishing_detection_app' },
    hero: '/img/cases/phishguard/desktop.webp',
    challenge: {
      en: 'Phishing links arrive through WhatsApp, SMS and email every day, and a lookalike domain is hard to spot. Most security tools are either too technical or hidden behind a sign-up — so people simply click.',
      fr: 'Les liens de phishing arrivent tous les jours par WhatsApp, SMS et e-mail, et un faux domaine ressemble beaucoup au vrai. La plupart des outils de sécurité sont trop techniques ou demandent une inscription — alors les gens cliquent.',
    },
    approach: {
      en: 'Put the scanner on the landing page, with zero friction. Explain the verdict factor by factor in plain language, and make an account optional — only for people who want to keep a history.',
      fr: 'Mettre le scanner directement sur la page d’accueil, sans aucune friction. Expliquer le verdict facteur par facteur, en langage simple, et rendre le compte facultatif — seulement pour ceux qui veulent garder un historique.',
    },
    features: [
      { en: 'Instant scan from the landing page, no account required', fr: 'Scan instantané depuis la page d’accueil, sans compte' },
      { en: 'Risk score from 0 to 100, classified safe, suspicious or phishing', fr: 'Score de risque de 0 à 100 : sûr, suspect ou phishing' },
      { en: 'Detailed analysis cards: domain, SSL, URL length, keywords, links, reputation', fr: 'Analyse détaillée : domaine, SSL, longueur de l’URL, mots-clés, liens, réputation' },
      { en: 'Shareable result page for every scan', fr: 'Une page de résultat partageable pour chaque scan' },
      { en: 'Optional account to save scans, with a dashboard, charts and filters', fr: 'Compte facultatif pour sauvegarder ses scans, avec tableau de bord, graphiques et filtres' },
    ],
    engineering: [
      {
        t: { en: 'An explainable scoring engine', fr: 'Un moteur de score explicable' },
        d: {
          en: 'The verdict comes from 13 weighted signals rather than a black box: HTTPS and certificate state, URL length, raw IP hosts, suspicious TLDs, URL shorteners, brand impersonation, "@" tricks, deep subdomains, digit-heavy hosts, hyphenated keywords, redirect parameters, encoded characters and a list of 50+ phishing keywords. The score is capped at 100, with clear thresholds — 65 and above is phishing, 25 and above is suspicious. Every point can be traced back to a reason shown to the user.',
          fr: "Le verdict vient de 13 signaux pondérés, pas d'une boîte noire : état HTTPS et certificat, longueur de l'URL, adresse IP brute, extensions de domaine suspectes, raccourcisseurs d'URL, usurpation de marque, astuce du « @ », sous-domaines en cascade, domaines chargés de chiffres, mots-clés avec tirets, paramètres de redirection, caractères encodés et une liste de plus de 50 mots-clés de phishing. Le score est plafonné à 100, avec des seuils clairs — 65 et plus : phishing, 25 et plus : suspect. Chaque point correspond à une raison affichée à l'utilisateur.",
        },
      },
      {
        t: { en: 'A live check that can’t be abused', fr: 'Une vérification en direct qui ne peut pas être détournée' },
        d: {
          en: 'The SSL check makes a real request with a 5-second timeout — but refuses to probe private network addresses (localhost, 10.x, 192.168.x…), so the scanner can’t be turned into a way to reach internal servers.',
          fr: "La vérification SSL fait une vraie requête avec un délai de 5 secondes — mais refuse de sonder les adresses de réseau privé (localhost, 10.x, 192.168.x…), pour que le scanner ne puisse pas servir à atteindre des serveurs internes.",
        },
      },
      {
        t: { en: 'Serverless by default', fr: 'Serverless par défaut' },
        d: {
          en: 'Scans and accounts are stored in Neon Postgres through Prisma 7 and its serverless adapter, with authentication handled by better-auth.',
          fr: 'Les scans et les comptes sont stockés dans Neon Postgres via Prisma 7 et son adaptateur serverless, avec une authentification gérée par better-auth.',
        },
      },
    ],
    gallery: [
      { src: '/img/cases/phishguard/scan.webp', cap: { en: 'A real scan of a fake PayPal lookalike link: 100/100, phishing detected', fr: 'Un vrai scan d’un faux lien imitant PayPal : 100/100, phishing détecté' } },
      { src: '/img/cases/phishguard/mobile.webp', mobile: true, cap: { en: 'The scanner on a phone', fr: 'Le scanner sur téléphone' } },
    ],
    outcome: {
      en: 'PhishGuard is live and open source. Anyone can scan a link for free, right now.',
      fr: 'PhishGuard est en ligne et open source. Tout le monde peut scanner un lien gratuitement, dès maintenant.',
    },
    meta: 'Case study: PhishGuard, a phishing link scanner with an explainable 0–100 risk score and a live SSL check.',
  },
  {
    slug: 'diaspora',
    name: 'Diaspora Cameroun',
    title: 'Diaspora Cameroun — Guides Blog with an AI Writing Assistant',
    year: 2026,
    cat: { en: 'Editorial · AI', fr: 'Éditorial · IA' },
    status: { en: 'Live', fr: 'En ligne' },
    role: SOLO,
    lede: {
      en: 'Practical guides for the Cameroonian diaspora in Europe and Canada — sending money home, paperwork, travel — with an AI writing assistant built into the admin that drafts articles without ever inventing a figure.',
      fr: "Des guides pratiques pour la diaspora camerounaise en Europe et au Canada — envoyer de l'argent au pays, démarches, voyages — avec un assistant de rédaction IA intégré à l'admin, qui rédige des articles sans jamais inventer un chiffre.",
    },
    stack: ['Next.js 16', 'TypeScript', 'MDX', 'Prisma 7', 'Neon Postgres', 'better-auth', 'Gemini API', 'Groq', 'Cloudinary', 'Resend', 'Zod'],
    links: { live: DIASPORA_URL },
    hero: '/img/cases/diaspora/desktop.webp',
    challenge: {
      en: 'Cameroonians living in France, Belgium, Canada or Switzerland search the same questions again and again: how to send money home without losing it in fees, how to renew a passport, how to ship a parcel to Douala. The answers are scattered across forums and providers’ own marketing pages. And for a content site, writing enough carefully researched guides is the real bottleneck.',
      fr: "Les Camerounais installés en France, en Belgique, au Canada ou en Suisse se posent toujours les mêmes questions : comment envoyer de l'argent au pays sans le perdre en frais, comment renouveler un passeport, comment envoyer un colis à Douala. Les réponses sont éparpillées entre forums et pages marketing des opérateurs. Et pour un site de contenu, écrire assez de guides sérieusement vérifiés, c'est le vrai goulot d'étranglement.",
    },
    approach: {
      en: 'An editorial site built for search, paired with an AI assistant inside the admin that speeds up writing — while treating accuracy as non-negotiable. The AI proposes topics and drafts articles; a human checks every figure before anything goes live.',
      fr: "Un site éditorial pensé pour Google, associé à un assistant IA dans l'admin qui accélère l'écriture — sans jamais transiger sur l'exactitude. L'IA propose des sujets et rédige les brouillons ; un humain vérifie chaque chiffre avant toute publication.",
    },
    features: [
      { en: '13 guides across 10 sections — money transfers, paperwork and consulate, visas…', fr: '13 guides répartis dans 10 rubriques — transfert d’argent, papiers et consulat, visas…' },
      { en: 'Comparison tables filterable by how the family collects the money: bank, mobile money or cash', fr: 'Tableaux comparatifs filtrables selon la façon dont la famille récupère l’argent : banque, mobile money ou espèces' },
      { en: 'A live EUR / CAD → FCFA converter based on the fixed parity', fr: 'Un convertisseur EUR / CAD → FCFA en direct, basé sur la parité fixe' },
      { en: 'Article building blocks: table of contents, key points, steps, checklists, FAQ, official sources', fr: 'Des blocs d’article : sommaire, l’essentiel, étapes, checklists, FAQ, sources officielles' },
      { en: 'An admin console with a guide editor, drafts, search and drag-and-drop image upload', fr: 'Une console d’admin avec éditeur de guides, brouillons, recherche et import d’images par glisser-déposer' },
      { en: 'An AI writing studio: SEO topic ideas, then a full article draft streamed live', fr: 'Un studio de rédaction IA : idées de sujets SEO, puis un article complet rédigé en direct' },
      { en: 'Newsletter, RSS feed and sitemap — drafts never appear in any of them', fr: 'Newsletter, flux RSS et sitemap — les brouillons n’y apparaissent jamais' },
    ],
    engineering: [
      {
        t: { en: 'Two free AI providers, automatic failover', fr: 'Deux IA gratuites, bascule automatique' },
        d: {
          en: 'Gemini answers first. If — and only if — it reports a quota or rate-limit error, the same request moves to Groq without any intervention. An invalid key or an unknown model is reported as-is, so a real misconfiguration is never hidden behind the fallback. The interface shows which provider answered and how many tokens it used.',
          fr: "Gemini répond en premier. Si — et seulement si — il signale un quota dépassé ou une limite de débit, la même requête part chez Groq sans intervention. Une clé invalide ou un modèle inconnu remonte tel quel, pour qu'une vraie erreur de configuration ne soit jamais masquée par la bascule. L'interface affiche quel fournisseur a répondu et combien de jetons il a consommés.",
        },
      },
      {
        t: { en: 'An assistant that can’t invent prices', fr: 'Un assistant qui ne peut pas inventer de tarifs' },
        d: {
          en: 'On a money site, one invented fee destroys trust. The prompt forces placeholders for every fee, delay and limit — only stable facts such as the fixed 1 EUR = 655.957 FCFA parity are allowed — every article is saved as a draft, sources must be real institutions, and topics whose searcher is in Cameroon are filtered out on the server, not just requested from the model.',
          fr: "Sur un site d'argent, un seul frais inventé détruit la confiance. Le prompt impose des espaces réservés pour chaque frais, délai et plafond — seuls les faits stables comme la parité fixe 1 EUR = 655,957 FCFA sont permis —, chaque article est enregistré en brouillon, les sources doivent être de vraies institutions, et les sujets dont le lecteur serait au Cameroun sont écartés côté serveur, pas seulement demandés au modèle.",
        },
      },
      {
        t: { en: 'Built to fit free tiers', fr: 'Conçu pour tenir dans les paliers gratuits' },
        d: {
          en: 'Internal model reasoning is switched off, output is constrained by a schema so nothing needs cleaning up, the prompt context is kept compact, and every call has its own output cap — 160 tokens per topic idea, 6,000 for a full article.',
          fr: "Le raisonnement interne du modèle est désactivé, la sortie est contrainte par un schéma pour n'avoir rien à nettoyer, le contexte envoyé reste compact, et chaque appel a son propre plafond — 160 jetons par idée de sujet, 6 000 pour un article complet.",
        },
      },
      {
        t: { en: 'Fast, even on a sleeping database', fr: 'Rapide, même avec une base en veille' },
        d: {
          en: 'Public pages are prerendered. In the admin, list views no longer load article bodies and badges use a simple count — measured, /admin went from 8.5 s to 0.55 s. Connection errors from the free database waking up are retried; real query errors are not.',
          fr: "Les pages publiques sont prérendues. Dans l'admin, les listes ne chargent plus le corps des articles et les pastilles utilisent un simple comptage — mesuré, /admin est passé de 8,5 s à 0,55 s. Les erreurs de connexion dues au réveil de la base gratuite sont relancées ; les vraies erreurs de requête, non.",
        },
      },
    ],
    gallery: [
      { src: '/img/cases/diaspora/table.webp', cap: { en: 'Until fees are checked by hand, the comparison shows no figures — by design', fr: 'Tant que les frais ne sont pas relevés à la main, le comparatif n’affiche aucun chiffre — c’est voulu' } },
      { src: '/img/cases/diaspora/article.webp', cap: { en: 'A pillar guide, written for search', fr: 'Un guide pilier, écrit pour Google' } },
      { src: '/img/cases/diaspora/mobile.webp', mobile: true, cap: { en: 'The home page on a phone', fr: 'La page d’accueil sur téléphone' } },
    ],
    outcome: {
      en: 'Diaspora Cameroun is live with 13 guides. Next steps: its own domain and an AdSense application.',
      fr: 'Diaspora Cameroun est en ligne avec 13 guides. Prochaines étapes : un nom de domaine dédié et une demande AdSense.',
    },
    meta: 'Case study: Diaspora Cameroun, a guides blog for the Cameroonian diaspora with an AI writing assistant that never invents a figure.',
  },
  {
    slug: 'voltcrate',
    name: 'Voltcrate',
    title: 'Voltcrate — Refurbished Electronics Store',
    year: 2026,
    cat: { en: 'E-commerce', fr: 'E-commerce' },
    status: { en: 'Live demo', fr: 'Démo en ligne' },
    role: SOLO,
    lede: {
      en: 'A refurbished-electronics store with real accounts, a Postgres catalogue, a persistent cart, a 3-step checkout and an admin panel — all testable with one-click demo accounts.',
      fr: "Une boutique d'électronique reconditionnée avec de vrais comptes, un catalogue en base Postgres, un panier persistant, un paiement en 3 étapes et un espace admin — le tout testable en un clic avec des comptes de démo.",
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Server Actions', 'better-auth', 'Prisma 7', 'Neon Postgres', 'Tailwind v4', 'Resend', 'Zod'],
    links: { live: 'https://ecommerce-smoky-sigma-64.vercel.app', github: 'https://github.com/hamilton-k-dev/ecommerce' },
    hero: '/img/cases/voltcrate/desktop.webp',
    challenge: {
      en: 'Voltcrate started as a single-file design mockup: beautiful, but every cart, order and login was fake state held in memory. The goal was to turn it into a store that actually works — without losing the design.',
      fr: "Voltcrate est parti d'une maquette en un seul fichier : jolie, mais le panier, les commandes et la connexion n'étaient que des données factices en mémoire. L'objectif : en faire une boutique qui fonctionne vraiment — sans perdre le design.",
    },
    approach: {
      en: 'Port it to idiomatic Next.js 16 — real routes, Server Components and Server Actions — keep the cart and orders in Postgres, and add a one-click demo so any visitor can go through the whole purchase flow.',
      fr: "La porter en Next.js 16 idiomatique — vraies routes, Server Components et Server Actions —, garder panier et commandes en base Postgres, et ajouter une démo en un clic pour que chaque visiteur puisse aller jusqu'au bout de l'achat.",
    },
    features: [
      { en: '80 products across 6 categories, with filters, live sort and infinite scroll', fr: '80 produits dans 6 catégories, avec filtres, tri en direct et défilement infini' },
      { en: 'Product pages with condition grading (A/B/C) that updates the price live', fr: 'Fiches produit avec grade d’état (A/B/C) qui met à jour le prix en direct' },
      { en: 'A cart tied to the account that survives a refresh or another device', fr: 'Un panier lié au compte, conservé après un rechargement ou sur un autre appareil' },
      { en: '3-step checkout with shipping costs and a free-shipping threshold', fr: 'Paiement en 3 étapes avec frais de livraison et seuil de livraison gratuite' },
      { en: 'Order history with real order IDs and status badges', fr: 'Historique de commandes avec vrais numéros et statuts' },
      { en: 'Admin panel: revenue dashboard and inline price and stock editing', fr: 'Espace admin : tableau de bord des ventes et édition des prix et stocks en ligne' },
      { en: 'One-click shopper and admin demo accounts that reset on every sign-in', fr: 'Comptes de démo client et admin en un clic, réinitialisés à chaque connexion' },
    ],
    engineering: [
      {
        t: { en: 'Prices the client can’t tamper with', fr: 'Des prix que le client ne peut pas modifier' },
        d: {
          en: 'Every cart and checkout mutation is a Server Action that re-reads the product price from the database before totalling — the browser decides what gets added, never what it costs.',
          fr: "Chaque modification du panier et du paiement passe par une Server Action qui relit le prix en base avant de calculer le total — le navigateur choisit ce qu'on ajoute, jamais ce que ça coûte.",
        },
      },
      {
        t: { en: 'No logged-out flash', fr: 'Pas de clignotement « déconnecté »' },
        d: {
          en: 'The page is an async Server Component that loads the session, cart and orders before the first paint, so a signed-in visitor never sees a logged-out state while the app hydrates.',
          fr: "La page est un Server Component asynchrone qui charge la session, le panier et les commandes avant le premier affichage : un visiteur connecté ne voit jamais un état « déconnecté » pendant le chargement.",
        },
      },
      {
        t: { en: 'Admin access checked on the server', fr: 'Accès admin vérifié côté serveur' },
        d: {
          en: 'The admin panel is gated by a role stored on the user and checked server-side on every admin page — there is no client-side flag to spoof.',
          fr: "L'espace admin est protégé par un rôle enregistré sur l'utilisateur et vérifié côté serveur sur chaque page admin — aucun indicateur côté navigateur à contourner.",
        },
      },
      {
        t: { en: 'A clock without hydration bugs', fr: 'Un compte à rebours sans bug d’hydratation' },
        d: {
          en: 'The flash-sale countdown uses useSyncExternalStore instead of useState and useEffect — the pattern React recommends for ticking clocks, and one that avoids a server/client mismatch.',
          fr: "Le compte à rebours des ventes flash utilise useSyncExternalStore plutôt que useState et useEffect — le modèle recommandé par React pour une horloge, qui évite tout décalage entre serveur et navigateur.",
        },
      },
    ],
    gallery: [
      { src: '/img/cases/voltcrate/listing.webp', cap: { en: 'Catalogue with category, brand and price filters', fr: 'Catalogue avec filtres par catégorie, marque et prix' } },
      { src: '/img/cases/voltcrate/product.webp', cap: { en: 'Product page with condition grading', fr: 'Fiche produit avec grade d’état' } },
      { src: '/img/cases/voltcrate/checkout.webp', cap: { en: '3-step checkout', fr: 'Paiement en 3 étapes' } },
      { src: '/img/cases/voltcrate/admin-dashboard.webp', cap: { en: 'Admin dashboard', fr: 'Tableau de bord admin' } },
    ],
    outcome: {
      en: 'Voltcrate is live and open source. Payment is mocked on purpose — there is no card processor yet — and the admin can edit products but not add or remove them.',
      fr: "Voltcrate est en ligne et open source. Le paiement est simulé volontairement — aucun prestataire de paiement n'est branché — et l'admin peut modifier les produits, mais pas encore en ajouter ou en supprimer.",
    },
    meta: 'Case study: Voltcrate, a full-stack refurbished-electronics store with persistent cart, 3-step checkout, admin panel and one-click demo accounts.',
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
