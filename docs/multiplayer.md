<p align="center">
  <a href="../README.md">Overview</a> ·
  <a href="gameplay.md">Gameplay</a> ·
  <a href="heroes.md">Heroes</a> ·
  <a href="items.md">Items</a> ·
  <a href="controls.md">Controls</a> ·
  <b>Multiplayer</b> ·
  <a href="architecture.md">Architecture</a> ·
  <a href="development.md">Development</a> ·
  <a href="credits.md">Credits</a>
</p>

# Multiplayer

## Playing with friends

1. On the start screen, tap **Play with Friend** and host a game. You get a 4-letter code.
2. Your friends open the game on their own phones and join with the code.
3. Seats nobody takes are filled by bots.
4. The host taps Start. After a three second countdown, the draft begins.

It has been tested on iPhones in a short match over Wi-Fi and over mobile data. Some strict networks may block the direct connection, because there is no relay server yet.

## During a match

- Any player can pause, up to three times per match.
- If a player leaves, their hero stays idle at base.
- A player who drops out can rejoin. Their phone replays the match to catch up.
- If the host leaves or locks their phone, the match ends. There is no host migration yet.

## How it works

Every phone runs the whole match itself, and only the players' commands are sent.

- Guests send their commands to the host.
- Ten times a second, the host packs what it has into a numbered turn and sends it to everyone.
- A phone simulates only as far as the last turn it has received, and applies each command at the same tick as everyone else.
- The phones compare a fingerprint of the match state every few seconds to detect drift.

This works only if the simulation gives identical results on every device. It uses its own trigonometry functions and a seeded random number generator, and every change to the world goes through a command.

Connections are peer-to-peer over WebRTC. The free public [PeerJS](https://peerjs.com/) service introduces the phones to each other using the code.

The code is in [`src/net/`](../src/net).

## Planned

Online matchmaking: invite up to two friends and find a match with six human players.
