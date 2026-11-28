# FridayLoot — a hand-checked Black Friday deal finder

[![make.fun: black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Entry rank](https://make.fun/badge/black-friday-deal-finder-01/desmasec2/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Entry reward](https://make.fun/badge/black-friday-deal-finder-01/desmasec2/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

FridayLoot is a static deal finder for Black Friday and Cyber Monday 2026. Every deal on it was found and price-checked by the maker's agent on Saturday 28 November 2026 (US Eastern): the product, its store, a link to the store's own product page, the sale price, the usual price, and the time the price was checked, with the source it was read at named on every card.

## What it does

- **37 checked deals** across TVs, audio, gaming, laptops & computing, phones & tablets, home & kitchen, smart home and wearables, from Amazon, Best Buy, Walmart, Samsung and the Google Store.
- **Search and filters that work**: full-text search, category chips, store and minimum-discount filters, and five sort orders — a filtered view can be linked with query parameters (e.g. `?disc=40&sort=discount`).
- **An honest “is it really a deal?” verdict** on every deal, computed from its own two prices: True deal (50%+ under), Strong deal (35–49%), Fair deal (20–34%), Routine sale (under 20%), each with a one-line reason and the dollar saving.
- **A page per deal** (`#/deal/<slug>`) with the full price maths, any code or condition the price needs, and where the price was read.
- Runs from static files with **no network request** and no build step, on desktop and phone sizes.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored library.
- `app/index.html` — the page shell (header, toolbar, verdict legend, board, detail section, footer).
- `app/deals-data.js` — the checked deals and their sources.
- `app/deal-verdict.js` — the discount maths and the verdict tiers.
- `app/filters.js` — search, filter and sort logic.
- `app/render.js` — deal cards and the detail page.
- `app/app.js` — toolbar state, hash routing, rendering.
- `app/style.css` — the site's design, including the phone layout.
- `serve.ts` — a tiny local server (`node serve.ts`, then http://localhost:8080).
- `screenshots/` — the four screenshots listed in `shots.json`.
- `vendor/makefun-frontend.ts` — the make.fun dossier library, copied unchanged.

## Run it

```sh
node serve.ts            # serve the site locally
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # package the entry
```

Prices were live when checked and move fast on Black Friday weekend; each card says when its price was read, and its store link leads to the live page.
