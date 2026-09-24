---
name: site-immo-skill
description: Génère un site vitrine one-page ultra animé pour une agence immobilière en répliquant EXACTEMENT le template « Site Immo » (scroll scrubé, hero en fondu enchaîné, rail horizontal de biens avec prix, liste numérotée de services, accent terracotta unique) à partir de 7 questions courtes posées en formulaire à cocher. Utiliser dès que l'utilisateur veut créer un site pour une agence immobilière avec ce template, ou décliner Site Immo pour un nouveau prospect immobilier.
---

# Skill « Site Immo » — réplique exacte, contenu adaptable

Ce skill produit un site **identique au pixel et à l'animation près** au
démonstrateur du template Site Immo. Même philosophie que le skill frère
*site-immersif-skill* (moteur générique + contenu qui se décline), mais
une chorégraphie **entièrement différente**, pensée pour l'immobilier :
direction visuelle « développeur immobilier premium » (photographie plein
cadre en tons mats, accent terracotta unique, typographie chuchotée à
monumentale, boutons fantômes texte+flèche, aucune ombre ni dégradé,
aucun élément arrondi hors nav/badges) — inspirée du langage visuel de
studios comme Aker ou Aman Resorts.

La garantie de fidélité vient d'une règle absolue : **les fichiers du
moteur sont copiés depuis `assets/`, jamais réécrits, jamais
« réinterprétés »**. Seul `content.js` (textes + visuels), et
éventuellement l'accent dans `styles.css`, changent.

Dossier du skill : `assets/` contient les fichiers canoniques :
`index.html`, `app.js`, `styles.css`, `content.example.js`, `serve.mjs`.

**Différence structurelle avec site-immersif-skill** (pour qui compare
les deux) : pas de nuage de 10 photos en hero (ici deux photos en fondu
enchaîné), pas de galerie masonry/bento (ici un rail horizontal de biens
avec prix, qui glisse latéralement pendant que le scroll reste vertical),
pas de rideau de lames/compteur odomètre (ici une liste numérotée
révélée en cascade, sans scène épinglée), pas de traînée d'images sous
la souris. 6 scènes au lieu de 8 — la dramaturgie est plus sobre,
cohérente avec un secteur qui vend la confiance plus que la fête.

---

## Étape 0 — Les 7 questions, TOUTES en formulaire à cocher

**Aucune question ne se pose en texte libre dans le chat.** Tout passe
par `AskUserQuestion`, en cases à cocher, **DEUX appels successifs** (4
puis 3). Attends les réponses du premier avant le second, et ne
commence rien avant d'avoir les sept.

Pour les champs par nature libres (nom, quartiers, e-mail), on ne peut
pas deviner la réponse : proposer 2-4 options qui servent d'amorce, de
vraies pistes plausibles (jamais « Option A / Option B »), et compter sur
« Autre » — que l'outil ajoute toujours — pour la saisie réelle.

**Appel 1 — les 4 structurantes**

1. **Nom de l'agence ?** — sert de wordmark monumental (hero + footer),
   de slug de dossier et de signature. Si un domaine a déjà été donné,
   en proposer le nom en première option.
2. **Activité : vente, location, ou les deux ?** — 3 options (Vente
   seule · Location seule · Vente et location, recommandé). Tranche le
   vocabulaire de `services` et le ton de `hero.tagline`.
3. **Couleur d'accent ?** — Terracotta `#b75928` (défaut du template,
   fidèle à la référence, rien à changer) · Vert profond `#1f4a3a` ·
   Bleu nuit `#1c3350` · Personnalisée (le hex arrive par « Autre »).
   Un seul accent, jamais deux — c'est la règle du système.
4. **Quartiers desservis à Abidjan ?** — 3 pistes plausibles (ex. Cocody
   · Cocody, Riviera, Marcory · Toute la ville) + Autre. Nourrit
   `hero.tagline`, `manifesto.text` et les `location` des biens.

**Appel 2 — les 3 restantes**

5. **Adresse e-mail de contact ?** — proposer `contact@<domaine>` et
   `info@<domaine>` construits sur le nom donné en 1, + Autre.
6. **Avez-vous des biens réels à présenter (avec photos) ?** — Aucun,
   j'illustre avec des biens représentatifs · Quelques-uns, je complète
   · Oui, j'ai tout (biens + photos). Si biens réels sans photos :
   demander les caractéristiques (type, quartier, prix, m², pièces) en
   restant sur des cases à cocher courtes quand c'est possible, sinon
   noter que le champ est libre par nécessité.
   Les photos se complètent TOUJOURS depuis les banques d'images libres
   (Unsplash, Pexels) — voir 4.2. Ne jamais proposer de génération IA.
7. **Chiffres clés réels ?** (années d'expérience, biens vendus/loués,
   taux de satisfaction) — Je vous les donne (Autre) · Inventez des
   chiffres plausibles, à valider à la livraison. Si l'utilisateur ne
   répond rien de substantiel, ne pas bloquer : inventer, écrire, et
   lister à la livraison tout ce qui a été inventé.

**Ne jamais bloquer** : positionnement, manifeste, 4 services, témoignage,
objections implicites du secteur (délai de réponse, estimation gratuite)
se DÉDUISENT des réponses — ce sont des choix d'écriture, pas des
questions en plus. Faire valider à la livraison ce qui engage
l'utilisateur (chiffre du témoignage, réseaux sociaux, biens inventés).

| Réponse | Champs de `content.js` |
|---|---|
| 1 · nom | `brand.name`, `hero.wordmarkLine1/2`, `hero.kicker`, slug du dossier, `#footerName` |
| 2 · activité | `services.items`, `hero.tagline`, `nav` |
| 3 · accent | `--ember` dans `:root` de `styles.css` |
| 4 · quartiers | `hero.tagline`, `manifesto.text`, `listings.items[].location` |
| 5 · e-mail | `contact.email` |
| 6 · biens/photos | `listings.items[]`, source des visuels (étape 4) |
| 7 · chiffres | `stats[]`, `testimonial.figure` |

## Étape 1 — Copier les fichiers canoniques (VERBATIM)

```bash
mkdir -p <slug>/ && cp "SKILL_DIR/assets/index.html" \
  "SKILL_DIR/assets/app.js" \
  "SKILL_DIR/assets/styles.css" <slug>/
cp "SKILL_DIR/assets/content.example.js" <slug>/content.js
mkdir -p <slug>/images/
```

`<slug>/images/` est le dossier de dépôt du client ET la destination de
TOUTES les images du site : rien n'est hotlinké, tout est téléchargé en
local et référencé en chemin relatif (`images/hero-a.jpg`) dans
`content.js`.

**INTERDIT** : modifier `app.js` ou `index.html`. **`styles.css`** :
une seule valeur peut changer, rien d'autre : `--ember` dans `:root`
(étape 2). Toute autre envie de modification = erreur de méthode : le
template couvre déjà le besoin via `content.js`.

## Étape 2 — Accent (1 ligne, zéro find/replace)

Dans `:root` de `styles.css`, changer `--ember` pour la couleur choisie.
Le thème reste **clair** (c'est la seule variante de ce template — pas
de bascule sombre comme site-immersif-skill) : sur fond clair partout
sauf la nav pill et le footer, qui restent en `--char` (presque noir)
quelle que soit la personnalisation — ne pas y toucher.

## Étape 3 — Réécrire `content.js` (la SEULE écriture créative)

Ouvre `<slug>/content.js` : la moitié haute (`window.SITE_CONTENT`) est
l'unique zone à réécrire — chaque champ y est commenté avec son rôle.
La moitié basse (« INJECTION ») ne se modifie JAMAIS.

Règles de rédaction :
- `hero.wordmarkLine1` + `wordmarkLine2` : le nom de l'agence coupé en 2
  lignes courtes (il s'affiche jusqu'à 164px — un nom trop long casse la
  mise en page). Si le nom tient sur une ligne, répéter une partie sur
  la seconde ou reformuler (« Cabinet », « Immobilier »…).
- `hero.kicker` : format `NOM — VILLE`, tout en CAPS dans le texte final
  (le CSS gère la casse visuelle, mais écrire en clair reste lisible).
- `hero.tagline` : une phrase courte (≤ 12 mots), jamais centrée dans le
  code — elle est alignée à droite par design, ne pas la rallonger.
- `manifesto.text` : 2-3 phrases. Entre `[[…]]` : **2 à 4 mots maximum**
  — c'est un soulignement tracé au scroll sous une portion de texte, pas
  une phrase entière.
- `stats` : 3 à 4 objets `{n, suffix, lab}`. `n` est un entier (le
  compteur monte de 0 à `n`), `suffix` reste court (`+`, `%`, ou vide).
- `listings.items` : 6 à 10 biens. Chaque `price` est un texte libre
  (« 185 000 000 FCFA » pour une vente, « 650 000 FCFA/mois » pour une
  location) — le prix s'affiche toujours en accent (Ember), c'est le
  seul endroit où la couleur d'accent porte du texte.
- `services.items` : **4 lignes recommandées** (« 01 Vendre » style) —
  au-delà de 5 la liste perd son effet de liste courte et lisible.
- `testimonial` : `quote` sans guillemets (la scène les dessine),
  `figure` un résultat chiffré plausible (ex. `+45` jours pour une
  vente), `author` reste `[PRÉNOM NOM] — [FONCTION]` tant que le vrai
  client n'a pas validé — ne jamais inventer un nom de famille propre.
- Aucune chaîne du fichier d'exemple ne doit survivre (pas de
  « [Nom de l'Agence] », pas de biens placeholder Cocody/Marcory/etc.
  laissés tels quels).

## Étape 4 — Les visuels

Formats par emplacement (NE PAS improviser d'autres ratios — les scènes
calculent leurs transformations dessus) :

| Slot | Qté | Format |
|---|---|---|
| `hero.images[0]` et `[1]` | 2 | 1800×1200 (3:2), plein cadre — photo A visible au repos, B apparaît au fondu |
| `listings.items[].img` | 6 à 10 | 800×600 (4:3) — extérieur ou intérieur du bien |

Soit **8 à 12 visuels au total** — nettement moins que site-immersif-skill
(40) : ce template n'a ni nuage de photos flottantes ni traînée sous la
souris, la sobriété fait partie du design.

### 4.1 — Les photos du client (toujours en premier)

Si l'utilisateur a annoncé des biens réels avec photos (question 6),
inventorier `<slug>/images/` : `ls` + dimensions réelles de chaque
fichier, les affecter aux slots en respectant les ratios. Optimiser :
max 1600 px sur le grand côté, JPEG qualité ~78.

### 4.2 — Banques d'images libres (Unsplash / Pexels) — LA source

**Aucune image de ce skill n'est générée par IA.** Tout ce qui manque
après les photos du client vient d'Unsplash ou de Pexels, point. Pour
l'immobilier, chercher des requêtes anglaises précises et cohérentes
entre elles (même registre architectural) : `modern villa exterior`,
`luxury apartment interior`, `african city skyline aerial`,
`residential building facade`. Éviter tout mélange de registres
(pas de photos touristiques/festives — ce template est sobre et
architectural, pas lifestyle).

Méthode (identique à site-immersif-skill) :
1. Rechercher sur `https://unsplash.com/s/photos/<requête-en-anglais>`.
2. Extraire les URLs des `<img>` rendus via JS (`document.querySelectorAll('img')`,
   filtrer `images.unsplash.com`, couper au `?`).
3. Construire une planche-contact HTML (grille, servie en HTTP local)
   pour curer la direction artistique avant d'assigner — garder la même
   lumière, le même registre « architecture premium », pas de mélange
   jour/nuit ou moderne/rustique.
4. Recadrer au format exact du slot par l'URL :
   `?w=<L>&h=<H>&fit=crop&crop=entropy&q=78&fm=jpg` (`crop=faces` si des
   personnes sont visibles).
5. Vérifier chaque URL (HTTP 200 + `content-type: image/*`) puis
   **télécharger** dans `<slug>/images/`. Aucune URL distante ne doit
   subsister dans `content.js` livré (hors `brand.socials`).

**`source.unsplash.com` est arrêté (503) — ne jamais l'utiliser.**
`picsum.photos` uniquement en filet de sécurité si tout le reste échoue
— jamais pour la livraison finale (catalogue générique, pas assez
« immobilier » pour ce registre).

## Étape 5 — Servir

Copier `SKILL_DIR/assets/serve.mjs` vers `.claude/serve-<slug>.mjs`
(dans le projet), y remplacer `ROOT` (chemin absolu du dossier du site)
et le port (un port libre 4385+), puis ouvrir la preview.

## Étape 6 — Vérification obligatoire (aucune livraison sans ça)

Le moteur expose `window.__ea.scrub(y)` (fige la page à la position `y`)
et `window.__ea.resume()`. Utiliser `docTop()` (répliqué ci-dessous) pour
viser précisément chaque section plutôt que de deviner un offset :

```js
function docTop(el){let t=0,n=el;while(n){t+=n.offsetTop;n=n.offsetParent;}return t;}
window.__ea.scrub(docTop(document.getElementById('biens')) + 1000);
```

Vérifier scène par scène, console ouverte (zéro erreur exigée côté
site — une erreur venant d'une extension Chrome n'est pas à corriger) :

- [ ] **Hero** : au repos (scroll 0), le texte (kicker, tagline,
      wordmark) est **immédiatement visible** en pleine opacité sur la
      photo A — rien à attendre. En scrollant, le texte s'efface tôt
      (avant 40 % de la scène) PUIS les deux photos se fondent l'une
      dans l'autre. Le texte ne doit jamais réapparaître pendant le
      fondu. Le repère « DÉCOUVRIR ↓ » s'efface dès les premiers % de
      scroll.
- [ ] **Chiffres clés** : bande simple sous le hero (pas une scène
      épinglée), chaque nombre compte de 0 à sa valeur cible quand il
      entre dans l'écran — vérifier que ça ne se déclenche qu'une fois
      (pas de re-comptage si on remonte puis redescend).
- [ ] **Manifeste** : texte en Lora serif, aligné à gauche (jamais
      centré), s'encre caractère par caractère ; le soulignement Ember
      se trace SOUS la portion `[[…]]` uniquement, jamais un ovale
      dessiné (ce n'est pas la même signature que site-immersif-skill).
- [ ] **Biens** : rail horizontal — le scroll VERTICAL de la page pilote
      une translation HORIZONTALE des cartes. Vérifier que la dernière
      carte est entièrement visible en fin de scène (pas coupée), que
      la barre de progression en bas se remplit de 0 à 100 % en phase
      avec le rail, et que chaque prix s'affiche en Ember.
- [ ] **Services** : liste numérotée révélée en cascade au scroll normal
      (PAS une scène épinglée) — filets hairline au-dessus de chaque
      ligne, numéro en gris (Smoke), nom en gros (poids 300).
- [ ] **Témoignage** : même grammaire que site-immersif-skill (guillemet
      → parole → filet → signature → chiffre qui monte), mais guillemet
      et citation en Lora italique/serif, chiffre en Ember.
- [ ] **Footer** : fond `--char` (presque noir) qu'importe l'accent
      choisi, rideau de lettres sur le nom de l'agence, liens sociaux
      réels.
- [ ] **Les scènes tournent aussi sur mobile** (`app.js` ne bascule en
      mode statique QUE sur `prefers-reduced-motion`). Tester en vrai
      iframe 320/375/414 px (pas l'émulateur du panneau, qui rapporte
      une largeur mise à l'échelle) : pas de scroll horizontal
      (`document.documentElement.scrollWidth <= innerWidth`), nav pill
      pleine largeur flottante en haut, rail de biens lisible carte par
      carte (une carte ~72vw de large, la suivante qui pointe au bord).

## Étape 7 — Livraison

Avant de livrer, vérifier qu'AUCUNE URL distante ne subsiste dans
`content.js` (`grep -n "https\?://" content.js` ne doit ressortir que
les liens de `brand.socials`) : toutes les images sont dans `images/`.

Récapituler : URL locale, dossier créé, choix appliqués (accent,
quartiers), et pour les visuels le détail de la provenance (combien de
photos du client, combien de banque libre). Rappeler que toute évolution
de contenu se fait dans `content.js` uniquement.
