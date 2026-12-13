# TradingWave identity (v17)

## Mark
**The Tide Seal.** A monogram T whose crossbar is exactly one wave cycle: two arcs of equal radius (8.75 on a 40-unit
grid) meeting at the stem, so the T and the wave are one stroke. It sits in a struck coin with a brass hairline ring
(r 17.2, 0.6 stroke, 60% opacity; dropped below 24 px) and a brass moon over the trough. Stem 2.6, wave 2.2: the bar
is drawn lighter so it does not read heavier than the stem at small sizes.
Source: `apps/web/components/Logo.tsx`, `apps/web/public/icon.svg`. Raster assets (`og.png`, `apple-touch-icon.png`,
`icon-512.png`, `favicon-32.png`) are rendered by `apps/web/scripts/brand/render.py`.

## Wordmark
Newsreader, roman "Trading" (480) + italic "Wave" (430), optical size 36, tracking -0.012em, italic W pulled in 0.02em.

## Colour
| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #F4EFE6 paper | #0D1412 forest-black | page |
| surface | #FBF8F2 | #121B18 | cards |
| fg | #14201C evergreen ink | #EDE7DA ivory | text, primary buttons |
| accent | #1F4A3E evergreen | #9CC9B4 sage | links |
| brass | #C59A4A | #D6AE62 | seal, rules, numerals (text-safe #8F6421 on paper) |
| up / down | #13744F / #B23A2E | #45C08A / #EE7362 | price change only |

## Type
Newsreader (display, opsz + wght), Instrument Sans (UI and body, tabular figures), IBM Plex Mono (code). All SIL OFL,
self-hosted from `@fontsource-variable`.

## Voice
Plain, calm and specific. Say what the product does and does not do. No tips, no hype, no invented numbers. Live order
placement is described as locked until SEBI review and broker approval are complete.

## Motion
Word-mask headline reveals, fade-and-rise blocks, self-drawing hairlines, magnetic primary buttons, slow tide lines with
parallax in the hero, a brass reading-progress line, Lenis smooth scroll on marketing pages and a route fade. Transform
and opacity only; everything is disabled under `prefers-reduced-motion`.
