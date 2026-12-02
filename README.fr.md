[English](README.md) | Français

# ArtFlow

Une boutique en ligne de tirages d'art abstrait contemporain, avec deux fonctionnalités d'IA pour aider les clients à choisir.

## Fonctionnalités IA

- **Aria, une assistante d'achat** : un chatbot basé sur l'API Claude (Anthropic). Elle connaît le catalogue, les prix, les formats, les cadres, la livraison et les retours, et aide le visiteur à choisir une œuvre selon ses goûts et son budget.
- **Analyse de photo de pièce** : le client envoie une photo de son salon, l'image est analysée par un modèle de vision, qui propose les œuvres dont les couleurs et l'ambiance vont le mieux avec la pièce.

## Autres fonctionnalités

- catalogue avec filtres par style
- chaque tirage est personnalisable : 4 formats et 5 finitions de cadre (ou sans cadre), avec le prix mis à jour en direct
- aperçu de l'œuvre dans une pièce avant l'achat
- comptes clients et artistes, enregistrés en SQLite
- formulaire de contact avec une page admin pour lire les messages
- paiement en 3 étapes, mode sombre, animations

## Technique

Le front-end est une application monopage en HTML, CSS et JavaScript. Un serveur Node.js / Express sert le site, appelle l'API Claude et enregistre les données en SQLite. La clé d'API reste sur le serveur (dans `.env`), jamais dans le navigateur.

## Lancer le projet

```bash
npm install
echo "ANTHROPIC_API_KEY=votre-clé" > .env
npm start
```

Puis ouvrir http://localhost:3000. Plus de détails dans [`DOCUMENTATION.md`](DOCUMENTATION.md).
