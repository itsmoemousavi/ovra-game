<p align="center">
  <a href="../README.md">Overview</a> ·
  <b>Gameplay</b> ·
  <a href="heroes.md">Heroes</a> ·
  <a href="items.md">Items</a> ·
  <a href="controls.md">Controls</a> ·
  <a href="multiplayer.md">Multiplayer</a> ·
  <a href="architecture.md">Architecture</a> ·
  <a href="development.md">Development</a> ·
  <a href="credits.md">Credits</a>
</p>

# Gameplay

Two teams of three, Azure and Crimson. You win by destroying the enemy Shrine.

## Starting a match

The match opens with a draft. Each team bans one hero, then picks go 1-2-2-1. A 30 second warm-up follows, with time to shop and walk to your lane. Both teams can field the same hero, but a team can't have it twice.

## The map

The map is 300 m square, with each base in an opposite corner, a river between them and three lanes. Both halves mirror each other.

- Woods block sight. Narrow trails and jungle rooms run through them.
- The river is low ground. Only the middle lane crosses water.
- Six mountains stand in the woods. You can't walk onto them; you get up or down by blinking, charging or teleporting.
- Ranged attacks from lower ground onto higher ground miss 25% of the time.
- Spells and dashes pass through trees and walls. Those only block walking.

## Buildings

Each lane has to be taken in order. A building can't be damaged until the one before it has fallen.

| Step | Target | Opens after |
|---|---|---|
| 1 | Tier 1 tower | Open from the start |
| 2 | Tier 2 tower | Tier 1 in the same lane |
| 3 | Tier 3 tower | Tier 2 in the same lane |
| 4 | Two barracks (melee and ranged) | Tier 3 in the same lane |
| 5 | Two Shrine towers | Any one barracks |
| 6 | Shrine | Both Shrine towers |

Destroying a barracks makes your creeps of that type stronger in that lane. If all six enemy barracks fall, your side gets Mega Creeps. The melee barracks is tougher and slowly regenerates.

Spells don't damage buildings. Away from enemy creeps, every building past tier 1 takes 75% less damage. Once every five minutes a team can use its tower shield: its buildings can't be hurt for 5 seconds, and its towers attack twice as fast.

Each base has a fountain in a walled yard. It heals your team and shoots enemies who come in.

## Creeps and the jungle

A wave of three melee creeps and one ranged creep walks down each lane every 30 seconds. They get a little stronger every 7.5 minutes. Pulling is possible: order an attack on an enemy hero and nearby enemy creeps will turn on you.

Each side has three jungle camps. They leave you alone until attacked, and an empty camp refills on the next minute.

## Gold and experience

- You start with 600 gold and earn 3 per second once the battle begins.
- Last hits on creeps, hero kills, assists and fallen buildings pay more. The first kill of the match pays a bonus, and so does ending an enemy's kill streak.
- You can deny: finish off your own creep below half health, or your own tower below 10%, so the enemy gets less for it.
- Heroes reach level 20. Levels 16 to 20 add stats only.

## Dying

You respawn after 3 seconds plus 1.5 per level. Death also costs some of your unspent gold: 25, plus 2.5% of your net worth. You can pay to buy back and return at once, with a five minute cooldown.

## Vision

Your team sees only what its heroes, creeps and totems can see. A day lasts three minutes and a night two, and heroes see much less at night.

- Towers give no vision. A tower does spot any enemy inside its attack range with no trees in the way.
- Attacking a building reveals you for a few seconds.
- A Watcher Totem gives vision for six minutes, and sees farther from a mountain top.
- A Seer Totem reveals invisible heroes and totems. Towers and fountains can see them too.
- Any totem dies to two attacks.

## Power-ups

The first appears on the river at 1:00, and a new one every two minutes.

| Power-up | Effect |
|---|---|
| Haste | Maximum move speed for 15 s |
| Double Damage | Double attack damage for 25 s |
| Regeneration | Fast health and mana regeneration for 15 s |
| Invisibility | Invisible for 20 s, until you attack or cast |
| Bounty | Gold for you and your team |

## The Warden

The Warden is the boss. It lives in one of two walled houses on the river and can only be seen and fought from inside. At every dusk it gathers itself for four seconds and teleports to the other house, keeping its wounds. A stun during those seconds stops the move until the next dusk.

In a fight it slams the ground every few seconds and stuns everyone close. Killing it pays gold and drops the Warden's Charm, which anyone can pick up, enemies included. Whoever holds the charm when they die gets back up on the spot. The Warden returns 8 to 11 minutes later with no announcement.

## Pings

Attack, Defend, Gather, Retreat and Enemy missing. Teammates see them on the map, and bots respond to them.
