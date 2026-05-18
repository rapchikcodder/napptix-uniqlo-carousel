# NAPPTIX × UNIQLO — Manga UT Carousel Creative

A 360×640 phone-view interstitial ad for the **UNIQLO × MANGA UT** Shueisha-100th capsule, built as a single-file static experience for Napptix.

- **Brand:** UNIQLO (with the MANGA UT × Shueisha 100th anniversary collection)
- **Agency / Platform:** [Napptix](https://napptix.com) — gaming-first adtech
- **Format:** Playable carousel · 9:16 portrait · responsive landscape
- **Built by:** rapchikcodder

## Layout

```
kfc-carousel/                  ← local folder (rename to napptix-uniqlo-carousel)
├── index.html                 ← markup + preview toolbar + brand panel
├── style.css                  ← all styling (creative + preview chrome)
├── script.js                  ← carousel logic + preview wiring
├── README.md
└── assets/
    ├── uniqlo-logo.webp                   — Uniqlo hanko (transparent)
    ├── manga-ut-logo.webp                 — Manga UT wordmark
    ├── napptix-logo.webp                  — preview brand mark
    ├── uniqlo-ut-naruto.webp              — slide 1 product
    ├── uniqlo-ut-sakamoto-days.webp       — slide 2 product
    ├── uniqlo-ut-jujutsu-kaisen.webp      — slide 3 product
    ├── uniqlo-ut-hero.webm                — hero video (VP9)
    ├── uniqlo-ut-hero.mp4                 — hero video fallback
    ├── audio-muted.webp                   — mute icon
    └── audio-on.webp                      — unmute icon
```

## Features

- **Phone-frame preview** on laptop (white + Napptix-green theme) with device selector, landscape toggle, and reload.
- **Real CSS-pixel device dimensions** for iPhone 16 Pro / Pro Max, iPhone 16 / 15 / 15 Pro Max / SE, Galaxy S24, Pixel 8 / 8 Pro, Galaxy A54, plus a 360 × 640 ad-slot preset.
- **Notch + safe-area aware** — the creative extends behind the notch and lifts above the home-indicator zone, both on the synthetic preview frame and on real phones (`env(safe-area-inset-*)`).
- **Portrait + landscape layouts** — the carousel restructures from vertical-stack to two-column (video left, carousel right) on rotation.
- **Tap-to-shop** — only the centered product card is clickable; opens the Uniqlo PDP in a new tab.
- All assets shipped as **webp** (images) and **webm + mp4** (video) for size + compatibility.

## Editing product data

Open `script.js` and edit the `PRODUCT_DATA` array at the top:

```js
const PRODUCT_DATA = [
    { name: '…', price: '…', url: 'https://www.uniqlo.com/in/en/products/…' },
    …
];
```

## Local preview

Open `index.html` directly in Chrome / Edge / Safari ≥ 16. No build step. To preview as a real phone, resize the browser to ≤ 767 px wide — the chrome collapses and the creative goes full-bleed.
