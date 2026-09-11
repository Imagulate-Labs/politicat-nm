# Banner regeneration — the four Zia-carrying banners

**Status:** 4 banners need regenerating. The pages currently render
`banner-placeholder.jpg` (2400×800, neutral) so nothing with a Zia is live.
Verified 2026-09-11: all four pages return 200 and reference the placeholder.

## Why

The Zia symbol was retired site-wide. It is baked into the pixels of four
banner images, so it cannot be removed by CSS or cropping — cropping would also
break the design canon ("when you're cropping the image, you're cropping the
story"). The images have to be regenerated without it.

`banner-pulse.jpg` was checked and is **clean** — no Zia. Leave it alone.

## Exactly what carries a Zia

Confirmed by direct visual inspection of each file, not by filename.

| File | Zia instances | Where |
|---|---|---|
| `banner-county.jpg` | **2** | Cat's hatband; and the large teal map-pin badge he holds |
| `banner-explore.jpg` | 1 | Cat's hatband |
| `banner-learn.jpg` | **2** | Cat's hatband; and the woven wall hanging at right |
| `banner-trail.jpg` | 1 | Cat's hatband |

Two of the four have a **second** Zia away from the hat. A regeneration that
only fixes the hatband will still ship a Zia on county and learn.

## Specification

- **Dimensions: 2400 × 800** (3:1). The current originals are 2000×700 (2.86:1),
  which does not match `--pb-ratio` on the page banners. The placeholder is
  already 2400×800 — match it.
- **Composition: subject on the RIGHT, empty ground on the LEFT.** All five
  existing banners do this, and the left third is where `.pb-copy` (eyebrow,
  H1, paragraph, facts row) overlays. Losing that empty area makes the
  headline unreadable.
- **No Zia anywhere** — hatbands, badges, textiles, pottery, signage, tile.
  Check the whole frame, not the character.
- **Keep the cast and setting.** These are the existing characters in their
  established scenes; this is a symbol removal, not a redesign.
- Scene per file: county = cat over a county map; explore = cat and Chispa with
  magnifier over a lit map; learn = cat teaching at a chalkboard; trail = cat
  with a lantern in an archive at night.

## When the files exist

Replace the four originals, then point each page back at its own banner:

| Page | Change |
|---|---|
| `county.html` | `banner-placeholder.jpg` → `banner-county.jpg` |
| `explore.html` | `banner-placeholder.jpg` → `banner-explore.jpg` |
| `learn.html` | `banner-placeholder.jpg` → `banner-learn.jpg` |
| `trail.html` | `banner-placeholder.jpg` → `banner-trail.jpg` |

Also update `--pb-ratio` on each page's `.page-banner` to `2400/800` so the
art is not letterboxed.

Re-run the audit afterwards and look at the images. A filename is not evidence
that a symbol is gone.
