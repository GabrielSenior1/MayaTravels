# Design System — Maya Travels S.A.S.

## Visual World
- **General Agency & Bitácora (`/`, `/bitacora`, `/bitacora/[slug]`):** *Bitácora Literaria Luminosa* — warm parchment sand paper paired with deep Caribbean cobalt ink and gold editorial accents.
- **Ruta Macondo Package (`/ruta-macondo`):** *Editorial Caribe & Mapa Ferroviario* — deep oceanic cobalt bands (`#072F5F`) contrasted with warm sand (`#FAF4EA` / `#F2E2C7`), gold metallic accents (`#DFAC4A` / `#C68B2C`), and an interactive railway station explorer (`Santa Marta → Ciénaga → Zona Bananera → Aracataca`).

## Color Tokens (`src/app/globals.css`)
- `--sand-paper: #FAF4EA` (primary page background)
- `--sand-warm: #F2E2C7` (secondary surface & cards)
- `--sand-logo: #D7B689` (sampled directly from `logo.jpeg`)
- `--sand-border: #DEC6A0` (1px hairline borders)
- `--cobalt-deep: #072F5F` (footer, Ruta Macondo hero & railway canvas)
- `--cobalt-brand: #0B4D94` (primary interactive buttons & brand wave blue)
- `--sea-turquoise: #1178AD` (secondary ocean highlight)
- `--gold-brand: #C68B2C` / `--gold-bright: #DFAC4A` (primary high-contrast CTA fills on cobalt; always paired with `#072F5F` ink)
- `--gold-text: #7D500A` (accessible ≥ 5:1 gold-ochre ink for small text on sand)
- `--ink: #0F223A` & `--ink-muted: #3D526B`

## Typography
- **Display:** `Vollkorn` (`--font-vollkorn`, 400–700, normal & italic) — literary Caribbean chronicle voice.
- **Body & UI:** `Figtree` (`--font-figtree`, 400–700) — crisp humanist readability.
- **Technical / Data:** `JetBrains Mono` (`--font-jetbrains-mono`) — strictly reserved for registration IDs (`NIT 902107722 · RNT 3017352`), railway distances (`KM 00`–`KM 88`), and photo counts.

## Assets & Provenance
- Official brand mark and emblem cropped from `logo.jpeg` into `public/images/logo-emblem.jpg` and `public/images/logo-mark.jpg`.
- All 34 curated photographs (`public/media/macondo/` and `public/media/blog/`) and 7 MP4 reels (`public/media/reels/`) are original field captures from `OneDrive_2026-12-16/Contenido Carlos/`.
