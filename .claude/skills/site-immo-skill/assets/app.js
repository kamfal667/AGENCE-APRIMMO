/* ═══════════════════════════════════════════════════════════
   SITE IMMO — moteur d'animations (scroll scrubé, scènes épinglées)
   Même moteur que « Site Immersif » (lerp smooth-scroll + scènes
   épinglées scrubées via seg()), nouvelle chorégraphie :
   · hero → fondu enchaîné entre deux photos, wordmark monumental
   · chiffres clés → compteurs qui montent à la révélation
   · manifeste → remplissage caractère par caractère + soulignement tracé
   · biens → rail horizontal de cartes (scroll vertical → translation X)
   · services → liste numérotée révélée en cascade
   · témoignage → guillemet, parole, filet, signature, chiffre
   · footer → rideau de lettres
   ═══════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const staticMode = reduced;

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const seg = (p, a, b, e) => { const t = clamp((p - a) / (b - a), 0, 1); return e ? e(t) : t; };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const wrapper = $('#smooth');
  if (staticMode) document.body.classList.add('static');

  let vh = innerHeight, vw = innerWidth;
  let target = 0, current = 0;
  let paused = false;

  function docTop(el) {
    let t = 0, n = el;
    while (n) { t += n.offsetTop; n = n.offsetParent; }
    return t;
  }

  /* ═══════════ OUTILS ═══════════ */

  /* trait SVG qui se dessine — utilisé pour le soulignement du manifeste */
  const drawRegistry = [];
  function makeDraw(el) {
    if (!el) return () => {};
    if (staticMode) { el.style.strokeDasharray = 'none'; el.style.strokeDashoffset = '0'; return () => {}; }
    const item = { el, L: 1, lastV: 1 };
    item.calc = () => {
      const svg = el.ownerSVGElement;
      const vb = svg.viewBox.baseVal;
      const sx = (svg.clientWidth || 100) / ((vb && vb.width) || 100);
      item.L = el.getTotalLength() * Math.max(sx, 1) * 1.05;
      el.style.strokeDasharray = item.L;
      el.style.strokeDashoffset = item.L * item.lastV;
    };
    item.calc();
    drawRegistry.push(item);
    return (v) => {
      item.lastV = clamp(v, 0, 1);
      el.style.strokeDashoffset = item.L * item.lastV;
    };
  }
  function refreshDraws() { drawRegistry.forEach((d) => d.calc()); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshDraws);

  // manifeste : chaque caractère dans un span .fc, mots insécables, svg conservé
  function splitFillChars(root) {
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.style.whiteSpace = 'nowrap';
            [...part].forEach((c) => {
              const sp = document.createElement('span');
              sp.className = 'fc';
              sp.textContent = c;
              w.appendChild(sp);
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName.toLowerCase() !== 'svg') {
          walk(child);
        }
      });
    };
    walk(root);
  }
  function splitChars(el, inner, outer) {
    const text = el.textContent;
    el.textContent = '';
    [...text].forEach((c, i) => {
      if (c === ' ') { el.appendChild(document.createTextNode(' ')); return; }
      const sp = document.createElement('span');
      sp.className = inner;
      sp.textContent = c;
      if (outer) {
        const o = document.createElement('span');
        o.className = outer;
        sp.style.setProperty('--i', i);
        o.appendChild(sp);
        el.appendChild(o);
      } else el.appendChild(sp);
    });
  }

  const fillText = $('#fillText');
  const footerName = $('#footerName');
  splitChars(footerName, 'chi', 'ch');

  /* ═══════════ RÉVÉLATIONS + COMPTEURS ═══════════ */
  const revealTargets = [...$$('.reveal'), footerName];
  let revealCache = [];
  function cacheReveals() {
    revealCache = revealTargets
      .filter((el) => !el.classList.contains('in-view'))
      .map((el) => ({ el, top: docTop(el) }));
  }
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    if (!isFinite(target)) return;
    const t0 = performance.now(), dur = 1100;
    const tick = (now) => {
      const k = clamp((now - t0) / dur, 0, 1);
      el.textContent = Math.round(target * easeOut(k));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function checkReveals(pos) {
    for (let i = revealCache.length - 1; i >= 0; i--) {
      if (pos + vh * 0.88 > revealCache[i].top) {
        const el = revealCache[i].el;
        el.classList.add('in-view');
        const cnt = el.querySelector && el.querySelector('[data-count]');
        if (cnt) animateCount(cnt);
        revealCache.splice(i, 1);
      }
    }
  }

  /* ═══════════ SYSTÈME DE SCÈNES ═══════════ */
  const scenes = [];
  function addScene(sel, update) {
    const root = $(sel);
    if (!root) return;
    scenes.push({ root, pin: $('.pin', root), mult: +root.dataset.pin, start: 0, len: 1, update, lastP: -1 });
  }
  function measureScenes() {
    scenes.forEach((s) => {
      s.root.style.height = s.mult * vh + 'px';
      s.start = docTop(s.root);
      s.len = (s.mult - 1) * vh;
      s.lastP = -1;
    });
  }
  function renderScenes(pos) {
    scenes.forEach((s) => {
      if (pos + vh < s.start - vh || pos > s.start + s.len + vh * 2) return;
      const y = clamp(pos - s.start, 0, s.len);
      s.pin.style.transform = `translate3d(0, ${y}px, 0)`;
      const p = clamp((pos - s.start) / s.len, 0, 1);
      if (Math.abs(p - s.lastP) < 0.0004) return;
      s.lastP = p;
      s.update(p);
    });
  }

  /* ─── SCÈNE 1 · HERO — fondu enchaîné + wordmark monumental ─── */
  const heroPhotoB = $('#heroPhotoB');
  const heroKicker = $('#heroKicker');
  const heroTagline = $('#heroTagline');
  const heroWordmark = $('#heroWordmark');
  const heroCue = $('#heroCue');

  addScene('.s-hero', (p) => {
    // le texte est visible dès l'arrivée (rien à attendre), puis s'efface
    // tôt dans le scroll pour laisser place au fondu entre les deux photos
    const outText = seg(p, 0.10, 0.36, easeOut);
    heroKicker.style.opacity = (1 - outText).toFixed(3);
    heroTagline.style.opacity = (1 - outText).toFixed(3);
    heroWordmark.style.opacity = (1 - outText).toFixed(3);
    heroWordmark.style.transform = `translateY(${(-outText * 22).toFixed(1)}px)`;
    heroCue.style.opacity = (1 - seg(p, 0.03, 0.12)).toFixed(3);

    // les deux photos se fondent l'une dans l'autre, légère dérive d'échelle
    const cross = seg(p, 0.30, 0.86, easeInOut);
    heroPhotoB.style.opacity = cross.toFixed(3);
    heroPhotoB.style.transform = `scale(${(1 + p * 0.05).toFixed(4)})`;
    $('#heroPhotoA').style.transform = `scale(${(1 + (1 - p) * 0.02 + p * 0.03).toFixed(4)})`;
  });

  /* ─── SCÈNE 2 · MANIFESTE ─── */
  if (fillText) splitFillChars(fillText);
  const fillChars = fillText ? $$('.fc', fillText) : [];
  const underlineDraw = makeDraw($('#underlinePath'));
  let lastFillIdx = 0;
  addScene('.s-fill', (p) => {
    const idx = Math.round(seg(p, 0.06, 0.62) * fillChars.length);
    if (idx !== lastFillIdx) {
      const lo = Math.min(idx, lastFillIdx), hi = Math.max(idx, lastFillIdx);
      for (let i = lo; i < hi; i++) fillChars[i].classList.toggle('on', i < idx);
      lastFillIdx = idx;
    }
    underlineDraw(1 - seg(p, 0.58, 0.78, easeInOut));
  });

  /* ─── SCÈNE 3 · BIENS — rail horizontal de cartes ─── */
  const listingsTrack = $('#listingsTrack');
  const listingsBar = $('#listingsBar');
  let maxTrackX = 0;
  function measureListings() {
    if (!listingsTrack) return;
    const gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 24;
    maxTrackX = Math.max(0, listingsTrack.scrollWidth - (vw - gutter * 2));
  }
  addScene('.s-listings', (p) => {
    if (!listingsTrack) return;
    const t = seg(p, 0.02, 0.94, easeInOut);
    listingsTrack.style.transform = `translate3d(${(-maxTrackX * t).toFixed(1)}px, -46%, 0)`;
    if (listingsBar) listingsBar.style.width = (t * 100).toFixed(2) + '%';
  });

  /* ─── SCÈNE 4 · TÉMOIGNAGE ─── */
  const qGlyph = $('.q-glyph'), qText = $('#quoteText'), qRule = $('.q-rule');
  const qName = $('#quoteAuthor'), qCtx = $('#figKicker');
  const bigFigure = $('#bigFigure'), figVal = $('#figVal');
  const figRaw = figVal ? figVal.textContent.trim() : '';
  const FIG_TARGET = parseFloat(figRaw.replace(',', '.'));
  const FIG_DEC = (figRaw.split(/[.,]/)[1] || '').length;
  const hasFig = !!figRaw && isFinite(FIG_TARGET);
  if (!hasFig) { const st = $('.q-stack'); if (st) st.classList.add('no-fig'); }
  let figLast = null;

  addScene('.s-quote', (p) => {
    const g = seg(p, 0.03, 0.16, easeOut);
    qGlyph.style.opacity = g.toFixed(3);
    qGlyph.style.transform = `translateY(${((1 - g) * 26).toFixed(1)}px)`;

    const t = seg(p, 0.12, 0.38, easeOut);
    qText.style.opacity = t.toFixed(3);
    qText.style.transform = `translateY(${((1 - t) * 30).toFixed(1)}px)`;

    qRule.style.transform = `scaleX(${seg(p, 0.40, 0.60, easeInOut).toFixed(4)})`;
    const n = seg(p, 0.54, 0.66, easeOut);
    qName.style.opacity = n.toFixed(3);
    qName.style.transform = `translateY(${((1 - n) * 14).toFixed(1)}px)`;
    const c = seg(p, 0.58, 0.70, easeOut);
    qCtx.style.opacity = c.toFixed(3);
    qCtx.style.transform = `translateY(${((1 - c) * 14).toFixed(1)}px)`;

    if (hasFig) {
      const f = seg(p, 0.60, 0.86, easeOut);
      bigFigure.style.opacity = Math.min(1, f * 3.5).toFixed(3);
      const v = (FIG_TARGET * f).toFixed(FIG_DEC);
      if (v !== figLast) { figVal.textContent = v; figLast = v; }
    }
  });

  /* ═══════════ MESURE GLOBALE ═══════════ */
  let docH = 1;
  function measure() {
    vh = innerHeight; vw = innerWidth;
    if (!staticMode) {
      measureScenes();
      measureListings();
    }
    if (!staticMode) refreshDraws();
    docH = wrapper.scrollHeight;
    if (!staticMode) document.body.style.height = docH + 'px';
    cacheReveals();
  }

  /* ═══════════ RENDU ═══════════ */
  function render(pos) {
    if (!staticMode) {
      wrapper.style.transform = `translate3d(0, ${-pos.toFixed(1)}px, 0)`;
      renderScenes(pos);
    }
    checkReveals(pos);
    document.body.classList.toggle('is-scrolled', pos > vh * 0.08);
  }

  function frame() {
    if (!paused) {
      target = scrollY;
      current = staticMode ? target : lerp(current, target, 0.085);
      if (Math.abs(current - target) < 0.05) current = target;
      render(current);
    }
    requestAnimationFrame(frame);
  }

  /* ancres */
  $$('a[data-nav], a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || !id.startsWith('#')) return;
      const el = $(id);
      if (!el) return;
      e.preventDefault();
      scrollTo({ top: docTop(el), behavior: staticMode ? 'smooth' : 'auto' });
    });
  });

  /* ═══════════ PRELOADER / BOOT ═══════════ */
  const loader = $('#loader'), loaderBar = $('#loaderBar');
  const loaderWordmark = $('.loader-wordmark');
  const HANDOFF_MS = 900;
  function handOffWordmark() {
    const target = $('.dock-wordmark');
    if (!target || !loaderWordmark) return;
    document.body.classList.add('handoff');
    const from = loaderWordmark.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width) { document.body.classList.remove('handoff'); return; }
    const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
    const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
    loaderWordmark.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${(to.width / from.width).toFixed(4)})`;
    setTimeout(() => {
      loaderWordmark.classList.add('landed');
      document.body.classList.remove('handoff');
    }, HANDOFF_MS);
  }

  function boot() {
    measure();
    current = target = scrollY;
    requestAnimationFrame(frame);
    document.body.classList.add('is-ready');
    handOffWordmark();
    loader.classList.add('done');
    setTimeout(() => loader.remove(), 1400);
    addEventListener('load', measure, { once: true });
    let mt;
    $$('img').forEach((img) => {
      if (!img.complete) img.addEventListener('load', () => { clearTimeout(mt); mt = setTimeout(measure, 120); }, { once: true });
    });
  }

  if (!staticMode) document.body.classList.add('is-smooth');

  if (reduced) {
    loader.remove();
    document.body.classList.add('is-ready');
    boot();
  } else {
    const t0 = performance.now(), dur = 700;
    const timer = setInterval(() => {
      const p = clamp((performance.now() - t0) / dur, 0, 1);
      loaderBar.style.transform = `scaleX(${(1 - Math.pow(1 - p, 2)).toFixed(4)})`;
      if (p >= 1) { clearInterval(timer); setTimeout(boot, 60); }
    }, 16);
  }

  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 200); });

  /* hook de debug (captures outillées) */
  window.__ea = {
    scrub(y) { paused = true; current = target = y; scenes.forEach((s) => (s.lastP = -1)); render(y); },
    resume() { paused = false; }
  };
})();
