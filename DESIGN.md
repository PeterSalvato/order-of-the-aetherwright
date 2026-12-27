---
name: Order of the Ætherwright
description: A small printed service booklet for an order that takes itself seriously. Black toner on white paper, one center axis, the Order's own marks as the ornament.

colors:
  paper: "#ffffff"
  ink: "#0b0b0b"
  # Two values only.

typography:
  body:            { fontFamily: "Space Mono", fontSize: 15px (16px on phones), lineHeight: 1.65 }
  display:         { fontFamily: "Aptly", fontWeight: 700, case: upper and lower }   # the sigil's lettering; Adobe Fonts web project dii1fja
  page-title:      { fontSize: "clamp(76px, 22vw, 128px)", lineHeight: 0.86 }
  section-heading: { fontSize: 38px (34px on phones) }
  lead:            { fontFamily: "Aptly", fontSize: 26px }
  codex-line:      { fontFamily: "AE Codex", fontSize: "clamp(38px, 10.6vw, 104px)" }

layout:
  max-width: 928px
  content-measure: 60ch
  breakpoint: 700px

textures:
  toner: assets/art/worn.png    # white specks and patches, laid through titles, headings and marks
  rule: assets/art/rule.png     # the divider line, in the same toner
---

# Order of the Ætherwright design

Rules for aetherwright.com. This version replaces the loud photocopied tract of October and November 2026, on Peter's word of December 27, 2026. When a design tool or skill disagrees with this file, this file wins.

## Overview

The Order is a structure for creative practice: eight glyphs, a codex, a sigil. The site presents it like the booklet handed out at a ceremony. It's played straight, as if the Order were real.

- **Ceremony comes from restraint.** White space, one center axis, and the Order's own marks. No effects doing the work.
- **Black and white only.** No spot color, no grays.
- **Toner on everything but the reading.** Titles, headings, leads, Codex lines, marks and divider lines are worn. Body copy, short descriptions and small labels are solid.
- **It must not look like a docs site.** No side labels, no sidebar, no hairline tables.
- **No winking, no Halloween, no horror-movie fonts.**

## What Peter rejected on December 27, 2026

- Giant Roman numerals: "silly and pointless". The parts carry marks from the Codex instead.
- Full-width capitals, reversed black bars, tilted paste-up strips and dirty copier edges: "shouty", "a bit ham handed", "over the top w/ the xerox".
- A clean version with labels on the left and text on the right: "too docs-y".

## The five marks

| Mark | Part | In the Codex |
|------|------|--------------|
| `#` | Manifesto | the grid |
| `<` | Glyphs | opens Deconstruction |
| `∴` | Codex | opens Iteration |
| `>` | Sigil | opens Synthesis |
| `|||` | Practice | closes Synthesis |

They stand beside the part names in the contents, and alone as the menu at the top of every part, with the current one underlined. The eight domain glyphs are never used this way, because each already names a kind of work. The marks are set in each part's front matter (`mark`, `summary`).

## Typography

**Aptly** (Nick Shinn, Shinntype) is the display face, because the sigil's wordmark is set in it. Upper and lower case, never all capitals. The font files are never committed. **Space Mono** sets running text and small labels. **AE Codex** sets Codex lines and marks, thickened slightly to sit with the sigil. No typewriter faces: that look belongs to Savepoint.

## Toner

`tools/tract-art.py` builds the art in `assets/art/` from the sigil and Peter's licensed True Grit scans. Only the finished art is committed.

The wear is white specks everywhere and heavier patches here and there, like the worn side of the sigil. Larger type also gets a very slightly soft edge (`#edge` in the layout). Rougher edges were tried and looked like a horror font. Thin marks don't get the soft edge.

## Layout

One centered column. Titles, headings, leads, marks and Codex lines are centered. Running text, rules and tables are left-aligned in a 60ch measure. The Manifesto's short articles are centered. Sections are divided by a toner rule across the full column.

The cover is the sigil lockup, one sentence, and the contents. The Codex line is the largest thing on the Codex page after its title.

## Motion

None. Tried and cut on November 5, 2026: "hokey and cheap", "too modern web", "tacky". Don't add motion without Peter's ask.

## Don't

- No color, no grays, no shadows.
- No large black areas or reversed bars.
- No texture on the paper or on body copy.
- No stock grunge: no splatter brushes, fake tape or distressed web fonts.
- No Joinery palette, no Savepoint purple.

## Open

- The Order's own face for the Codex characters, once Peter draws it.
- The sigil drawing shows two pentagons in the lower positions, one upside down. The text gives the lower right to Code, a hexagon.
