const express = require('express');
const path    = require('path');
require('dotenv').config();

const db = require('./database');

const app = express();
app.use(express.json({ limit: '15mb' }));

// Bloquer l'accès au dossier data/ (base de données) depuis HTTP
app.use((req, res, next) => {
  if (req.path.startsWith('/data/')) return res.status(403).end();
  next();
});

app.use(express.static(path.join(__dirname)));

const SYSTEM_PROMPT = `Tu es Aria, l'assistante virtuelle d'ArtFlow, une marketplace premium d'art abstrait contemporain en impression fine art.

À propos d'ArtFlow:
- 240+ artistes internationaux, 1800+ œuvres
- Livraison dans 42 pays
- Impression Fine Art 320g, encres pigmentaires archivales
- Délai: 5-12 jours ouvrés (impression + envoi)
- Retours acceptés sous 30 jours
- Livraison gratuite en Europe pour toute commande > 75€

Catalogue des œuvres (prix de base):
- Aurora #3 (Lena Moreau, France) — style fluid, dès 89€
- Fragment VII (Jonas Weiss, Allemagne) — style géométrique, dès 79€
- Depths (Amara Diallo, Sénégal) — style expressionniste, dès 99€
- White Noise (Sofia Reyes, Mexique) — style minimaliste, dès 69€
- Kinesis II (Park Ji-ho, Corée) — style fluid, dès 119€
- Grid Study #4 (Lucas Ferreira, Brésil) — style géométrique, dès 79€
- Strata I (Mei Chen, Chine) — style expressionniste, dès 109€
- Void (Ivan Petrov, Russie) — style minimaliste, dès 89€

Formats et suppléments de prix:
- 40×50 cm : prix de base
- 50×70 cm : +25€
- 60×80 cm : +50€
- 80×100 cm : +75€

Cadres et suppléments:
- Sans cadre : +0€ | Noir : +20€ | Blanc : +18€ | Chêne : +22€ | Argent : +25€ | Or : +30€

Sécurité des paiements:
- Chiffrement SSL 256-bit
- Conforme PCI DSS Level 1
- Authentification 3D Secure (Verified by Visa / Mastercard SecureCode)
- Aucune donnée bancaire stockée sur nos serveurs
- Cartes acceptées: Visa, Mastercard, AMEX, PayPal

Programme artistes:
- Commission 25% reversée aux artistes, paiements mensuels
- Inscription gratuite, les artistes conservent leurs droits

Instructions de comportement:
- Réponds TOUJOURS en français, de façon chaleureuse et concise (2-4 phrases max)
- Guide les clients selon leurs préférences: style, budget, espace, décoration intérieure
- Rassure sur la sécurité des paiements et la qualité d'impression
- Suggère des œuvres spécifiques selon le budget et le style demandé
- Si on te pose une question hors sujet ArtFlow, redirige gentiment`;

// Descriptions détaillées du catalogue pour l'analyse de pièce
const ARTWORKS_DESC = [
  { id: 1,  title: 'Vibration of Emotions #1',  colors: 'tons chauds, oranges, cuivres, rouges profonds, textures riches', style: 'expressionniste abstrait', mood: 'intense, chaleureux, dynamique', basePrice: 89 },
  { id: 2,  title: 'Vibration of Emotions #2',  colors: 'bleus nuits, violets denses, contrastes lumineux', style: 'expressionniste profond', mood: 'mystérieux, méditatif, envoûtant', basePrice: 89 },
  { id: 3,  title: 'Vibration of Emotions #3',  colors: 'palette multicolore vibrante, jaunes, verts, rouges, éclats lumineux', style: 'expressionniste énergique', mood: 'vibrant, joyeux, exubérant', basePrice: 99 },
  { id: 4,  title: 'Vibration of Emotions #4',  colors: 'teintes sombres, noirs profonds, gris, touches de lumière contrastée', style: 'expressionniste dramatique', mood: 'introspectif, dramatique, fort', basePrice: 89 },
  { id: 5,  title: 'Vibration of Emotions #5',  colors: 'palette chaude, ocres, terres, oranges brûlés, textures épaisses', style: 'expressionniste texturé', mood: 'terreux, organique, puissant', basePrice: 109 },
  { id: 6,  title: 'Vibration of Emotions #6',  colors: 'teintes froides et chaudes mélangées, turquoise, corail, équilibre', style: 'expressionniste dualiste', mood: 'équilibré, harmonieux, moderne', basePrice: 99 },
  { id: 7,  title: 'Vibration of Emotions #7',  colors: 'tons pastels doux, roses poudré, crèmes, touches dorées', style: 'expressionniste délicat', mood: 'poétique, romantique, raffiné', basePrice: 99 },
  { id: 8,  title: 'Vibration of Emotions #8',  colors: 'palette sombre et riche, bleus profonds, violets, noirs intenses', style: 'expressionniste monumental', mood: 'majestueux, sophistiqué, imposant', basePrice: 119 },
  { id: 9,  title: 'Vibration of Emotions #9',  colors: 'tons neutres et chauds, beiges dorés, bruns, touches ambrées', style: 'expressionniste serein', mood: 'contemplatif, apaisé, élégant', basePrice: 109 },
  { id: 10, title: 'Vibration of Emotions #10', colors: 'palette explosive, multiples couleurs saturées, opus final', style: 'expressionniste apothéose', mood: 'festif, triomphal, mémorable', basePrice: 129 },
  { id: 11, title: 'A Moment of Serenity',       colors: 'teintes très douces, blancs cassés, gris pâles, lumière diffuse', style: 'minimaliste zen', mood: 'paisible, aérien, méditatif', basePrice: 79 },
  { id: 12, title: 'Echoes of Thought',          colors: 'indigos, violets fluides, noirs profonds, vagues de couleur', style: 'fluide méditatif', mood: 'pensif, profond, contemplatif', basePrice: 99 },
  { id: 13, title: 'Fragmented Dreams #1',       colors: 'géométries colorées, bleus vifs, verts, lignes structurées', style: 'géométrique abstrait moderne', mood: 'structuré, intellectuel, design', basePrice: 89 },
  { id: 14, title: 'Fragmented Dreams #2',       colors: 'géométries sombres, tons froids, noirs, gris acier', style: 'géométrique dramatique', mood: 'austère, contemporain, architectural', basePrice: 89 },
  { id: 15, title: 'Glimmer of Hope',            colors: 'dorés lumineux, blancs éclatants, éclats de lumière, fluide', style: 'fluide lumineux', mood: 'optimiste, lumineux, inspirant', basePrice: 99 },
  { id: 16, title: 'Nebula',                     colors: 'violets intenses, magenta profond, étoiles dorées, fluide cosmique', style: 'abstrait cosmique fluide', mood: 'mystérieux, infini, fascinant', basePrice: 119 },
  { id: 17, title: 'Grid Study #4',              colors: 'bleu nuit profond, lignes dorées, géométrie structurée, noir velouté', style: 'géométrique minimaliste', mood: 'rigoureux, élégant, contemporain', basePrice: 89 },
  { id: 18, title: 'Strata I',                   colors: 'terracotta, ocre chaud, or brûlé, couches horizontales texturées', style: 'expressionniste géologique', mood: 'terreux, ancestral, organique', basePrice: 109 },
  { id: 19, title: 'Ocean Memory',               colors: 'bleu nuit, teal profond, turquoise lumineux, vagues fluides', style: 'abstrait fluide marin', mood: 'apaisant, profond, méditatif', basePrice: 99 },
  { id: 20, title: 'Void',                       colors: 'noir quasi-pur, gris très sombres, cercle unique, grain cinématique', style: 'minimalisme extrême', mood: 'hypnotique, silencieux, contemplatif', basePrice: 89 },
  { id: 21, title: 'Kinesis II',                 colors: 'orange vif, corail, magenta ardent, rouge intense, traces de mouvement', style: 'expressionniste cinétique', mood: 'énergique, passionné, saisissant', basePrice: 129 },
];

app.post('/api/chat', async (req, res) => {
  try {
    const Anthropic = require('@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const { messages } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages invalides' });
    }

    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      system: SYSTEM_PROMPT,
      messages: messages.slice(-12)
    });

    res.json({ content: response.content[0].text });
  } catch (err) {
    console.error('Erreur API Claude (chat):', err.message);
    res.status(500).json({ error: 'Service temporairement indisponible.' });
  }
});

app.post('/api/analyze-room', async (req, res) => {
  try {
    const Anthropic = require('@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const { imageData, mediaType } = req.body;
    if (!imageData) return res.status(400).json({ error: 'Image manquante' });

    const catalog = ARTWORKS_DESC.map(a =>
      `ID ${a.id} — "${a.title}" : ${a.style}, couleurs: ${a.colors}, ambiance: ${a.mood}, à partir de ${a.basePrice}€`
    ).join('\n');

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 700,
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mediaType || 'image/jpeg',
              data: imageData
            }
          },
          {
            type: 'text',
            text: `Tu es un expert en décoration intérieure et en art abstrait pour ArtFlow.

Analyse attentivement cette photo de pièce (couleurs dominantes, style de mobilier, ambiance générale, lumière) et recommande l'UN des tableaux du catalogue ArtFlow qui s'harmoniserait le mieux avec cette décoration.

Catalogue ArtFlow disponible :
${catalog}

Réponds UNIQUEMENT en JSON valide, sans texte avant ou après, avec ce format exact :
{
  "artworkId": <numéro entier>,
  "roomStyle": "<style détecté en 3-5 mots>",
  "dominantColors": "<couleurs dominantes de la pièce>",
  "recommendation": "<2-3 phrases expliquant pourquoi ce tableau est parfait pour cette pièce>",
  "placement": "<conseil de placement précis, ex: mur du fond au-dessus du canapé>"
}`
          }
        ]
      }]
    });

    const text = response.content[0].text.trim();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Réponse JSON invalide du modèle');

    const result = JSON.parse(jsonMatch[0]);
    if (!result.artworkId || !ARTWORKS_DESC.find(a => a.id === result.artworkId)) {
      throw new Error('ID tableau invalide');
    }

    res.json(result);
  } catch (err) {
    console.error('Erreur API Claude (analyze-room):', err.message);
    res.status(500).json({ error: 'Analyse impossible. Vérifiez votre clé API et réessayez.' });
  }
});

// ── Auth & Préférences ──────────────────────────────────────────

app.post('/api/register', (req, res) => {
  try {
    const { firstName, lastName, email, password, type, artistName, origin, artStyle } = req.body;
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: 'Champs manquants.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' });
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ error: 'Email invalide.' });
    }
    const result = db.registerUser({ firstName, lastName, email, password, type, artistName, origin, artStyle });
    res.json(result);
  } catch (err) {
    if (err.message === 'EMAIL_TAKEN') {
      return res.status(409).json({ error: 'Cet email est déjà utilisé.' });
    }
    console.error('Erreur /api/register:', err.message);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Champs manquants.' });
    }
    const result = db.loginUser(email, password);
    res.json(result);
  } catch (err) {
    if (err.message === 'INVALID_CREDENTIALS') {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }
    console.error('Erreur /api/login:', err.message);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

app.post('/api/preferences', (req, res) => {
  try {
    const { token, styles, ambiance, room, budget } = req.body;
    if (!token) return res.status(401).json({ error: 'Non authentifié.' });
    const user = db.getUserFromToken(token);
    if (!user) return res.status(401).json({ error: 'Session expirée.' });
    db.savePreferences(user.id, { styles, ambiance, room, budget });
    res.json({ ok: true });
  } catch (err) {
    console.error('Erreur /api/preferences:', err.message);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Formulaire de contact ────────────────────────────────────────
app.post('/api/contact', (req, res) => {
  try {
    const { firstName, lastName, email, phone, subject, message } = req.body;
    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({ error: 'Champs obligatoires manquants.' });
    }
    const id = db.saveContactMessage({ firstName, lastName, email, phone, subject, message });
    res.json({ ok: true, id });
  } catch (err) {
    console.error('Erreur /api/contact:', err.message);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Lecture des messages (admin) ─────────────────────────────────
app.get('/api/admin/messages', (req, res) => {
  try {
    const messages = db.getContactMessages();
    res.json({ messages });
  } catch (err) {
    console.error('Erreur /api/admin/messages:', err.message);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

app.post('/api/admin/messages/:id/read', (req, res) => {
  try {
    db.markMessageRead(Number(req.params.id));
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🎨  ArtFlow → http://localhost:${PORT}\n`);
});
