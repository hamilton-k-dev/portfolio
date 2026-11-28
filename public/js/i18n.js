/* ============================================================
   i18n — EN / FR dictionary + applier
   Exposes window.I18N { apply(lang), get(key, lang), current, LOGS(lang) }
   ============================================================ */
(function () {
  const FR = {
    // nav
    nav_about: 'À propos', nav_services: 'Services', nav_skills: 'Arsenal', nav_projects: 'Projets', nav_journey: 'Parcours',
    nav_lab: 'Lab', nav_cta: 'Établir le contact',
    // hero
    hero_status: 'SYSTÈME EN LIGNE — DISPONIBLE POUR DE NOUVEAUX PROJETS',
    hero_sub: 'Développeur Full-Stack<span>/</span>Systèmes IA<span>/</span>Technologue Créatif',
    hero_desc: "Je crée des sites rapides, des applications web sur mesure et des outils IA qui aident les entreprises à gagner des clients et du temps. Basé au Cameroun, je travaille partout dans le monde.",
    hero_cta1: 'Démarrer un projet', hero_cta2: 'Voir mes projets',
    yrs: 'ans', chip_eng: 'Ingénierie', chip_shipped: 'Projets livrés', chip_lang: 'Bilingue',
    scroll: 'DÉFILER',
    // about
    about_eyebrow: '01 — Profil Numérique',
    about_title: 'Développeur, designer,<br />et penseur systèmes.',
    about_p1: "Je suis <strong>Hamilton Kenfack</strong> — développeur full-stack autodidacte basé à Yaoundé, au Cameroun. Depuis 2021, je construis des plateformes web, des produits SaaS et des outils propulsés par l'IA — d'un logiciel de gestion scolaire multi-établissements à la détection de phishing — du premier commit jusqu'à la mise en production.",
    about_p2: "Mon terrain de jeu, c'est l'intersection d'une <strong>architecture backend robuste</strong>, d'<strong>expériences frontend fluides</strong> et de l'<strong>IA appliquée</strong> — pipelines RAG, workflows agentiques et automatisation qui fait discrètement le gros du travail.",
    stat_years: 'Ans de pratique', stat_projects: 'Projets livrés', stat_repos: 'Dépôts GitHub publics', stat_lang: 'Langues · FR / EN',
    tag_freelance: 'Freelance',
    // services
    svc_eyebrow: '02 — Services',
    svc_title: 'Ce que je peux construire<br />pour ton entreprise.',
    svc_sub: 'Quatre façons de travailler ensemble — chacune déjà prouvée dans un projet que tu peux ouvrir et tester.',
    svc_proof: 'Preuve',
    svc1_t: 'Sites vitrines & landing pages',
    svc1_d: 'Des sites rapides, pensés mobile, qui expliquent ce que tu fais en quelques secondes et transforment les visiteurs en clients.',
    svc2_t: 'Applications web & SaaS sur mesure',
    svc2_d: 'Des plateformes construites de bout en bout — comptes, tableaux de bord, base de données, paiements et mise en ligne.',
    svc3_t: 'Intégration IA',
    svc3_d: "L'IA dans ton produit — génération de contenu avec des réponses structurées et vérifiées, et assistants qui répondent à partir de tes propres données.",
    svc4_t: 'Automatisation & outils métier',
    svc4_d: 'Le travail répétitif géré pour toi — devis, relances, e-mails et rapports qui tournent tout seuls.',
    svc4_cta: 'Parle-moi de ton activité →',
    // skills
    skills_eyebrow: '03 — Arsenal Technique',
    skills_title: 'Une stack redoutable.',
    skills_sub: "Des outils éprouvés sur tout le cycle de vie — du pixel au pipeline jusqu'à l'inférence en production.",
    cat_frontend: 'Frontend', cat_language: 'Langage', cat_backend: 'Backend',
    cat_intelligence: 'Intelligence', cat_infra: 'Infra', cat_data: 'Données',
    sk_shipped: 'projets livrés', sk_shipped_one: 'projet livré',
    // projects
    proj_eyebrow: '04 — Centre de Commande',
    proj_title: 'Déploiements sélectionnés.',
    proj_sub: 'Des produits et systèmes premium conçus de bout en bout. Survolez un module pour le mettre en ligne.',
    view_all: "Voir l'archive complète",
    pcat_schoolx: 'SaaS scolaire · En vedette',
    pdesc_schoolx: "Une plateforme de gestion scolaire multi-locataire pour les écoles francophones — notes, emplois du temps et bulletins dans un seul espace à votre marque, avec votre domaine et votre langue, et la génération automatique des emplois du temps.",
    pcat_chatflow: 'Temps réel · Web',
    pdesc_chatflow: "Une application de messagerie en temps réel prête pour la production — DM privés, chats de groupe, messages vocaux, recherche et présence en direct. Construite avec Next.js 16 et Socket.IO.",
    pcat_phishguard: 'IA · Sécurité',
    pdesc_phishguard: "Collez une URL suspecte et PhishGuard l'analyse en quelques secondes — vérification des indicateurs de phishing, mots-clés malveillants et réputation du domaine, avec un score de risque explicable de 0 à 100.",
    pcat_pdfforge: 'Outillage',
    pdesc_pdfforge: "Tous les outils PDF au même endroit — fusionner, diviser, compresser, convertir et sécuriser des PDF, directement dans le navigateur sans installation.",
    pcat_expenseiq: 'Fintech · Web',
    pcat_diaspora: 'Éditorial · IA',
    pdesc_diaspora: "Des guides pratiques pour la diaspora camerounaise — envoyer de l'argent au pays, démarches, voyages — avec un assistant de rédaction IA (Gemini, avec Groq en secours automatique) qui rédige des articles sans jamais inventer un chiffre.",
    pdesc_expenseiq: "Suivez revenus, dépenses et budgets mensuels par catégorie, avec des graphiques sur six mois et une prise en charge native des devises africaines — XAF, XOF, NGN et plus. Français et anglais.",
    pcat_specsheet: 'Éditorial · CMS',
    pdesc_specsheet: "Un co-rédacteur IA intégré au CMS : un prompt d'une ligne produit le brouillon entier — titre, corps dans l'éditeur riche, tags et une vraie photo de couverture — validé contre un schéma strict, si bien qu'une réponse malformée est rejetée au lieu de corrompre le formulaire en silence. Tests indépendants de téléphones et d'ordinateurs portables, avec benchmarks et comparatifs.",
    pcat_voltcrate: 'E-commerce · Web',
    pdesc_voltcrate: "Une boutique d'électronique reconditionnée avec authentification réelle, catalogue en base Postgres, panier et commande persistés par utilisateur. Compte de démonstration en un clic, pour parcourir tout le tunnel sans s'inscrire.",
    pcat_quizmaster: 'Plateforme Web',
    pdesc_quizmaster: "Une plateforme de quiz moderne — créez des quiz engageants, suivez les performances des étudiants en temps réel et obtenez des analyses détaillées.",
    pcat_authstarter: 'Outillage',
    pdesc_authstarter: "Starter d'authentification prêt pour la production — email & mot de passe, liens magiques, OAuth Google & GitHub, accès par rôles, vérification email et réinitialisation.",
    link_case: 'Étude de cas', link_demo: 'Démo live', link_live: 'Live',
    // journey
    journey_eyebrow: '05 — Journal de Mission',
    journey_title: 'Le parcours jusqu\u2019ici.',
    journey_sub: "Quatre ans de freelance professionnel, zéro employeur — précédés des années d’apprentissage qui les ont rendues possibles. Des contrats choisis, une architecture assumée, et une responsabilité directe envers ceux qui paient.",
    tl_before: 'AVANT 2022',
    tl_present: '2024 — AUJOURD\u2019HUI',
    tl1_title: 'Développeur Full-Stack & IA Freelance',
    tl1_desc: "Conception et livraison de produits nativement IA, de bout en bout, pour des fondateurs et de petites équipes — SaaS multi-locataire, workflows agentiques et pipelines RAG. En ce moment : SchoolX, une plateforme de gestion scolaire qui génère automatiquement les emplois du temps.",
    tl2_title: 'Développeur Produit Freelance — SaaS & Plateformes',
    tl2_desc: "Des produits clients menés du dépôt vide à la production : messagerie temps réel, plateformes de quiz et d'e-learning, dashboards internes. Architecture, authentification, modèle de données, déploiement — et l'astreinte qui va avec.",
    tl3_title: 'Apprendre en public, et les premiers contrats payés',
    tl3_desc: "Un début en autodidacte à Yaoundé : premiers sites payés, premières pull requests open source, premières factures. Puis des missions pour des agences et des entreprises locales — API Symfony, frontends Vue et JS — et l’apprentissage du cadrage, du devis et des délais fixés par quelqu’un d’autre. Les années qui ont formé le métier, avant qu’il ne devienne le travail.",
    // lab
    lab_eyebrow: '06 — Le Lab',
    lab_title: 'Là où les idées prennent forme.',
    lab_sub: "Un établi vivant d'expérimentations, de contributions open-source et de R&D un peu folle. Certaines sont livrées. D'autres enseignent. Toutes font avancer le métier.",
    lab_ai: 'Expériences IA', lab_os: 'Open Source', lab_auto: 'Automatisation', lab_side: 'Projets perso', lab_rd: 'R&D',
    lab_ai_1: 'Notes vocales → diagrammes d\u2019architecture via un pipeline multimodal.',
    lab_ai_2: 'Banc de test A/B pour mesurer les régressions de prompts dans le temps.',
    lab_ai_3: 'Un moteur RAG de 200 lignes qui tourne entièrement dans le navigateur.',
    lab_os_1: 'Hook React pour un glassmorphism performant. 1.2k★.',
    lab_os_2: 'Types Result façon Rust pour TypeScript.',
    lab_os_3: 'Grille infinie dessinée dans un fragment shader. Coût constant à tout zoom.',
    lab_auto_1: 'Agent LLM qui étiquette et rédige des réponses.',
    lab_auto_2: 'Rollback automatique sur anomalie des métriques CI.',
    lab_side_1: 'Un synthé web-audio avec arpégiateur génératif.',
    lab_side_2: 'Tableau de tâches local-first et minimal pour makers.',
    lab_rd_1: 'Exécution de modèles quantifiés sur Cloudflare Workers.',
    lab_rd_2: 'Recherche de patterns UX agentiques sous 100ms.',
    // contact
    contact_eyebrow: '07 — Canal Ouvert',
    contact_title: 'Construisons<br />le futur.',
    contact_lead: "Un produit à livrer, un système à faire passer à l'échelle, ou une idée qui mérite une exécution de classe mondiale ? Le canal est ouvert.",
    upwork_h: 'Top Rated · 100% de réussite',
    label_name: 'Identifiant // Nom', label_email: 'Canal de retour // Email', label_msg: 'Transmission // Message',
    ph_name: 'Votre nom', ph_msg: 'Parlez-moi de la mission…',
    err_name: 'nom requis', err_email: 'email valide requis', err_msg: 'message trop court',
    send_btn: 'TRANSMETTRE LE MESSAGE',
    form_note: '// canal chiffré · réponse sous 24h',
    // footer
    footer_left: '© 2026 HAMILTON KENFACK — <b>TOUS SYSTÈMES OPÉRATIONNELS</b>',
    footer_right: 'CONÇU &amp; DÉVELOPPÉ EN <b>HTML · WEBGL</b>',
    // tweaks
    tk_accent: 'Accent', tk_motion: 'Mouvement', tk_density: 'Densité de particules', tk_blur: 'Flou du verre',
    boot_init: 'démarrage du système…'
  };

  // Boot log lines per language (HTML strings)
  const LOGS = {
    en: [
      'initializing kernel <b>core.sys</b>',
      'mounting <b>/dev/portfolio</b>',
      'loading shader pipeline <b>webgl.v2</b>',
      'calibrating particle field <b>2.6k nodes</b>',
      'syncing neural skill matrix',
      'establishing secure uplink',
      'render systems <b>online</b>'
    ],
    fr: [
      'initialisation du noyau <b>core.sys</b>',
      'montage de <b>/dev/portfolio</b>',
      'chargement du pipeline shader <b>webgl.v2</b>',
      'calibrage du champ de particules <b>2.6k n\u0153uds</b>',
      'synchronisation de la matrice de compétences',
      'établissement du lien sécurisé',
      'systèmes de rendu <b>en ligne</b>'
    ]
  };

  // AI typing phrases per language
  const AI = {
    en: ['Ready to build something extraordinary.', 'Available for select freelance work.', 'Let\u2019s ship the future, together.'],
    fr: ['Prêt à construire quelque chose d\u2019extraordinaire.', 'Disponible pour des missions freelance sélectionnées.', 'Construisons le futur, ensemble.']
  };

  let current = 'en';

  function apply(lang) {
    current = (lang === 'fr') ? 'fr' : 'en';
    document.documentElement.setAttribute('lang', current);
    const dict = (current === 'fr') ? FR : null; // EN = original DOM text

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!el.dataset.en) el.dataset.en = el.textContent; // capture original EN once
      el.textContent = dict ? (dict[key] != null ? dict[key] : el.dataset.en) : el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (!el.dataset.enHtml) el.dataset.enHtml = el.innerHTML;
      el.innerHTML = dict ? (dict[key] != null ? dict[key] : el.dataset.enHtml) : el.dataset.enHtml;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (!el.dataset.enPh) el.dataset.enPh = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', dict ? (dict[key] != null ? dict[key] : el.dataset.enPh) : el.dataset.enPh);
    });

    // reflect on switch buttons
    document.querySelectorAll('.lang-opt').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === current);
    });

    try { localStorage.setItem('hk_lang', current); } catch (e) {}
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current } }));
  }

  window.I18N = {
    apply,
    detect() {
      try { const s = localStorage.getItem('hk_lang'); if (s === 'fr' || s === 'en') return s; } catch (e) {}
      const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
      return nav.indexOf('fr') === 0 ? 'fr' : 'en';
    },
    get current() { return current; },
    logs() { return LOGS[current] || LOGS.en; },
    ai() { return AI[current] || AI.en; }
  };
})();
