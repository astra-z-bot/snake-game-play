# Browser Games (Astra)

This repo contains small vanilla HTML/CSS/JS browser games.

## Games

- **Mini Mon Adventure** (`pokemon-index.html`) — Pokémon-like MVP with:
  - tile-based movement
  - wild encounters in grass
  - turn-based battle (attack/run, HP, win/lose)
- **Snake** (`snake-index.html`)

## Play locally

Run a local server:

```bash
python3 -m http.server 8000
```

Then open:

- <http://localhost:8000/pokemon-index.html>
- <http://localhost:8000/snake-index.html>

`index.html` currently redirects to `pokemon-index.html`.

## Controls

### Mini Mon Adventure

- Arrow keys or **WASD** to move
- Enter tall grass to trigger encounters
- In battle: **Attack** or **Run**

### Snake

- Arrow keys or **WASD** to move
- **Restart** button to reset

## Files

- `pokemon-index.html` – Mini Mon page
- `pokemon-styles.css` – Mini Mon styles
- `pokemon-game.js` – Mini Mon game logic
- `snake-index.html` – Snake page
- `snake-styles.css` – Snake styles
- `snake-game.js` – Snake game logic
- `index.html` – entrypoint redirect
