/* ═══════════════════════════════════════════════════════════
   TEMPLATE « SITE IMMERSIF » — content.js
   ► L'UNIQUE FICHIER À RÉÉCRIRE pour produire un nouveau site.
   Renommer en content.js dans le projet cible. La partie
   « injection » en bas de fichier est le moteur de remplissage :
   la copier TELLE QUELLE, ne réécrire que window.SITE_CONTENT.

   Schéma narratif (rôle de conversion de chaque bloc) :
   1. ACCROCHE       — hook : promesse + identité en 3 secondes
   2. POSITIONNEMENT — positioning : ce que je fais, pour qui, où
   3. DÉMARCHE       — manifesto : pourquoi moi (différenciation)
   4. PREUVE         — proof : réalisations (masonry) OU features (bento)
   5. DEVISE         — motto : 3 mots-clés géants + légendes
   6-7. PROCESSUS    — universes : « X en 3 étapes » + visuels posés
   8. PREUVE SOCIALE — testimonial : un client parle
   9. OBJECTIONS     — objections : « Pas de… Juste… »
   10. CONVERSION    — contact : e-mail + réassurance
   ═══════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════
   BASE PROSPECTION — templates/template-evenementiel/content.js
   Contenu générique déjà écrit + 40 visuels déjà en place dans
   images/ (ne pas resourcer). Personnalisation minimale par
   prospect, à chercher/remplacer directement ci-dessous :
   - brand.name / title / description / kicker (nom de l'agence)
   - brand.socials (vrais comptes, ou retirer les liens)
   - testimonial.author (avis à remplacer, figure/quote à valider)
   - contact.email
   Le reste (proof.projects, motto, universes, objections…) est
   déjà écrit et fonctionne tel quel — ajuster seulement ce qui
   ne correspond pas à l'activité réelle du prospect.
   Pour un thème clair, un accent différent ou des visuels 100 %
   différents (ex. événementiel corporate) : voir styles.css et,
   si besoin d'un jeu d'images entièrement différent, repartir du
   skill site-immersif-skill (.claude/skills/) plutôt que de cette
   base.
   ═══════════════════════════════════════════════════════════ */

window.SITE_CONTENT = {

  brand: {
    name: '[Nom de l’Agence]',
    title: '[Nom de l’Agence] — Organisation d’événements à Abidjan',
    description: '[Nom de l’Agence] orchestre mariages, anniversaires, baptêmes et fiançailles à Abidjan, de la première idée au jour-J.',
    kicker: '[NOM DE L’AGENCE] — ORGANISATION D’ÉVÉNEMENTS, ABIDJAN',
    copyright: '© 2026 — ABIDJAN, CÔTE D’IVOIRE',
    signature: 'FAIT AVEC SOIN, POUR CHAQUE ÉVÉNEMENT',
    socials: [
      { label: 'INSTAGRAM ↗', url: 'https://www.instagram.com/votreagence' },
      { label: 'FACEBOOK ↗', url: 'https://www.facebook.com/votreagence' }
    ]
  },

  /* 2 ancres + CTA du header — un mot chacun, CAPS */
  nav: { proof: 'RÉALISATIONS', universes: 'PROCESSUS', cta: 'RÉSERVER' },

  /* 1 · ACCROCHE */
  hook: {
    line1: 'Chaque événement,',
    line2a: 'une histoire',
    line2b: 'racontée.',
    image: 'images/hero.jpg',
    imageAlt: 'Mariés enlacés pendant leur réception à Abidjan',
    floaters: [
      'images/float-01.jpg',
      'images/float-02.jpg',
      'images/float-03.jpg',
      'images/float-04.jpg',
      'images/float-05.jpg',
      'images/float-06.jpg',
      'images/float-07.jpg',
      'images/float-08.jpg',
      'images/float-09.jpg',
      'images/float-10.jpg'
    ]
  },

  /* 2 · POSITIONNEMENT — 33 caractères */
  positioning: 'Événements sur mesure, à Abidjan.',

  /* 3 · DÉMARCHE */
  manifesto: {
    text: 'Nous organisons vos plus grands jours comme s’ils étaient les nôtres. Chaque détail est [[pensé sur mesure]].'
  },

  /* 4 · PREUVE — masonry (métier visuel) */
  proof: {
    layout: 'masonry',
    kicker: 'RÉALISATIONS CHOISIES',
    title: 'Des cérémonies qui marquent',
    sub: 'Mariages, anniversaires, baptêmes et fiançailles, organisés à Abidjan.',
    meta: 'HUIT CÉRÉMONIES — 2023 → 2026',
    projects: [
      { img: 'images/proof-01.jpg', title: 'Mariage traditionnel', meta: 'MARIAGE — 2025' },
      { img: 'images/proof-02.jpg', title: 'Réception de mariage', meta: 'MARIAGE — 2024' },
      { img: 'images/proof-03.jpg', title: 'Anniversaire', meta: 'ANNIVERSAIRE — 2025' },
      { img: 'images/proof-04.jpg', title: 'Baptême', meta: 'BAPTÊME — 2023' },
      { img: 'images/proof-05.jpg', title: 'Fiançailles', meta: 'FIANÇAILLES — 2024' },
      { img: 'images/proof-06.jpg', title: 'Mariage civil', meta: 'MARIAGE — 2026' },
      { img: 'images/proof-07.jpg', title: 'Soirée de gala', meta: 'RÉCEPTION — 2024' },
      { img: 'images/proof-08.jpg', title: 'Cérémonie religieuse', meta: 'CÉRÉMONIE — 2023' }
    ],
    features: []
  },

  /* 5 · DEVISE */
  motto: {
    kicker: 'CE QUI GUIDE CHAQUE CÉRÉMONIE',
    words: [
      { word: 'Émotion', hint: 'Chaque cérémonie raconte une histoire qui vous ressemble.' },
      { word: 'Précision', hint: 'Un planning tenu à la minute près, du premier rendez-vous au jour-J.' },
      { word: 'Élégance', hint: 'Un décor et une mise en scène pensés dans le moindre détail.' }
    ]
  },

  /* 6-7 · PROCESSUS */
  universes: {
    introA: 'Une',
    introB: 'cérémonie,',
    introC: '3 étapes.',
    cta: 'Réserver →',
    image: 'images/process.jpg',
    items: [
      { name: 'Rencontre & idée', meta: 'ÉTAPE — 01', desc: 'On écoute votre vision, votre budget et votre date, pour poser les bases de la cérémonie.' },
      { name: 'Conception & devis', meta: 'ÉTAPE — 02', desc: 'Décor, prestataires, timing : nous construisons un plan clair et un devis détaillé.' },
      { name: 'Jour-J, sans stress', meta: 'ÉTAPE — 03', desc: 'Notre équipe coordonne tout sur place, pour que vous profitiez pleinement de l’instant.' }
    ]
  },

  /* 8 · PREUVE SOCIALE — chiffre et avis à REMPLACER par un vrai retour client */
  testimonial: {
    kicker: 'MARIAGE — ABIDJAN',
    figure: '+300',
    unit: 'INV',
    quote: 'Le jour de notre mariage, on n’a pensé à rien d’autre qu’à profiter — tout le reste était pris en main.',
    author: '[PRÉNOM NOM] — [FONCTION]'
  },

  /* 9 · OBJECTIONS */
  objections: {
    items: ['Pas de stress le jour-J', 'Pas de prestataire à gérer seul', 'Pas de mauvaise surprise budget'],
    finale: 'Juste une cérémonie,',
    pill: 'réussie.'
  },

  /* 10 · CONVERSION */
  contact: {
    kicker: 'UN ÉVÉNEMENT EN TÊTE ?',
    email: 'contact@votreagence.ci',
    reassurance: 'RÉPONSE SOUS 24 H — DEVIS GRATUIT, SANS ENGAGEMENT'
  },

  /* traînée sous la souris (finale) — 20 visuels, petits formats mixtes */
  trail: [
    'images/trail-01.jpg', 'images/trail-02.jpg',
    'images/trail-03.jpg', 'images/trail-04.jpg',
    'images/trail-05.jpg', 'images/trail-06.jpg',
    'images/trail-07.jpg', 'images/trail-08.jpg',
    'images/trail-09.jpg', 'images/trail-10.jpg',
    'images/trail-11.jpg', 'images/trail-12.jpg',
    'images/trail-13.jpg', 'images/trail-14.jpg',
    'images/trail-15.jpg', 'images/trail-16.jpg',
    'images/trail-17.jpg', 'images/trail-18.jpg',
    'images/trail-19.jpg', 'images/trail-20.jpg'
  ]
};

/* ═══════════════════════════════════════════════════════════
   INJECTION — NE PAS MODIFIER (remplit le DOM avant app.js)
   ═══════════════════════════════════════════════════════════ */
(() => {
  const C = window.SITE_CONTENT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };

  document.title = C.brand.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', C.brand.description);

  // chrome
  set('.loader-wordmark', C.brand.name);
  set('.dock-wordmark', C.brand.name);
  set('.dock-link[href="#travaux"]', C.nav.proof);
  set('.dock-link[href="#explorer"]', C.nav.universes);
  set('.dock-cta', C.nav.cta);

  // 1 · accroche
  set('#heroKicker', C.brand.kicker);
  set('#heroLine1', C.hook.line1);
  const hls = $$('#heroLine2 .hl');
  if (hls.length === 2) { hls[0].textContent = C.hook.line2a; hls[1].textContent = C.hook.line2b; }
  const g1 = $('#grow1 img');
  if (g1) { g1.src = C.hook.image; g1.alt = C.hook.imageAlt; }
  $$('.floaters .fl img').forEach((img, i) => { if (C.hook.floaters[i]) img.src = C.hook.floaters[i]; });

  // 2 · positionnement (un span par mot)
  const intro = $('#spotIntro');
  if (intro) intro.innerHTML = C.positioning.split(' ').map((w) => `<span>${w}</span>`).join(' ');

  // 3 · démarche
  const fill = $('#fillText');
  if (fill) {
    fill.innerHTML = C.manifesto.text.replace(
      /\[\[(.+?)\]\]/,
      '<span class="boxed" id="boxedPhrase">$1<svg class="box-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="boxPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>'
    );
  }

  // 4 · preuve : masonry (8 photos) ou bento (4 features big/tall/tall/big)
  const head = $$('.coll-head > *');
  if (head.length === 4) {
    head[0].textContent = C.proof.kicker;
    head[1].textContent = C.proof.title;
    head[2].textContent = C.proof.sub;
    head[3].textContent = C.proof.meta;
  }
  const grid = $('#collGrid');
  if (grid && C.proof.layout === 'bento') {
    grid.className = 'bento-grid';
    grid.innerHTML = C.proof.features.map((f) =>
      `<figure class="card${f.size ? ' b-' + f.size : ''}"><div class="card-img"><img src="${f.illu}" alt="${f.title}"></div><figcaption>${f.title}<span class="mono">${f.meta}</span></figcaption></figure>`
    ).join('');
  } else if (grid) {
    grid.className = 'coll-grid';
    const SPEEDS = [-0.05, 0.06, -0.028, 0.085];
    grid.innerHTML = SPEEDS.map((s, ci) =>
      `<div class="col" data-pspeed="${s}">` +
      C.proof.projects.slice(ci * 2, ci * 2 + 2).map((p) =>
        `<figure class="card"><div class="card-img"><img src="${p.img}" alt="${p.title} — ${p.meta}"></div><figcaption>${p.title}<span class="mono">${p.meta}</span></figcaption></figure>`
      ).join('') + '</div>'
    ).join('');
  }

  // 5 · devise (train de mots-clés)
  set('#mottoKicker', C.motto.kicker);
  const mtrack = $('#mottoTrack');
  if (mtrack) mtrack.innerHTML = C.motto.words.map((w) => `<span class="mw">${w.word}</span>`).join('');

  // 6-7 · processus immersif (visuels posés un à un)
  set('#nw1', C.universes.introA);
  set('#nw2', C.universes.introB);
  set('#nw3', C.universes.introC);
  const g2 = $('#grow2 img');
  if (g2) g2.src = C.universes.image || (C.universes.items[0] || {}).img || g2.src;
  const psteps = $('#psteps');
  if (psteps) {
    psteps.innerHTML = C.universes.items.map((u) =>
      `<div class="pstep"><span class="pstep-meta mono ash">${u.meta}</span><h3>${u.name}</h3><p>${u.desc || ''}</p></div>`
    ).join('');
  }
  const sCta = $('#stepsCtaLink');
  if (sCta) sCta.childNodes[0].textContent = C.universes.cta;

  // 8 · preuve sociale — le chiffre qui frappe
  set('#figKicker', C.testimonial.kicker || '');
  const figM = String(C.testimonial.figure || '').trim().match(/^([^\d.,+-]*[+−-]?)\s*(-?[\d.,]+)/);
  set('#figPre', figM ? figM[1] : '');
  set('#figVal', figM ? figM[2] : '');
  set('#figUnit', C.testimonial.unit || '');
  set('#quoteText', C.testimonial.quote);
  set('#quoteAuthor', C.testimonial.author);

  // 9 · objections
  C.objections.items.forEach((t, i) => set('#fs' + (i + 1), t));
  const fs4 = $('#fs4');
  if (fs4) {
    fs4.innerHTML = `${C.objections.finale} <span class="pill" id="pillPhrase">${C.objections.pill}<svg class="pill-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="pillPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>`;
  }
  $$('#trail img').forEach((img, i) => { img.src = C.trail[i % C.trail.length]; });

  // 10 · conversion
  set('.footer-kicker', C.contact.kicker);
  const mail = $('.footer-mail');
  if (mail) { mail.href = 'mailto:' + C.contact.email; mail.querySelector('.footer-mail-text').textContent = C.contact.email; }
  set('.footer-reassurance', C.contact.reassurance);
  const fname = $('#footerName');
  if (fname) { fname.textContent = C.brand.name; fname.setAttribute('aria-label', C.brand.name); }
  const bottom = $$('.footer-bottom > p');
  if (bottom.length === 3) {
    bottom[0].textContent = C.brand.copyright;
    bottom[1].innerHTML = C.brand.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('&nbsp;&nbsp;&nbsp;');
    bottom[2].textContent = C.brand.signature;
  }
})();
