---
name: Mandatory Ventures — Label direction
description: The trademark pack for mandatory.ventures, taken from the Label direction.
colors:
  light-text: "#1E1C1A"
  light-accent: "#1F3E8F"
  light-editor-red: "#D0040F"
  dark-text: "#FFF3DA"
  dark-accent: "#7C9CFF"
  dark-editor-red: "#F0303A"
typography:
  display:
    fontFamily: Bodoni Moda
  body:
    fontFamily: Courier Prime
---

# Mandatory Ventures — Label direction

> **Partial.** Written 2026-11-22 to record the trademark pack. The site still serves four directions from a chooser at `/` (Label, Annual Report, Paste-Up, Broadsheet). The pack follows **Label**, because the favicon was already Label's look, the chooser renders in the label theme, and Label is marked "closest to the north star". If another direction is promoted, rebuild the wordmark from its nameplate. Tokens were verified against `src/styles/themes/label.css`, which stays the source of truth. The other Stitch sections aren't written yet; see the `maintain-design-md` skill.

## Overview

Goldsholl's parcel label: a printed letterhead, one red hairline rule, typed content below.

## Imagery

### Trademark pack

In `public/`, every piece outlined to paths (an `<img>` cannot load web fonts).

| Piece | File |
|---|---|
| appIcon | `appIcon__Mandatory-Ventures.svg`: the typewriter *m* over the red rule, on cream (same as `favicon.svg`) |
| favicon | `favicon.svg` (the *m* outlined in Courier Prime 700; it was live Courier New text) |
| wordmark | `wordmark__Mandatory-Ventures--{Dark,Light}-Mode.svg`: *mandatory ventures* in Bodoni Moda italic 400, lowercase, as Label's nameplate sets it, over the direction's one red hairline rule |
| trademark | `trademark__Mandatory-Ventures--{Dark,Light}-Mode.svg`: appIcon + wordmark |
| letterhead mark | `mark__Mandatory-Ventures--Letterhead--{Dark,Light}-Mode.svg`: `LabelMark.astro` (ledger, rubber stamp, editor's scribble) with its tokens resolved; for print and large placements, too detailed for icon sizes |
