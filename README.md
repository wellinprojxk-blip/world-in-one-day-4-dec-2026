# The World in One Day — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/wellinprojxk-blip/world-in-one-day-4-dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/wellinprojxk-blip/world-in-one-day-4-dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A single-sheet newspaper of **Friday 4 December 2026**: 29 dated stories from
6 continents, drawn entirely in SVG, on one 1024×1024 page.

The page follows the news-poster anatomy: a dark navy masthead with the date as
the hero and a four-line ticker, a six-number "Friday in Numbers" strip, three
large illustrated leads (Kyiv's day of mourning, India's surprise rate hike,
Iran's Hormuz mine claim), ten smaller panels 4–13, then a world map keyed to
cards 1–13 beside 16 one-line briefs numbered 14–29. A DATE CHECK strip lists
the stories left out because they were not from 4 December.

Every story carries an evidence tag — **CONFIRMED** (2+ outlets), **OFFICIAL**
(government/court/agency), **CLAIM** (one side, unverified), **REPORTED**
(single-source) or **TODAY** (scheduled for 4 Dec). Headlines are deliberately
short so that none is clipped or ends in an ellipsis.

## Files

| Path | What it is |
| --- | --- |
| `poster.html` | The whole poster: layout, typography and all artwork as inline SVG. No external assets and no network requests. |
| `tools/shoot.mjs` | Renders the page at 1024×1024 to `entry.jpg` (JPEG q85). Before writing, it fails the build if any headline, body, legend row or card is clipped, if the page is wider than 1024px, or if the JPEG goes over 1 MiB. |
| `entry.jpg` | The submitted image. |
| `main.ts` | Node 22+ build step (stdlib only): copies `entry.jpg` to `$MAKEFUN_OUTPUT_DIR/entry.png`, default `out/`, and prints size plus SHA-256 prefix. |
| `package.json` | Declares `playwright-core`, used only by the screenshot step. |

## Run

```sh
npm install
node tools/shoot.mjs   # rebuild entry.jpg from poster.html (also runs the fit checks)
node main.ts           # publish out/entry.png
```

Drawings are editorial illustrations, not photographs.
