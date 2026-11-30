<p align="center">
  <a href="../README.md">Overview</a> ·
  <a href="gameplay.md">Gameplay</a> ·
  <a href="heroes.md">Heroes</a> ·
  <a href="items.md">Items</a> ·
  <a href="controls.md">Controls</a> ·
  <a href="multiplayer.md">Multiplayer</a> ·
  <a href="architecture.md">Architecture</a> ·
  <b>Development</b> ·
  <a href="credits.md">Credits</a>
</p>

# Development

## Setup

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
npm install
npm run dev
```

The game opens at http://localhost:5173. The terminal also prints a network address for testing on a phone on the same Wi-Fi.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm test` | All tests, about two minutes |
| `npm run typecheck` | Type check only |
| `npm run build` | Type check, then build into `dist/` |
| `npm run preview` | Serve the built game |

## Tools

| Command | What it does |
|---|---|
| `npx vite-node scripts/simulate.ts [seed] [minutes]` | Plays a match between bots and prints it as a text log |
| `npx vite-node scripts/hero-winrates.ts [firstSeed] [matches]` | Win rate of each hero over many bot matches |
| `npx vite-node scripts/map-check.ts [firstSeed] [matches]` | One JSON line per match: winner, items, buildings lost, stuck heroes |
| `npx vite-node scripts/gen-docs.ts` | Rebuilds the hero and item pages from the game data |

With the dev server running, `/anim-preview.html` shows hero animations up close. `/icon-art.html` and `/hud-art.html` render the app icon and the HUD frames.

## Tests

The tests cover the game rules, abilities, items, the map, vision, bots, multiplayer, sound lists and the tutorial. Some play complete matches between bots.

## Balance

Random bot lineups show how often each hero wins. The target is 45 to 55% for every hero. With about 100 matches a result can still move by 5 points through luck, so several runs with different seeds are combined before changing numbers.

## Releases

Every change gets a version number and an entry in the [patch notes](../CHANGELOG.md). A GitHub Actions [workflow](../.github/workflows/deploy-pages.yml) tests and builds each push, and publishes the playable site to GitHub Pages from the development branch.
