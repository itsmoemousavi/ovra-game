<p align="center">
  <img src="public/ovra-icon-512.png" alt="Ovra icon" width="130" />
</p>

<h1 align="center">Ovra</h1>

<p align="center">
  <b>A 3v3 lane-strategy game for phones, built from scratch in TypeScript.</b><br/>
  Push down the lanes, break the towers and barracks, then destroy the enemy <b>Shrine</b>.
</p>

<p align="center">
  <a href="https://itsmoemousavi.github.io/ovra-game/"><b>▶ Play it in your browser</b></a>
</p>

<p align="center">
  <b>Overview</b> ·
  <a href="docs/gameplay.md">Gameplay</a> ·
  <a href="docs/heroes.md">Heroes</a> ·
  <a href="docs/items.md">Items</a> ·
  <a href="docs/controls.md">Controls</a> ·
  <a href="docs/multiplayer.md">Multiplayer</a> ·
  <a href="docs/architecture.md">Architecture</a> ·
  <a href="docs/development.md">Development</a> ·
  <a href="docs/credits.md">Credits</a>
</p>

<p align="center">
  <img src="docs/images/gameplay-river-fight.jpg" alt="A fight beside the river: a whirlpool spell around two heroes" width="840" />
</p>

> **Status:** in development, version 0.19.3. You can play against bots or with friends using a game code. Online matchmaking and app-store releases are planned. See the [patch notes](CHANGELOG.md).

## What's in the game

- 3v3 matches on three lanes. Empty seats are filled by bots (Easy, Normal or Hard) that farm, defend, siege and hunt the boss.
- [Nine heroes](docs/heroes.md) with three abilities each, picked in a draft with bans.
- [47 items](docs/items.md), from healing poultices to seven legendary late-game items, plus a courier that brings your purchases to you.
- [A map](docs/gameplay.md) with fog of war, day and night, high ground, jungle camps, power-ups and the Warden, a boss that moves between two walled houses.
- [Play with friends](docs/multiplayer.md): one phone hosts and shares a 4-letter code.
- [Touch controls](docs/controls.md) with a joystick and drag-to-aim spells. Mouse and keyboard work too.
- A 3D view with a lighter 2D view for older phones, an announcer, a practice mode and an eight-lesson tutorial.

## Heroes

<table>
  <tr>
    <td align="center"><a href="docs/heroes.md#brakk-the-bulwark"><img src="docs/images/heroes/brakk.png" alt="Brakk" width="90" /><br/><b>Brakk</b></a></td>
    <td align="center"><a href="docs/heroes.md#vexa-the-gale-archer"><img src="docs/images/heroes/vexa.png" alt="Vexa" width="90" /><br/><b>Vexa</b></a></td>
    <td align="center"><a href="docs/heroes.md#orin-the-emberseer"><img src="docs/images/heroes/orin.png" alt="Orin" width="90" /><br/><b>Orin</b></a></td>
    <td align="center"><a href="docs/heroes.md#syl-the-shadeblade"><img src="docs/images/heroes/syl.png" alt="Syl" width="90" /><br/><b>Syl</b></a></td>
    <td align="center"><a href="docs/heroes.md#grom-the-ironroot"><img src="docs/images/heroes/grom.png" alt="Grom" width="90" /><br/><b>Grom</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/heroes.md#kaela-the-tidecaller"><img src="docs/images/heroes/kaela.png" alt="Kaela" width="90" /><br/><b>Kaela</b></a></td>
    <td align="center"><a href="docs/heroes.md#morra-the-beastcaller"><img src="docs/images/heroes/morra.png" alt="Morra" width="90" /><br/><b>Morra</b></a></td>
    <td align="center"><a href="docs/heroes.md#seren-the-aegis"><img src="docs/images/heroes/seren.png" alt="Seren" width="90" /><br/><b>Seren</b></a></td>
    <td align="center"><a href="docs/heroes.md#rhen-the-galewalker"><img src="docs/images/heroes/rhen.png" alt="Rhen" width="90" /><br/><b>Rhen</b></a></td>
    <td align="center"><a href="docs/heroes.md">All stats<br/>and abilities</a></td>
  </tr>
</table>

## Screenshots

| Start screen | Draft |
|---|---|
| <img src="docs/images/menu.jpg" alt="Start screen" width="420" /> | <img src="docs/images/draft.jpg" alt="Draft screen with a hero selected" width="420" /> |
| **Team fight** | **Shop** |
| <img src="docs/images/gameplay-sanctuary.jpg" alt="Heroes fighting around a golden dome by the river" width="420" /> | <img src="docs/images/shop.jpg" alt="Shop showing a legendary item" width="420" /> |

## How it's built

TypeScript, [Three.js](https://threejs.org/) and [Vite](https://vite.dev/), with no game engine.

- The rules run in their own simulation at 30 ticks per second, with no graphics code in it. The same seed and the same commands always give the same match.
- Multiplayer relies on that. Phones connect directly over WebRTC and send each other only the players' commands, so the game runs from static hosting with no game server.
- The 3D heroes, creeps and buildings are modelled and animated in code.
- 287 automated tests, including full matches between bots. A script plays hundreds of bot matches to check hero balance.

The [architecture page](docs/architecture.md) explains how the parts fit together.

## Run it yourself

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
git clone https://github.com/itsmoemousavi/ovra-game.git
cd ovra-game
npm install
npm run dev
```

Open http://localhost:5173. To play on a phone, connect it to the same Wi-Fi and open the "Network" address that `npm run dev` prints. More commands are on the [development page](docs/development.md).

## License

Copyright © 2026 Moe Mousavi. All rights reserved. The code is public so you can read it and play the game. Libraries and sound sources are listed in the [credits](docs/credits.md).
