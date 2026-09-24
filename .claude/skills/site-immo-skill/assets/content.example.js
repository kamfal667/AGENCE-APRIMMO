/* ═══════════════════════════════════════════════════════════
   TEMPLATE « SITE IMMO » — content.js
   ► L'UNIQUE FICHIER À RÉÉCRIRE pour produire un nouveau site.
   Renommer en content.js dans le projet cible. La partie
   « injection » en bas de fichier est le moteur de remplissage :
   la copier TELLE QUELLE, ne réécrire que window.SITE_CONTENT.

   Schéma narratif :
   1. HERO        — hero : deux photos en fondu, wordmark, accroche
   2. CHIFFRES     — stats : 3-4 compteurs qui montent à la révélation
   3. MANIFESTE    — manifesto : pourquoi l'agence (différenciation)
   4. BIENS        — listings : rail horizontal de biens (prix, m², pièces)
   5. SERVICES     — services : liste numérotée « 01 Vendre · 02 Acheter… »
   6. TÉMOIGNAGE   — testimonial : un client parle
   7. CONVERSION   — contact : e-mail + réassurance
   ═══════════════════════════════════════════════════════════ */

window.SITE_CONTENT = {

  brand: {
    name: '[Nom de l’Agence]',
    title: '[Nom de l’Agence] — Agence immobilière à Abidjan',
    description: '[Nom de l’Agence], agence immobilière à Abidjan : vente, achat, location et investissement.',
    copyright: '© 2026 — ABIDJAN, CÔTE D’IVOIRE',
    signature: 'AGENCE IMMOBILIÈRE, ABIDJAN',
    socials: [
      { label: 'INSTAGRAM ↗', url: 'https://www.instagram.com/votreagence' },
      { label: 'LINKEDIN ↗', url: 'https://www.linkedin.com/company/votreagence' }
    ]
  },

  /* 2 ancres + CTA du header — un mot chacun, CAPS */
  nav: { listings: 'BIENS', services: 'SERVICES', cta: 'CONTACT' },

  /* 1 · HERO — deux photos en fondu enchaîné, wordmark monumental
     wordmarkLine1/2 : le nom de l'agence coupé en 2 lignes courtes */
  hero: {
    kicker: '[NOM DE L’AGENCE] — ABIDJAN',
    tagline: 'Vendre, acheter, louer et investir à Abidjan.',
    wordmarkLine1: '[Nom de',
    wordmarkLine2: 'l’Agence]',
    images: [
      { src: 'images/hero-a.jpg', alt: 'Façade d’une résidence moderne à Abidjan' },
      { src: 'images/hero-b.jpg', alt: 'Intérieur baigné de lumière d’un appartement à Abidjan' }
    ]
  },

  /* 2 · CHIFFRES CLÉS — 3 à 4 repères, comptent de 0 à n à la révélation */
  stats: [
    { n: 180, suffix: '+', lab: 'Biens vendus ou loués' },
    { n: 12, suffix: '', lab: 'Années d’expérience' },
    { n: 98, suffix: '%', lab: 'Clients satisfaits' }
  ],

  /* 3 · MANIFESTE — [[…]] = la portion soulignée en accent :
     2 à 4 mots maximum, jamais une phrase entière */
  manifesto: {
    text: 'Nous connaissons chaque quartier d’Abidjan comme le nôtre. Chaque bien est choisi, visité et négocié avec [[la même exigence]].'
  },

  /* 4 · BIENS — rail horizontal, 6 à 10 biens */
  listings: {
    title: 'Une sélection de biens',
    sub: 'Ventes et locations actuellement disponibles à Abidjan.',
    items: [
      { img: 'images/listing-01.jpg', title: 'Villa 4 pièces — Cocody', location: 'Cocody, Abidjan', meta: '4 pièces · 220 m²', price: '185 000 000 FCFA' },
      { img: 'images/listing-02.jpg', title: 'Appartement 3 pièces — Marcory', location: 'Marcory, Abidjan', meta: '3 pièces · 95 m²', price: '650 000 FCFA/mois' },
      { img: 'images/listing-03.jpg', title: 'Duplex 5 pièces — Riviera', location: 'Riviera, Abidjan', meta: '5 pièces · 310 m²', price: '260 000 000 FCFA' },
      { img: 'images/listing-04.jpg', title: 'Studio meublé — Plateau', location: 'Plateau, Abidjan', meta: '1 pièce · 38 m²', price: '320 000 FCFA/mois' },
      { img: 'images/listing-05.jpg', title: 'Villa 6 pièces — Riviera Golf', location: 'Riviera Golf, Abidjan', meta: '6 pièces · 420 m²', price: '450 000 000 FCFA' },
      { img: 'images/listing-06.jpg', title: 'Appartement 2 pièces — Cocody', location: 'Cocody, Abidjan', meta: '2 pièces · 68 m²', price: '480 000 FCFA/mois' },
      { img: 'images/listing-07.jpg', title: 'Terrain constructible — Bingerville', location: 'Bingerville, Abidjan', meta: '600 m² viabilisé', price: '35 000 000 FCFA' },
      { img: 'images/listing-08.jpg', title: 'Penthouse 4 pièces — Zone 4', location: 'Zone 4, Abidjan', meta: '4 pièces · 240 m²', price: '310 000 000 FCFA' }
    ]
  },

  /* 5 · SERVICES — liste numérotée, 4 lignes */
  services: {
    title: 'De la visite à la signature',
    items: [
      { n: '01', name: 'Vendre', desc: 'Estimation, mise en valeur et diffusion de votre bien auprès d’acheteurs qualifiés.' },
      { n: '02', name: 'Acheter', desc: 'Sélection de biens correspondant à votre budget, visites accompagnées, négociation.' },
      { n: '03', name: 'Louer', desc: 'Mise en location, sélection des locataires et gestion du bail.' },
      { n: '04', name: 'Investir', desc: 'Analyse de rentabilité et accompagnement pour vos projets d’investissement locatif.' }
    ]
  },

  /* 6 · TÉMOIGNAGE — chiffre inventé, plausible pour le secteur, à valider à la livraison */
  testimonial: {
    kicker: 'VENTE — COCODY',
    figure: '+45',
    unit: 'J',
    quote: 'De la première visite à la signature, tout a été clair et rapide — un accompagnement sérieux du début à la fin.',
    author: '[PRÉNOM NOM] — [FONCTION]'
  },

  /* 7 · CONVERSION */
  contact: {
    kicker: 'UN PROJET IMMOBILIER EN TÊTE ?',
    email: 'contact@votreagence.ci',
    reassurance: 'RÉPONSE SOUS 24 H — ESTIMATION GRATUITE'
  }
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
  set('.dock-link[href="#biens"]', C.nav.listings);
  set('.dock-link[href="#services"]', C.nav.services);
  set('.dock-cta', C.nav.cta);

  // 1 · hero
  set('#heroKicker', C.hero.kicker);
  set('#heroTagline', C.hero.tagline);
  const wm = $('#heroWordmark');
  if (wm) wm.innerHTML = `${C.hero.wordmarkLine1}<br>${C.hero.wordmarkLine2}`;
  const pA = $('#heroPhotoA'), pB = $('#heroPhotoB');
  if (pA && C.hero.images[0]) { pA.src = C.hero.images[0].src; pA.alt = C.hero.images[0].alt; }
  if (pB && C.hero.images[1]) { pB.src = C.hero.images[1].src; pB.alt = C.hero.images[1].alt; }

  // 2 · chiffres clés
  const stats = $('#stats');
  if (stats) {
    stats.innerHTML = C.stats.map((s, i) =>
      `<div class="stat reveal" style="--i:${i}"><p class="stat-n"><span class="cnt" data-count="${s.n}">0</span><span class="u">${s.suffix || ''}</span></p><p class="stat-lab">${s.lab}</p></div>`
    ).join('');
  }

  // 3 · manifeste
  const fillText = $('#fillText');
  if (fillText) {
    fillText.innerHTML = C.manifesto.text.replace(
      /\[\[(.+?)\]\]/,
      '<span class="underlined" id="underlinedPhrase">$1<svg class="u-svg" viewBox="0 0 100 10" preserveAspectRatio="none"><path id="underlinePath" d="M0,6 L100,6"/></svg></span>'
    );
  }

  // 4 · biens
  set('#listingsTitle', C.listings.title);
  set('#listingsSub', C.listings.sub);
  const track = $('#listingsTrack');
  if (track) {
    const n = C.listings.items.length;
    track.innerHTML = C.listings.items.map((it, i) => `
      <article class="l-card">
        <div class="l-card-img">
          <span class="l-card-idx mono">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span>
          <img src="${it.img}" alt="${it.title}">
        </div>
        <div class="l-card-body">
          <p class="l-card-title">${it.title}</p>
          <p class="l-card-meta">${it.location} — ${it.meta}</p>
          <p class="l-card-price">${it.price}</p>
        </div>
      </article>`).join('');
  }

  // 5 · services
  set('#servicesTitle', C.services.title);
  const list = $('#servicesList');
  if (list) {
    list.innerHTML = C.services.items.map((it, i) =>
      `<li><div class="s-row reveal" style="--i:${i}"><span class="s-num mono">${it.n}</span><span class="s-name">${it.name}</span><p class="s-desc">${it.desc}</p></div></li>`
    ).join('');
  }

  // 6 · témoignage
  set('#figKicker', C.testimonial.kicker || '');
  const figM = String(C.testimonial.figure || '').trim().match(/^([^\d.,+-]*[+−-]?)\s*(-?[\d.,]+)/);
  set('#figPre', figM ? figM[1] : '');
  set('#figVal', figM ? figM[2] : '');
  set('#figUnit', C.testimonial.unit || '');
  set('#quoteText', C.testimonial.quote);
  set('#quoteAuthor', C.testimonial.author);

  // 7 · conversion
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
