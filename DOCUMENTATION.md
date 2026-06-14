# ARTFLOW — Documentation complète du projet

> Ce document explique **tout** ce dont vous avez besoin pour comprendre, lancer et faire évoluer le site ArtFlow.
> Rédigé pour les associés qui reçoivent le code pour la première fois.

---

## Table des matières

1. [Vue d'ensemble du projet](#1-vue-densemble-du-projet)
2. [Structure des fichiers](#2-structure-des-fichiers)
3. [Lancer le site — Installation pas à pas](#3-lancer-le-site--installation-pas-à-pas)
4. [Le fichier .env — Variables secrètes](#4-le-fichier-env--variables-secrètes)
5. [Le dossier node_modules — Explication simple](#5-le-dossier-node_modules--explication-simple)
6. [Le frontend — Ce que voit le client](#6-le-frontend--ce-que-voit-le-client)
7. [Le backend — Le serveur (server.js)](#7-le-backend--le-serveur-serverjs)
8. [L'agent IA Aria — Comment ça marche](#8-lagent-ia-aria--comment-ça-marche)
9. [La sécurité des paiements](#9-la-sécurité-des-paiements)
10. [Les animations et le mode sombre](#10-les-animations-et-le-mode-sombre)
11. [Ajouter des œuvres ou des artistes](#11-ajouter-des-œuvres-ou-des-artistes)
12. [Mettre le site en ligne (déploiement)](#12-mettre-le-site-en-ligne-déploiement)
13. [Questions fréquentes](#13-questions-fréquentes)

---

## 1. Vue d'ensemble du projet

**ArtFlow** est une marketplace d'art abstrait contemporain en impression Fine Art.

### Ce que le site permet de faire

- **Explorer** un catalogue de 8 œuvres (extensible) avec filtres par style
- **Personnaliser** chaque œuvre : format (4 tailles) + cadre (5 finitions)
- **Visualiser** l'œuvre dans un intérieur simulé avant achat
- **Commander** avec un processus de paiement sécurisé en 3 étapes
- **Créer un compte** client ou artiste
- **Parler à Aria**, l'assistante IA qui guide les clients
- **Basculer** entre mode clair et mode sombre

### Type de site

C'est une **SPA (Single Page Application)** : une seule page HTML qui simule plusieurs pages grâce au JavaScript. Quand le client clique sur "Galerie", il ne charge pas une nouvelle page — le JavaScript cache/affiche les bonnes sections.

---

## 2. Structure des fichiers

```
artflow/
│
├── index.html          ← Toute la structure HTML du site (1 seul fichier)
├── style.css           ← Tout le design (couleurs, mise en page, animations)
├── script.js           ← Toute la logique (navigation, panier, paiement, IA...)
│
├── server.js           ← Le serveur Node.js (démarre le site + gère l'IA)
├── package.json        ← Liste des bibliothèques nécessaires
├── package-lock.json   ← Versions exactes des bibliothèques (généré auto)
│
├── .env                ← VOS CLÉS SECRÈTES (à créer, ne jamais partager)
├── .env.example        ← Modèle du fichier .env (sans les vraies clés)
├── .gitignore          ← Fichiers à ne pas envoyer sur GitHub
│
├── node_modules/       ← Bibliothèques téléchargées automatiquement (ne pas modifier)
└── DOCUMENTATION.md    ← Ce fichier
```

---

## 3. Lancer le site — Installation pas à pas

### Prérequis

Vous devez avoir installé sur votre ordinateur :
- **Node.js** (version 18 ou plus) → https://nodejs.org
- Un terminal (Terminal sur Mac, PowerShell sur Windows)

### Étapes

**1. Ouvrir un terminal dans le dossier du projet**

```bash
cd chemin/vers/le/dossier/artflow
```

**2. Installer les bibliothèques**

Cette commande lit `package.json` et télécharge tout ce qu'il faut dans `node_modules/` :

```bash
npm install
```

> À faire une seule fois, ou après avoir reçu du nouveau code.

**3. Créer le fichier .env**

Copiez le fichier modèle et remplissez votre vraie clé API :

```bash
cp .env.example .env
```

Ouvrez `.env` et remplacez par votre vraie clé Anthropic :

```
ANTHROPIC_API_KEY=sk-ant-votre-vraie-clé-ici
PORT=3000
```

**4. Démarrer le serveur**

```bash
npm start
```

**5. Ouvrir le site**

Allez sur → **http://localhost:3000**

> Pour arrêter le serveur : appuyez sur `Ctrl + C` dans le terminal.

### En mode développement (redémarrage automatique)

```bash
npm run dev
```

Avec cette commande, le serveur redémarre automatiquement chaque fois que vous modifiez un fichier. Pratique pour développer.

---

## 4. Le fichier .env — Variables secrètes

### C'est quoi ?

Le fichier `.env` contient des informations **confidentielles** que vous ne voulez pas écrire directement dans le code (car le code peut être partagé sur GitHub, envoyé par mail, etc.).

### Ce qu'il contient

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxx
PORT=3000
```

| Variable | Rôle |
|---|---|
| `ANTHROPIC_API_KEY` | La clé secrète pour utiliser l'IA Claude (Aria). À obtenir sur console.anthropic.com |
| `PORT` | Le numéro du port sur lequel le site tourne. 3000 par défaut. |

### Règles importantes

- **Ne jamais partager ce fichier** par mail, WhatsApp, GitHub, etc.
- Il est automatiquement ignoré par Git grâce au `.gitignore`
- Si vous perdez la clé API, vous pouvez en créer une nouvelle sur https://console.anthropic.com

### Comment obtenir une clé API Anthropic

1. Aller sur https://console.anthropic.com
2. Créer un compte ou se connecter
3. Aller dans "API Keys" → "Create Key"
4. Copier la clé et la coller dans votre fichier `.env`

> La clé commence toujours par `sk-ant-`

---

## 5. Le dossier node_modules — Explication simple

### Analogie

Imaginez que votre site est une cuisine. Plutôt que de fabriquer vous-même vos couteaux, vos casseroles, votre four — vous les achetez au magasin. `node_modules` c'est **l'armoire à outils** où sont rangés tous ces ustensiles.

### Comment ça fonctionne

Quand vous faites `npm install`, Node.js lit `package.json` et télécharge automatiquement :

```json
"express"           → Le serveur web (sert les pages aux visiteurs)
"@anthropic-ai/sdk" → Les outils pour parler à l'IA Claude
"dotenv"            → Lit votre fichier .env
"nodemon"           → Redémarre le serveur automatiquement (développement)
```

Mais chacun de ces 4 outils a lui-même besoin d'autres outils, qui ont besoin d'autres outils... Ce qui explique pourquoi vous vous retrouvez avec **115 packages** alors que vous n'en avez demandé que 4.

### Ce qu'il faut retenir

| Règle | Pourquoi |
|---|---|
| Ne jamais modifier les fichiers dans `node_modules/` | Vos modifications seront écrasées au prochain `npm install` |
| Ne pas envoyer `node_modules/` sur GitHub | Ce dossier pèse ~50 Mo, inutile de le partager |
| Si quelque chose ne marche pas, essayer `npm install` | Ça recrée le dossier proprement |
| Le dossier peut être supprimé sans risque | Il se recrée avec `npm install` |

---

## 6. Le frontend — Ce que voit le client

### Les 3 fichiers

#### `index.html` — La structure

C'est le squelette du site. Il contient toutes les sections (pages) du site :

- `page-home` — Page d'accueil (hero, étapes, galerie vedette, témoignages)
- `page-gallery` — Galerie complète des œuvres
- `page-artists` — Présentation des artistes
- `page-viz` — Outil de visualisation dans un intérieur
- `page-about` — À propos d'ArtFlow
- `page-contact` — Formulaire de contact
- `page-dashboard` — Espace personnel (client ou artiste)

Une seule page est visible à la fois. JavaScript gère le reste.

#### `style.css` — Le design

Contient tout ce qui concerne l'apparence :
- Les couleurs (or, noir, crème...)
- La mise en page (grilles, flexbox)
- Les animations (intro, hover, scroll)
- Le mode sombre
- Le responsive mobile

**Les couleurs principales sont définies en variables CSS :**

```css
--gold:     #c9a84c   ← Or (couleur signature ArtFlow)
--black:    #0a0a0a   ← Noir texte / fonds sombres
--white:    #f8f5f0   ← Blanc cassé / fond principal
--cream:    #f0ebe3   ← Crème / fonds secondaires
--charcoal: #2a2a2a   ← Anthracite
```

Pour changer une couleur sur tout le site : modifiez simplement ces variables.

#### `script.js` — La logique

Gère tout ce qui "bouge" ou "réagit" :
- Navigation entre les pages
- Ajout/suppression dans le panier
- Ouverture des modals (fiches produit, paiement, connexion)
- Calcul des prix (format + cadre)
- Validation des formulaires
- Sauvegarde de session (panier, utilisateur connecté)
- Animations d'entrée et de défilement

### Le système de navigation (SPA)

```javascript
// Pour aller sur une page :
goPage('gallery')   // Affiche la galerie
goPage('home')      // Retour à l'accueil
goPage('dashboard') // Espace client
```

Toutes les "pages" existent en même temps dans le HTML. JavaScript ajoute/enlève la classe `active` pour afficher celle voulue.

### Le catalogue des œuvres

Les œuvres sont dans un tableau JavaScript dans `script.js` :

```javascript
const ARTWORKS = [
  {
    id: 1,
    title: 'Aurora #3',
    artist: 'Lena Moreau',
    origin: 'France',
    style: 'fluid',
    basePrice: 89,
    formats: ['40×50', '50×70', '60×80', '80×100'],
    // ...
  },
  // ... 7 autres œuvres
]
```

Pour **ajouter une œuvre**, ajoutez un objet dans ce tableau.

---

## 7. Le backend — Le serveur (server.js)

### C'est quoi un serveur ?

Un serveur, c'est un programme qui tourne en permanence sur votre ordinateur (ou en ligne) et qui **répond aux demandes** des visiteurs. Quand un visiteur va sur votre site, son navigateur envoie une demande au serveur, qui lui renvoie la page.

### Ce que fait `server.js`

```
Visiteur                     Serveur (server.js)
   │                               │
   │── "Donne-moi la page" ──────► │── Envoie index.html
   │                               │
   │── "Parle à l'IA Aria" ──────► │── Appelle l'API Claude
   │                               │── Reçoit la réponse
   │◄── "Voici la réponse d'Aria" ─┤
```

### Le serveur fait 2 choses :

**1. Servir les fichiers statiques**
```javascript
app.use(express.static(path.join(__dirname)));
```
Quand le visiteur demande le site, il reçoit `index.html`, `style.css`, `script.js`.

**2. Gérer les appels à l'IA**
```javascript
app.post('/api/chat', async (req, res) => {
  // Reçoit la question du visiteur
  // L'envoie à l'API Claude
  // Renvoie la réponse à l'écran
});
```

### Pourquoi avoir un serveur ? (et ne pas appeler l'IA directement depuis le navigateur ?)

Si vous appeliez l'API Claude directement depuis le navigateur, n'importe qui pourrait voir votre clé API dans le code et l'utiliser à votre place (et vous faire payer des factures à votre insu). Le serveur agit comme **intermédiaire sécurisé** : la clé reste cachée côté serveur.

---

## 8. L'agent IA Aria — Comment ça marche

### Vue d'ensemble

Aria est un chatbot intelligent alimenté par **Claude Haiku** (le modèle rapide et économique d'Anthropic). Elle apparaît comme un widget en bas à droite de l'écran.

### Le flux d'une conversation

```
Client tape un message
       ↓
script.js envoie une requête POST à /api/chat
       ↓
server.js reçoit la requête avec l'historique de la conversation
       ↓
server.js appelle l'API Anthropic (Claude Haiku)
       ↓
Claude génère une réponse en français
       ↓
La réponse remonte jusqu'au navigateur
       ↓
Aria affiche le message dans le chat
```

### Le "System Prompt" — La personnalité d'Aria

Dans `server.js`, il y a un grand texte appelé `SYSTEM_PROMPT` qui dit à Claude comment se comporter :

```javascript
const SYSTEM_PROMPT = `Tu es Aria, l'assistante virtuelle d'ArtFlow...
- Tu connais tout le catalogue des œuvres et leurs prix
- Tu réponds toujours en français
- Tu guides les clients dans leurs choix
- Tu rassures sur la sécurité des paiements
- ...`
```

**Pour modifier le comportement d'Aria** (lui donner de nouvelles informations, changer son ton...) : modifiez ce texte dans `server.js`.

### Coût de l'IA

Chaque message envoyé à Aria coûte de l'argent (quelques centimes pour 1000 messages). Les tarifs sont sur https://anthropic.com/pricing. Claude Haiku est le modèle le moins cher, idéal pour un chatbot.

### Changer le modèle IA

Dans `server.js`, ligne du modèle :

```javascript
model: 'claude-haiku-4-5-20251001'  // Rapide et économique
// Alternatives :
// 'claude-sonnet-4-6'              // Plus intelligent, plus cher
// 'claude-opus-4-7'                // Le plus puissant
```

---

## 9. La sécurité des paiements

> **Important** : Le site est actuellement en mode **démonstration**. Les paiements sont simulés, aucun vrai argent n'est encaissé. Pour encaisser de vrais paiements, il faut intégrer Stripe (voir section 12).

### Les sécurités implémentées

#### Algorithme de Luhn
Avant d'accepter un numéro de carte, le site vérifie mathématiquement qu'il est valide grâce à l'algorithme de Luhn. C'est le même contrôle qu'effectuent les vraies banques.

```
Numéro tapé: 4532 1488 0343 6467
→ Le site calcule une somme de contrôle
→ Si le résultat n'est pas divisible par 10 : carte invalide
→ Évite les fautes de frappe et les numéros inventés
```

#### Détection automatique du type de carte
Le site reconnaît la carte à partir des premiers chiffres :

| Préfixe | Carte |
|---|---|
| Commence par `4` | VISA |
| Commence par `51` à `55` | Mastercard |
| Commence par `34` ou `37` | American Express |

L'icône correspondante s'illumine en or en temps réel pendant la saisie.

#### CVV masqué
Le code CVV est affiché en points (•••) comme un mot de passe, jamais en clair.

#### Vérification de la date d'expiration
La date est vérifiée côté client pour détecter les cartes expirées.

#### 3D Secure simulé
Après validation de la carte, une fenêtre de vérification bancaire s'affiche (comme le vrai SMS que votre banque vous envoie). En démo, le code est `1234`.

#### Badges de confiance
- SSL 256-bit
- PCI DSS (norme internationale de sécurité des paiements)
- 3D Secure
- "Données non stockées"

### Pour de vrais paiements : intégrer Stripe

Stripe est le service de paiement recommandé (utilisé par Airbnb, Amazon...). Pour l'intégrer :

1. Créer un compte sur https://stripe.com
2. Obtenir vos clés API Stripe
3. Ajouter `stripe` dans `package.json`
4. Remplacer la simulation dans `ckNext2()` par un vrai appel Stripe

---

## 10. Les animations et le mode sombre

### Animation d'intro

Quand un visiteur arrive sur le site, il voit une animation de 3 secondes :

1. Fond noir avec particules dorées flottantes (générées sur un canvas HTML5)
2. Logo "ARTFLOW" qui monte de derrière un masque
3. Une ligne dorée qui se déploie
4. La tagline *"L'art abstrait, chez vous."* qui apparaît en fondu
5. L'écran qui glisse vers le haut pour révéler le site

Un bouton "Passer" permet de sauter l'animation.

**Pour désactiver l'animation** : supprimer la balise `<div id="introScreen">` dans `index.html`.

**Pour changer la durée** : dans `script.js`, modifier :
```javascript
const exitTimer = setTimeout(doExit, 3300); // 3300 = 3,3 secondes
```

### Mode sombre

Le mode sombre est activé par le bouton ☀/🌙 dans la barre de navigation.

- La préférence est **sauvegardée** dans le navigateur (localStorage)
- Si le client ferme et rouvre le site, son choix est conservé
- Toutes les couleurs s'adaptent automatiquement

**Fonctionnement technique** : quand le client clique, JavaScript ajoute/enlève la classe `dark` sur la balise `<body>`. Le CSS a des règles spéciales pour `body.dark` qui redéfinissent toutes les couleurs.

### Scroll-reveal

Les éléments comme les étapes "Comment ça marche" et les témoignages apparaissent progressivement au fur et à mesure que le client fait défiler la page. C'est géré par `IntersectionObserver` (une fonctionnalité native du navigateur, sans bibliothèque externe).

---

## 11. Ajouter des œuvres ou des artistes

### Ajouter une œuvre

Dans `script.js`, trouvez le tableau `ARTWORKS` et ajoutez un objet :

```javascript
{
  id: 9,                          // Numéro unique (incrémenter)
  title: 'Nouveau Titre',
  artist: 'Prénom Nom',
  origin: 'France',
  style: 'fluid',                 // fluid | geometric | minimalist | expressionist
  basePrice: 95,                  // Prix de base en euros
  formats: ['40×50', '50×70', '60×80', '80×100'],
  frames: ['Sans cadre', 'Noir', 'Blanc', 'Chêne', 'Argent', 'Or'],
  description: 'Description de l\'œuvre...',
  year: 2025,
  medium: 'Impression Fine Art',
  svgFn: svgAurora             // Fonction qui génère l'image SVG
}
```

> Pour l'instant les œuvres sont des SVG générés par code. Pour des vraies photos, il faudra adapter le système d'affichage des images.

### Ajouter un artiste

Dans `script.js`, trouvez le tableau `ARTISTS` et ajoutez :

```javascript
{
  name: 'Prénom Nom',
  origin: 'Pays',
  works: 5,          // Nombre d'œuvres
  sales: 120,        // Nombre de ventes
  color: '#8b4a3c',  // Couleur de l'avatar
  style: 'fluid'     // Style principal
}
```

### Modifier les prix

- **Prix de base** : modifiez `basePrice` dans `ARTWORKS`
- **Supplément format** : dans `calcPrice()`, cherchez `fmtAdd` (actuellement +25€ par taille)
- **Supplément cadre** : dans `calcPrice()`, cherchez `frameAdd` (liste des cadres et leurs prix)

---

## 12. Mettre le site en ligne (déploiement)

Pour que des clients puissent accéder au site depuis Internet (pas seulement en local), vous devez l'héberger sur un serveur en ligne.

### Option recommandée : Railway (simple et gratuit pour commencer)

1. Créer un compte sur https://railway.app
2. Connecter votre dépôt GitHub
3. Railway détecte automatiquement que c'est un projet Node.js
4. Ajouter vos variables d'environnement (ANTHROPIC_API_KEY) dans les paramètres Railway
5. Votre site est en ligne en 5 minutes avec une URL publique

### Autres options

| Service | Prix | Difficulté |
|---|---|---|
| Railway | Gratuit puis ~5$/mois | Facile |
| Render | Gratuit puis ~7$/mois | Facile |
| Heroku | ~7$/mois | Facile |
| DigitalOcean | ~6$/mois | Moyen |
| VPS dédié | Variable | Avancé |

### Ce qu'il faut faire avant de mettre en ligne

1. Remplacer le paiement simulé par **Stripe** (vrais encaissements)
2. Ajouter une vraie **base de données** (les comptes utilisateurs sont perdus à chaque redémarrage actuellement)
3. Configurer un **nom de domaine** (ex: artflow.fr)
4. Activer le **HTTPS** (le certificat SSL — généralement automatique chez Railway/Render)
5. Ajouter un service d'**email** pour les confirmations de commande (ex: SendGrid, Mailgun)

---

## 13. Questions fréquentes

**Q : Le site ne démarre pas, j'ai une erreur.**

Vérifiez dans l'ordre :
1. Node.js est bien installé ? → `node --version` dans le terminal
2. `npm install` a bien été lancé ?
3. Le fichier `.env` existe avec une vraie clé API ?
4. Le port 3000 n'est pas déjà utilisé par un autre programme ?

---

**Q : L'IA (Aria) ne répond pas.**

1. Vérifiez que votre clé `ANTHROPIC_API_KEY` dans `.env` est correcte
2. Vérifiez que vous avez du crédit sur votre compte Anthropic (console.anthropic.com)
3. Vérifiez dans le terminal s'il y a un message d'erreur quand vous envoyez un message

---

**Q : Comment changer les couleurs du site ?**

Dans `style.css`, tout en haut, modifiez les variables CSS :
```css
:root {
  --gold: #c9a84c;    ← Changez cette valeur pour changer la couleur or
  --black: #0a0a0a;   ← Couleur principale du texte
  --white: #f8f5f0;   ← Couleur de fond
}
```

---

**Q : Comment changer le logo "ARTFLOW" ?**

Dans `index.html`, cherchez :
```html
<div class="logo">ART<span>FLOW</span></div>
```
Remplacez `ART` et `FLOW` par votre nom de marque.

---

**Q : Les données (panier, comptes) sont perdues quand on actualise ?**

Oui, c'est normal pour l'instant. Le panier et les comptes sont stockés en **sessionStorage** (mémoire temporaire du navigateur). Pour une version production, il faudra une vraie base de données (MongoDB, PostgreSQL...).

---

**Q : Peut-on voir le site sur mobile ?**

Oui, le site est **responsive** (adapté mobile). La mise en page change automatiquement pour les écrans inférieurs à 900px de large.

---

**Q : Comment modifier les textes du site ?**

Tous les textes visibles sont dans `index.html`. Cherchez le texte à modifier avec `Ctrl+F` dans votre éditeur de code (VS Code, etc.) et modifiez-le directement.

---

*Document rédigé pour l'équipe ArtFlow — Version 1.0*
