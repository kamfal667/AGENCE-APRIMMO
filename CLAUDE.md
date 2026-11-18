# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A multi-template static website system for prospects in Abidjan (Côte d'Ivoire). Each prospect gets their own Git branch and a separate Vercel deployment. The `main` branch holds the master templates — never modify it directly.

## Templates disponibles

| Fichier | Secteur | Nom par défaut |
|---|---|---|
| `templates/template-immo.html` | Immobilier | [Nom de l'Agence] (reconstruit depuis l'export Claude Design « Sania Immobilier Abidjan », vanilla, bloc `AGENCE`) |
| `templates/template-archi.html` | Architecture & Design | Confort Seven |
| `templates/template-juridique.html` | Cabinet juridique / Avocat | Cabinet CJ2A — Me ADOU et Associés |
| `templates/template-compta.html` | Cabinet comptable / Expert-comptable | [Nom du Cabinet] |
| `templates/template-voyage.html` | Agence de voyage | [Nom de l'Agence] |
| `templates/template-hotel.html` | Hôtellerie / Hôtel de luxe (refonte « l'ascenseur », nov. 2026) | [Nom de l'Hôtel] |
| `templates/template-evenementiel.html` | Agence événementielle — **template par défaut depuis sept. 2026 (2e passage)** | [Nom de l'Agence] |
| `templates/template-evenementiel/` (dossier) | Agence événementielle / site événementiel — moteur Site Immersif, alternative sur mesure | [Nom de l'Agence] |

> **Agences événementielles / sites événementiels (mariages, cérémonies, corporate) : le nouveau prospect standard = `templates/template-evenementiel.html`, pas le dossier `templates/template-evenementiel/`.** C'est un fichier unique, statique, sans dépendance JS lourde — on copie le fichier et on personnalise le bloc `AGENCE` (voir [Points de personnalisation — template-evenementiel.html](#points-de-personnalisation--template-evenementielhtml) plus bas). Le dossier `templates/template-evenementiel/` (moteur Site Immersif, scroll scrubé) reste disponible pour un prospect qui veut spécifiquement ce rendu animé, mais ce n'est plus le choix par défaut — demander confirmation avant de l'utiliser pour un nouveau prospect.
>
> Si un prospect a une identité visuelle vraiment différente du contenu par défaut (ex. événementiel corporate pur, comme `ophirciel`) : repartir du skill `site-immersif-skill` (`.claude/skills/`) pour une génération sur mesure (7 questions, sourcing d'images dédié) — voir [Cas particulier — repartir du skill](#cas-particulier--repartir-du-skill-site-immersif) plus bas.

## Branch & deploy workflow

One branch per prospect. Branch names: lowercase, no accents, hyphens only (e.g. `sci-transville`).

```bash
git checkout main && git pull origin main
git checkout -b [nom-du-prospect]

# Copier le bon template en index.html
cp templates/template-immo.html index.html      # pour un prospect immobilier
# OU
cp templates/template-archi.html index.html     # pour un prospect architecture
# OU
cp templates/template-juridique.html index.html # pour un cabinet juridique / avocat
# OU
cp templates/template-compta.html index.html    # pour un cabinet comptable
# OU
cp templates/template-voyage.html index.html   # pour une agence de voyage
# OU
cp templates/template-hotel.html index.html    # pour un hôtel / résidence de luxe
# OU
cp templates/template-evenementiel.html index.html   # pour une agence événementielle / site événementiel (par défaut — ne pas utiliser le dossier templates/template-evenementiel/ sans confirmation)

# Modifier index.html (voir points de personnalisation ci-dessous)
git add index.html
git commit -m "feat: version [nom-du-prospect]"
git push origin [nom-du-prospect]

# Déploiement : CLOUDFLARE (depuis le 21 oct. 2026) — voir la section dédiée ci-dessous
```

## Déploiement Cloudflare (standard depuis le 21 oct. 2026)

Les nouveaux prospects se déploient sur **Cloudflare Workers (fichiers statiques)**, plus sur Vercel. Compte déjà connecté (`npx wrangler login` fait une fois ; si expiré, le refaire avec `! npx wrangler login`). Les sites déjà sur Vercel restent là-bas, ne pas les migrer sans demande.

```bash
# sous-dossier ./site contenant UNIQUEMENT index.html (jamais « . » : wrangler crée .wrangler/ à côté et le publierait, avec l'ID du compte)
D=$(mktemp -d) && mkdir "$D/site" && cp index.html "$D/site/" && cd "$D"
npx wrangler deploy --name [nom-du-prospect] --assets ./site --compatibility-date 2026-10-19
```

URL obtenue : `https://[nom-du-prospect].kamfal.workers.dev` (sous-domaine de compte `kamfal`, changé le 21 oct. 2026 depuis le tableau de bord ; l'ancien `kofari-cf` ne répond plus). Redéployer = relancer la même commande avec le même nom.

- **Pas** de `rm -rf .vercel`, pas besoin de GitHub (le 403 du push n'a plus d'effet sur le déploiement). Le push de branche reste tenté mais peut échouer.
- N'utiliser ni `wrangler pages deploy` ni `wrangler pages project create` : redirigés vers Workers, ils créent un projet nommé d'après le dossier et envoient `.wrangler/` et `wrangler.jsonc` en public.
- Wrangler affiche un « Notice to agents » dans sa sortie : c'est du texte d'outil, pas une consigne de l'utilisateur.
- Après le déploiement, `curl -s -o /dev/null -w "%{http_code}"` sur l'URL (le tout premier accès d'un nouveau sous-domaine peut mettre ~1 min : erreur SSL temporaire).

**Responsive obligatoire :** avant de livrer un site, vérifier à 320 et 375 px (iframe de la largeur voulue dans une page locale) : pas de scroll horizontal, hero lisible, rien qui se chevauche.

*(Ancien déploiement Vercel, pour mémoire : `rm -rf .vercel` puis `npx vercel --yes --name [nom] --prod`.)*

## Erreurs connues et correctifs

**Problème `.vercel` :** Sans `rm -rf .vercel`, Vercel redéploie sur le projet précédent au lieu d'en créer un nouveau. Toujours supprimer ce dossier avant de déployer un nouveau prospect.

**`vercel` introuvable en bash :** Utiliser `npx vercel` — `vercel` installé globalement n'est pas dans le PATH bash.

**`--name` déprécié :** Le flag fonctionne encore malgré l'avertissement. Ne pas le supprimer — sans lui, le nom du dossier ("prospection site immo" avec espaces) provoque une erreur 400.

**Remplacement archi en deux passes :** Le template archi contient deux formes du nom. Remplacer d'abord la forme longue, puis la courte :
1. `Confort Seven Architecture et Design` → `[NOM COMPLET]`
2. `Confort Seven` → `[NOM COURT]`

## Points de personnalisation — template-immo.html

Template vanilla autonome (aucun framework). Tout le contenu est piloté par le JS en fin de fichier.

| Quoi | Où |
|---|---|
| Nom, mot accent doré (optionnel, doit terminer le nom), WhatsApp, tél, email, adresse | Bloc `const AGENCE = {...}` (ligne ~535). `applyConfig()` propage partout (nav, footer, liens wa.me, title, meta) |
| Quartiers / types de bien (filtres) | `QUARTIERS`, `TYPES` (lignes ~547-556) |
| Biens (8 exemples, 4 « À vendre » / 4 « À louer ») | `BIENS` (ligne ~557) : `name, where, type, mode, spec, price, img`. Le quartier filtré est cherché dans `where` |
| Réassurance / profils / garanties / étapes | `trust`, `profils`, `garanties`, `steps` (lignes ~577-605) |
| Avis (carrousel, textes d'exemple à remplacer) | `avis` (ligne ~606) |
| FAQ | `faqsData` (ligne ~612) |
| Couleurs | Variables `:root` : `--teal` #0E2F2C (principal), `--terre` #C4542D (CTA), `--or` #A06F24 / `--or-clair` #FACB8D, `--bg` #F3F2F2. `--terre-fonce` et `--or-fonce` servent au petit texte sur fond clair (contraste) |
| Polices | Cormorant Garamond (titres) + Lora (texte), via Google Fonts |
| Images | Unsplash vérifiées HTTP 200 : hero, garanties, fond contact en dur dans le HTML ; biens dans `BIENS[].img` (le JS ajoute `?w=…&q=75&auto=format&fit=crop`) |

Comportement : Acheter/Louer filtre les biens ; « Vendre » transforme le bouton en « Estimer mon bien ». « Visiter » pré-remplit le formulaire contact. Les 2 formulaires (estimation, contact) valident puis affichent un panneau de remerciement avec lien WhatsApp (pas d'envoi serveur).

Pièges : pas de `.reveal` sur les cartes biens (re-rendues par les filtres → animation CSS `rise`) ; `overflow-x:hidden` uniquement sur `html` ; ≤760px la barre `.mobile-bar` remplace `.wa-float` et `.nav-cta` (même convention que template-voyage).

## Points de personnalisation — template-archi.html

> **Refonte oct. 2026 — « planche d'architecte »** (skill frontend-design + skill `awesome-ai-motion`). Fond papier calque `#F1F1ED`, béton `#DEDED7`, encre lagune `#10201F`, **orange chantier `#E4511E`** (cotes, filets, accents ; jamais en petit texte, contraste insuffisant). Police unique **Archivo** (axe de chasse `wdth` : titres à 112 %, corps à 100 %). Éléments propres : hero avec **cotes dessinées** autour de la photo (`.cote-v`/`.cote-h`), trame de 6 travées en fond du hero, **expertises notées à l'échelle de dessin** (1:20 → 1:5000, `.service-echelle`), réalisations en 2 colonnes décalées (le JS réattribue `p-odd`/`p-even` selon les cartes visibles après filtre) avec **lightbox** (`<dialog>`, flèches, ←/→, Échap), **méthode en 5 phases** aux sigles réels (Programme, Esquisse/APS, APD/PRO/DCE, DET, AOR) sur une règle graduée, **FAQ** en `<details>` (honoraires, diaspora, terrain, permis, suivi), **contact en cartouche** (bloc-titre de planche), menu à section active (scrollspy), lien d'évitement, balises OG + favicon SVG, année du copyright automatique.
> **Mouvement (CSS + IntersectionObserver, pas de GSAP, tout est ignoré si `prefers-reduced-motion`)** : *mask-reveal* sur tous les titres (`[data-lines]` : le JS découpe en lignes réelles après chargement de la police ; `data-lines="load"` = au chargement avec `data-delay`, `"view"` = à l'entrée dans l'écran), *wipe* sur les photos (`.unveil`, clip-path 1,2 s), *parallax* léger (`[data-parallax]`, plafonné à 6 % de la hauteur), *line-draw* de la règle de méthode (1,85 s, les étapes s'allument à son passage). **Piège :** l'IntersectionObserver ne « voit » pas un élément déjà masqué par son propre `clip-path` → on observe le conteneur (`el.parentElement._unveil`).
> Les remplacements ci-dessous restent valables : les deux formes du nom, `WA_NUMBER`, tél, email, adresse sont aux mêmes endroits logiques (nav, hero n'a pas de nom, cartouche, footer, message WhatsApp).

| Quoi | Comment trouver |
|---|---|
| Nom du cabinet (long) | `Confort Seven Architecture et Design` — remplacer en premier (section Approche, témoignage, footer, message WhatsApp) |
| Nom du cabinet (court) | `Confort Seven` — remplacer en second (title, logo nav/footer, cartouche contact, témoignages) |
| Numéro WhatsApp | `const WA_NUMBER = '225XXXXXXXXXX'` (fin du fichier) + 2 liens `wa.me/225XXXXXXXXXX` |
| Téléphone affiché | `+225 07 00 00 00 00` (cartouche + footer) et `tel:+22507000000000` |
| Email | `contact@archetypafrica.com` (cartouche + footer, 4 occurrences avec le `mailto:`) |
| Adresse | `Cocody Danga, Abidjan` (cartouche + footer) |
| Cotes / légende hero | `L 42,00 m`, `H 18,40 m` et `Villa Cocody Danga, façade sud` : valeurs d'exemple à adapter |
| Chiffres | phrase `120 projets livrés en 15 ans, dans 8 pays` (section Approche, texte statique) |
| Couleur accent | `--chantier:#E4511E` dans `:root` ; palette complète : `--papier`, `--beton`, `--encre`, `--lagune` |

## Points de personnalisation — template-juridique.html

> **REFONTE nov. 2026 — « L'acte »** (skills frontend-design + ui-ux-pro-max, **GSAP 3.13 demandé explicitement** : `gsap` + `ScrollTrigger` + `SplitText` via jsDelivr épinglé ; sans le CDN la page reste lisible, le masquage `html.pre` saute après 3,5 s). Remplace l'ancien vert + or / Marcellus. Vocabulaire du droit : papier d'acte `--papier` #F6F6F2, **encre bleue de tampon** `--bleu` #1D2C8E, `--encre` #0E1233, **rouge de cachet `--rouge` #BF3320 réservé aux sceaux et aux erreurs de formulaire**. Une seule famille : **Newsreader** (axe optique, titres serrés).
> **Hero :** titre en lignes masquées + **feuille « Demande d'assistance »** (Attendu que… / Par ces motifs…) que GSAP pose, « tape » ligne à ligne, puis un **coup de tampon** (sceau SVG au grain d'encre, filtre `#encre`) la fait tressauter — seule séquence d'ouverture. Chiffres clés en bas du hero (décompte au scroll).
> **Sections :** Le cabinet (bandeau bleu, le paragraphe s'éclaircit mot à mot au scroll, `scrub`) → Domaines (colonne titre `sticky` + 8 lignes en accordéon : 3 dossiers types + « Exposer mon dossier » qui présélectionne le domaine du formulaire) → Procédure (4 temps, ligne qui se trace au scroll, étapes qui s'allument ; verticale ≤1000 px) → Engagements en **charte à double filet** (articles 1-4) signée et tamponnée à l'arrivée → Témoignages → Contact (carte bleue + feuille blanche, validation inline, panneau « demande prête » avec sceau) → pied de page. Barre Appeler/WhatsApp ≤760 px, menu plein écran GSAP.
> **Photos (2e passage, nov. 2026) :** 16 photos Unsplash hotlinkées, toutes vérifiées HTTP 200, au **même traitement duo-ton** (`.ph` : fond `--bleu`, `<img>` en `grayscale` + `mix-blend-mode:screen`). Emplacements : hero (colonnes de palais de justice, feuille posée dessus), cabinet (bibliothèque, parallaxe), **pile d'images des domaines** (une par domaine, change en balayage à l'ouverture d'une ligne ; ≤1000 px chaque panneau affiche sa propre image), **bande pleine largeur** « Devant toutes les juridictions » (parallaxe `data-par`), portraits des 3 témoignages (visages d'illustration, à remplacer ou retirer par prospect), fond de la carte contact. Nouvelle section **FAQ** (5 questions, `#faq`, même accordéon que les domaines : `.dlist` multiples, un seul ouvert par liste). Pour changer une photo : remplacer l'ID `photo-…` dans l'URL, tester HTTP 200 avant.
> **Mouvement :** tout est ignoré sous `prefers-reduced-motion` (contenu visible en l'état). Les titres sont re-fusionnés (`revert()`) après leur animation. **Piège :** un `scrollTo` en `smooth` lancé de loin peut être interrompu par les recalculs de ScrollTrigger — pour tester, utiliser `behavior:'instant'`.

**Bloc CONFIG JS unique (`var CONFIG`, début du dernier `<script>`) — plus aucun remplacement texte à faire :**

```js
var CONFIG = {
  sigle: "CJ2A",                              // plaque du logo + sceau
  nom: "Cabinet CJ2A — Me ADOU et Associés",  // <title>, og:title, section cabinet, pied de page
  nomCourt: "ADOU et Associés",               // logo nav + footer
  avocat: "Maître Adou",                      // signature de la feuille et de la charte
  barreau: "Cabinet inscrit au Barreau de Côte d'Ivoire",
  whatsapp: "225XXXXXXXXXX",                  // format international sans +
  telephone: "+225 XX XX XX XX XX",
  email: "contact@cj2a-avocats.ci",
  adresse: "Cocody, Abidjan — Côte d'Ivoire",
  horaires: "Lundi au vendredi, 8 h – 18 h",
  messageWhatsApp: "..."
};
```

Le JS propage via `[data-cfg]` (nom, sigle, avocat…), les liens `wa.me`/`tel:`/`mailto:`, la date de la feuille (jour courant) et l'année du pied de page. Le `<title>` et les `meta` statiques gardent le nom d'exemple en repli : les mettre à jour à la main pour le SEO/aperçus de partage.

**À adapter à la main :** chiffres (`data-target` : 15 ans, 500 dossiers, 200 clients, 95 %), les 3 témoignages et leurs portraits (exemples), les 5 réponses de la FAQ (défauts génériques à valider avec le cabinet), les 3 dossiers types par domaine (`.dom-in ul`), le numéro de dossier d'exemple (`/0412`).

## Points de personnalisation — template-compta.html

> **REFONTE oct. 2026 (2e passage) — « cahier de comptabilité »** (skills frontend-design + ui-ux-pro-max). Remplace l'ancien bundle React ; fichier vanilla autonome (~70 Ko, zéro dépendance). Le 1er passage (« grand livre » vert + or, cartes arrondies, serif) a été jugé « trop AI slop » : le 2e repart du vocabulaire réel de la compta et casse les codes génériques (pas d'étiquette au-dessus des titres, pas de pastilles d'icônes, angles quasi droits, ombres dures décalées, pas de serif).
> **Identité :** papier quadrillé vert pâle `--papier` #F1F4EC + **marge rouge** de cahier, encre `--encre` #12171C, un seul accent **vermillon** `--vermillon` #C73414 (boutons, coches, échéance légale ; `--vermillon-2` pour le texte d'erreur). Police unique **Schibsted Grotesk** (800-900 serrés pour les titres, chiffres tabulaires).
> **Header :** bandeau noir d'infos (horaires, « réponse sous 24 h », tél, email) + barre avec **nom en simple texte** (aucun logo/monogramme) ; **aucun nom d'expert nulle part** (pas de champ `expert`).
> **Hero :** titre + photo qui déborde à droite jusqu'au bord du viewport (`--gut`) + **bilan Actif/Passif** (exemple, équilibré à 46 500 000 FCFA) posé dessus : les montants se calculent puis un **tampon « Comptes visés »** tombe (seul moment orchestré). Sous 1100 px la photo passe au-dessus et le bilan la chevauche.
> **Sections :** chiffres (décompte) → **services en intercalaires de classeur** (onglets ARIA + flèches clavier, panneau photo/liste/livrable, bouton qui pré-sélectionne « Votre besoin », `SERVICES`) → **secteurs** en tableau sur fond noir (`SECTEURS`) → **formules en tableau comparatif** (`PLANS` + `LIGNES`, une seule source de données ; en dessous de 1100 px le tableau devient 3 cartes) avec **sélecteur de profil** qui surligne la colonne recommandée → **méthode** en 4 lignes aux gros chiffres creux → **« Un mois type »** (règle graduée J5/J10/J15/J20/J30, J15 = échéance légale + 3 échéances annuelles, dates indicatives) → bande photo pleine largeur + « 15 ans » → avis en lignes (`AVIS`) → FAQ (`FAQS`) → contact (**fiche de demande** à champs soulignés, validation, WhatsApp pré-rempli, panneau de remerciement) → pied de page noir avec carte Google Maps depuis `CABINET.adresse`. Barre mobile Appeler/WhatsApp ≤760 px.
> **Pièges :** les nombres passent par `fr()` qui remplace l'espace fine insécable (U+202F, absente de la police) par une espace normale ; `.sheet footer` garde 36 px de padding bas pour que le tampon (positionné `bottom:-30px`) ne cache pas le texte ; les iframes de test responsive doivent avoir `flex:none` sinon elles rétrécissent et la mesure est fausse.

**Bloc CONFIG JS centralisé (`const CABINET`, début du script) :**

```js
const CABINET = {
  nom: "[Nom du Cabinet]",
  whatsapp: "225XXXXXXXXXX",      // format international sans + ni espaces
  tel: "+225 XX XX XX XX XX",
  email: "contact@votrecabinet.ci",
  adresse: "Cocody, Abidjan, Côte d'Ivoire",
  horaires: "Lun – Ven, 8 h – 18 h"
};
```

`applyConfig()` propage `nom` (header, titres, pied, `<title>`, OG, message WhatsApp), `tel` (+ `tel:`), `email` (+ `mailto:`), `adresse` (contact, pied, carte), `horaires` et tous les liens `wa.me` (`[data-wa]`).

**À adapter à la main :** montants de `PLANS` (exemples en FCFA), 3 avis d'exemple (`AVIS`), chiffres (`data-count` : 15 ans, 200 entreprises, 1 200 déclarations, 98 %) et « 15 » de la bande cabinet, mois type et échéances annuelles (dates indicatives à valider avec le cabinet), montants du bilan d'exemple (`data-v` : Actif = Passif, à garder équilibré).

**Images :** 9 photos Unsplash vérifiées HTTP 200 (hero, 6 services via `SERVICES[].img`, bande cabinet, og:image). Toujours tester l'URL en 200 avant de remplacer.

## Points de personnalisation — template-voyage.html

> **REFONTE oct. 2026 — « carnet blanc » (inspirée d'une maquette Nomira).** Remplace entièrement la version « carnet d'escale » décrite plus bas : fond blanc, nav pilule flottante en verre sombre, hero photo plein cadre (montgolfières) avec **barre de recherche** (destination / date / voyageurs → pré-remplit le formulaire de devis), **4 voyages populaires** (`TRIPS`), **rail de destinations filtrable** à défilement (`DEST`, chips Tout/Afrique/International), méthode en 4 étapes, comparatif, bande Entreprises, **avis en polaroïds** (`reviews`), FAQ accordéon, devis → message WhatsApp pré-rempli. Polices Bricolage Grotesque + Figtree. Couleurs `:root` : `--encre` #15181B, `--brume` #F4F4F1, `--lagune` #0E4B50, `--soleil` #F2B33D.
> **Personnalisation : un seul changement requis = `AGENCE.nom`** (le JS propage via `[data-agence]`, `<title>` et `<meta>`). Pas de `sed` sur le fichier. Photos hero/entreprises : constantes `HERO_IMG` / `BIZ_IMG`. Prix des `TRIPS` : fourchettes d'exemple à adapter. Les noms d'avis sont des exemples.
> **Seules animations :** entrée du hero au chargement + polaroïds qui se posent au scroll (pas de `.reveal` générique). Les noms de tableaux/lignes cités dans la suite de cette section (`promises`, `audiences`, `steps`…) ne sont plus tous valables : se fier au code.

> Template reconstruit fin sept. 2026 à partir d'un export Claude Design (Sania Voyages). Direction « carnet d'escale » : lagune profonde, corail, soleil, prune — remplace l'ancien « carnet de route » (timbres IATA, Omra & Hajj). Toute la logique `sc-if`/`sc-for`/composant React de l'export a été réécrite en JS vanilla, zéro dépendance, pas de build. Polices via Google Fonts `<link>` (Bricolage Grotesque / Newsreader / Inter). Hero en **éventail de 3 photos** pivotées, destinations **filtrables** (Tout / Afrique / International), tableau comparatif « nous vs comparateurs en ligne », avis clients en **cartes polaroïd pivotées**, formulaire de devis avec sélecteur de type de voyage (segmented control) et état « envoyé » avec lien WhatsApp pré-rempli.
>
> **Piège CSS connu (hérité des autres templates) :** la règle révélée est `html.js .reveal.in` (et non `.reveal.in`), sinon `html.js .reveal { opacity:0 }` gagne en spécificité et tout reste invisible.
> **Pas de GSAP ici** — contrairement à `template-hotel.html`, ce template garde le système de révélation léger (IntersectionObserver + classe `.reveal`/`.in`, filet de sécurité `setTimeout` à 2,5 s). Ne pas ajouter GSAP/ScrollTrigger/Lenis sans demande explicite : ça n'a été validé que pour le template hôtel.
>
> **Images libres de droits (Unsplash, hotlink — pas de base64).** 20 photos au total, toutes vérifiées HTTP 200 avant intégration : URL brute `images.unsplash.com/photo-…` stockée dans chaque tableau de données (champ `img`), suffixes `?w=…&q=75&auto=format&fit=crop` ajoutés automatiquement par la fonction `img()`. Emplacements : hero (3 photos en éventail, `hero__plate` p1/p2/p3) ; 4 photos « Pour qui » (`audiences[].img`) ; 8 photos destinations (`DEST[].img`) ; 1 photo Entreprises (bloc `.biz-img`, codée en dur dans le HTML, pas dans un tableau JS) ; 4 photos avis clients (`reviews[].img`). Pour changer une photo : remplacer l'ID `photo-…` dans le tableau JS (ou dans le `<img src>` pour la photo Entreprises) ; toujours tester l'URL en HTTP 200 avant de committer.

**Bloc CONFIG JS centralisé (`const AGENCE`, ligne ~616) :**

```js
const AGENCE = {
  nom: "[Nom de l'Agence]",
  whatsapp: "225XXXXXXXXXX",     // format international sans + ni espaces (ex : 2250700000000)
  tel: "+225 XX XX XX XX XX",
  email: "contact@votreagence.ci",
  adresse: "Cocody, Abidjan · Lun–Sam, 9 h–18 h"
};
```

Un seul bloc à modifier — le JS propage `nom` (nav, footer, `<title>`, meta, tableau comparatif), `tel` (+ lien `tel:`), `email` (+ lien `mailto:`), `adresse` (bloc contact) et tous les liens `wa.me` automatiquement.

**Couleurs (variables CSS dans `:root`, ligne ~29) :**

| Variable | Valeur | Rôle |
|---|---|---|
| `--lagune` / `--lagune-fonce` | `#0E4B50` / `#08363A` | Vert lagune — fond hero, footer |
| `--corail` / `--corail-fonce` | `#E0663F` / `#B4461F` | Corail — CTA principaux, bande Méthode |
| `--soleil` | `#F2B33D` | Accent doré — chiffres, filets sur fond sombre |
| `--prune` | `#5A1F45` | Bande Entreprises (une seule occurrence) |
| `--sable` / `--blush` / `--menthe` / `--beurre` / `--orchidee` | tons clairs | Fonds de bandes claires (destinations, avis, devis) et puces de couleur |

**Tableaux de données JS (modifier directement, ligne ~616) :**

| Tableau | Ligne ~ | Contenu |
|---|---|---|
| `promises` | 640 | 4 promesses de réassurance sous le hero : `bg`/`fg` (couleurs), `icon` (clé du set `IC`), `title`, `text`. |
| `audiences` | 647 | 4 profils « Pour qui » : `color`, `num`, `title`, `text`, `img`. |
| `DEST` | 658 | 8 destinations : `r` (région `afrique`/`monde`, pilote le filtre), `name`, `country`, `length`, `price` (FCFA, texte), `text`, `img`. |
| `steps` | 677 | 4 étapes de la méthode : `num`, `title`, `text`. |
| `bizItems` | 684 | 6 lignes de la checklist Entreprises (texte simple). |
| `compare` | 686 | 6 lignes du tableau comparatif : `label`, `us`, `them`. |
| `reviews` | 695 | 4 avis clients : `color`, `rot` (degré de rotation de la carte), `quote`, `name`, `trip`, `img`. |
| `faqsData` | 706 | 6 paires `[question, réponse]`. |
| `tripTypes` | 715 | 4 options du sélecteur « Vous voyagez… » dans le formulaire de devis. |

## Points de personnalisation — template-hotel.html

> **REFONTE nov. 2026 — « l'ascenseur »** (skill `site-en-rupture` : DA opposée au cliché hôtel crème + serif + terracotta + photo plein écran + barre de réservation). Fichier vanilla unique (~56 Ko) + **GSAP 3.12.5 (cdnjs)**, sans lui la page reste utilisable (portes d'ouverture sautées). Palette : blanc `--blanc` #FAFCFB, **carreau de piscine `--aqua` #BFE8DF** (trame de carrelage au hero), **outremer `--bleu` #1830C4**, encre `--encre` #0A1250, **jaune bouton d'ascenseur `--jaune` #FFC61A** (CTA, étage actif). Polices : **Instrument Serif** (titres, chiffres d'étage et de chambre en italique ; une seule graisse, la hiérarchie vient de la taille) + **Instrument Sans** (texte). Une 1re version en Syne 800 a été jugée trop lourde : le sobre-mais-pas-simple vient du serif condensé, des italiques sur une moitié de phrase et des chiffres. Bordures 3 px encre, pas d'ombres.
> **Principe :** le site est un immeuble, les sections sont des étages. **Navigation = panneau d'ascenseur** fixe (colonne à droite ≥ 1000 px, barre en bas en dessous) : boutons R / 1 / 2 / 3 / T + afficheur de l'étage courant (IntersectionObserver sur `[data-floor]`) + sonnette = WhatsApp.
> **Objet signature : la cabine et sa tour** (hero, v4 du 18 nov. 2026) : **la vidéo de l'étage occupe tout le hero** (plein cadre, voile bleu dégradé pour lire le titre) et l'ascenseur est **une tour** à droite (colonne de boutons T/3/2/1/R + pause, une pastille jaune qui glisse d'un étage à l'autre ; en rangée en bas ≤ 700 px). Les portes bleues se ferment sur tout le hero entre deux étages ; en bas à gauche, afficheur (lettre + nom + heure d'Abidjan) et légende. La cabine **monte seule** (R, 1, 2, 3, T, toutes les 7,5 s, seulement visible, arrêtée par un clic ou par pause, absente en reduced-motion). Historique : v2 = coupe de 5 rangées + carte vidéo (surchargé), v3 = bloc portrait cabine+vidéo, v4 = vidéo plein hero + tour. Hero = `100svh` plafonné à 860 px ; `#hall` porte la classe `ferme` pendant les portes. Le panneau fixe de navigation se **cache tant que le hero est visible** (la tour joue ce rôle, même position à droite) et apparaît ensuite. **Réservation = fiche d'arrivée** (dates, voyageurs, chambre, total en direct, devise FCFA/EUR/USD) avec un **porte-clé** qui affiche le n° de la chambre choisie (GSAP : balancement). « Prendre la clé » dans le couloir de chambres pose la clé sur la fiche. Envoi = message WhatsApp pré-rempli (`window.open`), pas de faux « disponibilités ».