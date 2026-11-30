<p align="center">
  <a href="../README.md">Overview</a> ·
  <a href="gameplay.md">Gameplay</a> ·
  <a href="heroes.md">Heroes</a> ·
  <a href="items.md">Items</a> ·
  <a href="controls.md">Controls</a> ·
  <a href="multiplayer.md">Multiplayer</a> ·
  <b>Architecture</b> ·
  <a href="development.md">Development</a> ·
  <a href="credits.md">Credits</a>
</p>

# Architecture

Ovra is a web app written in TypeScript and built with Vite. It uses Three.js for 3D and PeerJS for connections, and has no game engine.

## The main parts

```mermaid
flowchart LR
  P[Player input] -->|Command| S
  B[Bots] -->|Command| S
  N[Multiplayer] <-->|Commands in numbered turns| S
  S[Simulation<br/>src/sim] -->|World state and events| C[Client<br/>3D view, 2D view, HUD, sound]
```

**Simulation (`src/sim`)** holds the rules: movement, combat, abilities, items, vision, objectives and bots. It runs at a fixed 30 ticks per second and never touches the page, so tests and balance scripts can run whole matches without a browser.

**Client (`src/client`)** draws the world, reads input and plays sound. It learns what happened from the simulation's state and its list of events.

**Multiplayer (`src/net`)** keeps several simulations in step. See [multiplayer](multiplayer.md).

## Rules the code follows

- **One way in.** Players and bots change the world by sending the same `Command` objects.
- **Deterministic.** The same seed and commands give the same match. The simulation uses its own `dSin`, `dCos`, `dAtan2` and `dHypot` (in `sim/math.ts`) and a seeded random number generator.
- **Content is data.** Hero, item, creep and building numbers live in `src/sim/data`. The [hero](heroes.md) and [item](items.md) pages are generated from those files.

## Rendering

The 3D view is the default. The models are built in code, merged into a few meshes each with joints that can be animated, and given the same paint finish so they match. Hero animations are written by hand. Ground effects such as aim arrows and spell areas are drawn by the 2D renderer into a texture that is laid over the 3D terrain.

The 2D view is a low graphics setting, and the fallback if WebGL fails.

## Bots

Bots see through the same fog of war as players. Each team shares a plan (farm, push, defend, siege or take the Warden), and each bot handles its own lane, abilities and shopping. Their item choices depend on the enemy lineup. There are three difficulty levels.

## Folder map

```
src/sim/            the rules, with no graphics
  data/             heroes, items, creeps and buildings
  world.ts          units, combat, creep waves, win condition
  abilities.ts      what every ability does
  map.ts            map layout
  vision.ts         fog of war, high ground, day and night
  objectives.ts     power-ups, the Warden, totems, tower shield
  inventory.ts      shop and items
  courier.ts        the courier
  ai/               bots and their item choices
src/client/         menus, controls, HUD, shop, sound, tutorial
  renderer3d.ts     the 3D view
  three/            models, animations, effects, map art
  renderer.ts       the 2D view
src/net/            lobby, connections, lockstep
src/devtools/       pages for rendering the icon and HUD art and previewing animations
tests/              automated tests
scripts/            balance, match logs, sound processing, docs
```
