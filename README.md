# Rani Has 7 Nights to Pay the Rent at Kos Melati — One Deck, No Second Chances

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/oxrhein/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/oxrhein/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)

**12-card starter deck · 36-card pool · 7 nights of rooms · 30 HP · 3 energy
a turn · Rp1.500rb rent due · one 6-turn debt clock per fight**

Rent day is coming to Kos Melati, and every collector in the boarding house
knows Rani's room number. She has seven nights to raise Rp1.500rb, fighting
through a map of rooms — collector fights, elite trouble (the orange cat is
not to be trifled with), the shared kitchen, Bu Tini's warteg — ending at
Ibu Kos herself on night 7, receipt book in hand.

Her deck is boarding-house life: Sapu Lidi Strike, Sandal Jepit Throw, Galon
Slam, Nasi Kucing, the neighbour's Wi-Fi. Win a fight and the deck grows by
one card (or skip it and eat). But every fight runs on a **debt clock**:
stall past 6 turns and the collector seizes your **best card, forever** —
your deck literally shrinks. Enemies telegraph their intents (attacking 13,
buffing, blocking), so every loss is a decision you made, not a dice roll.

## How to play

- **Pick tonight's room** on the map. Fights pay rent money and grow the
  deck; elites add a relic; the kitchen heals or trims the deck; the warteg
  is a gamble with warm rice.
- **Click a card** (or press **1–9**) to play it; **Space** ends the turn.
  You draw 5, hold 3 energy, and Block resets each turn.
- **Watch the intents** above each enemy and the debt clock in the middle:
  kill fast, or lose the card you love most.
- Win by beating Ibu Kos on night 7 with the full rent raised. **R**
  restarts instantly; add `?seed=<number>` to replay or share the exact
  same run — same seed, same collectors.

## Run it

Static files, no build step, no network: open `game/index.html` in a
desktop browser, or serve it locally:

```sh
node serve.ts          # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

Everything is one self-contained `game/index.html` (DOM/CSS cards, seeded
RNG, WebAudio sounds, no external assets). `main.ts` copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library.
