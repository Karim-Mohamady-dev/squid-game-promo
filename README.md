# SQUID GAME — Demo Promo Site

An **original rebuild** of the Squid Game promo/demo site shown in an MHX
Facebook reel (https://www.facebook.com/reel/1808811157036163).

This project was built from scratch from the reel frames. All visuals are
drawn in this repo in CSS/SVG — no Netflix artwork, logos or assets were
used or copied. All copy and code are original.

## What it does

- **Hero** — giant "SQUID GAME" title with the Q in pink, a stylised
  pink-suited guard figure with a black triangle mask (own SVG drawing),
  silhouettes of masked players, tagline "Only one will survive —
  Test yourself!".
- **Pink band** — "WELCOME PLAYERS" in spaced white letters (scrolling).
- **HOLD THE CARD** — big pink type, "Begin the game — Accept it or walk
  away", accept / walk-away buttons (the choice is saved), and a
  black-gloved hand holding brown invitation cards with the ○ △ □ symbols
  (own SVG drawing).
- **Player Passes (Pricing)** — 3 demo tiers (Rookie $9, Player $19,
  Front Man $39) with a "Demo pricing" note; picking a pass is saved.
- **Play Game** — a working demo card game: pick one of three cards
  (○ / △ / □); one card is the winner, shuffled every round. Win/lose
  message, play-again button, and a rounds / survivals / eliminations
  scoreboard saved in `localStorage`. No real money, no real prizes.
- **About the Game** — short original copy + the four simple rules.
- **Contact** — validated demo form (name / email / message) with a demo
  confirmation. Nothing is really sent.
- **Bilingual EN/AR** with full RTL, saved language preference
  (`squid-game-promo-lang`), and exact EN/AR locale key parity.

## Notes

- The "$10.000" yellow text visible in the reel was a video-edit overlay,
  not part of the site — it is deliberately NOT included here.
- Black / pink / white palette throughout, matching the reel.

## Tech

React + TypeScript + Vite + Tailwind v4. `npm run build` produces `dist/`.
