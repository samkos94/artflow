English | [Français](README.fr.md)

# ArtFlow

An online shop for fine-art prints of contemporary abstract art, with two AI features to help customers choose.

## AI features

- **Aria, a shopping assistant**: a chatbot built on the Claude API (Anthropic). It knows the catalogue, prices, sizes, frames, delivery and returns, and helps visitors pick an artwork based on their taste and budget.
- **Room photo analysis**: the customer uploads a photo of their living room, the image is sent to a vision model, which suggests the artworks whose colours and mood fit the room best.

## Other features

- catalogue with filters by style
- each print can be customised: 4 sizes and 5 frame finishes (or no frame), with the price updated live
- preview of the artwork in a room before buying
- client and artist accounts, stored in SQLite
- contact form with an admin page to read messages
- 3-step checkout, dark mode, animations

## How it's built

The front end is a single-page app in HTML, CSS and plain JavaScript. A Node.js / Express server serves the site, talks to the Claude API and stores data in SQLite. The API key stays on the server (in `.env`), never in the browser.

## Run it

```bash
npm install
echo "ANTHROPIC_API_KEY=your-key" > .env
npm start
```

Then open http://localhost:3000. More details (in French) in [`DOCUMENTATION.md`](DOCUMENTATION.md).
