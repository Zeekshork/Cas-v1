# Nocturne of the Crimson Vow

A 2D browser-based Metroidvania with romance and branching narrative, built in
HTML5 / JavaScript / Phaser 3.

> *A fallen exorcist returns to the cursed castle of her former order, hunts
> the vampire lord who murdered her coven, and along the way recruits — and
> possibly falls for — six rival monster hunters.*

## Tech

- **[Phaser 3](https://phaser.io/)** — MIT — game framework
- **[Howler.js](https://howlerjs.com/)** — MIT — audio
- **[inkjs](https://github.com/y-lohse/inkjs)** — MIT — branching dialogue
- **[idb-keyval](https://github.com/jakearchibald/idb-keyval)** — MIT — saves
- **[Vite](https://vitejs.dev/)** — MIT — dev server / bundler

## Running locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173. Click the title screen to unlock audio per
browser autoplay policy, then interact.

## Building for production

```bash
npm run build
npx serve dist
```

The `dist/` folder is a self-contained static site. Deploy by zipping its
contents for Itch.io, drag-and-dropping onto Netlify, or pushing to
GitHub Pages (the Vite config uses `base: './'` so any subpath works).

## Project layout

See the design spec for the full structure. Top-level highlights:

| Path | Purpose |
|------|---------|
| `src/main.js` | Phaser game bootstrap |
| `src/scenes/` | Boot, Preload, Title, Game, Dialogue, UI |
| `src/systems/` | Singleton systems (romance, saves, input, audio, dialogue) |
| `src/entities/` | Player, enemies, bosses |
| `src/ui/` | DOM overlays for menus |
| `public/assets/` | Committed art/audio/fonts — **each subfolder has a `LICENSE.txt`** |
| `public/maps/` | Tiled JSON tilemaps |
| `public/story/` | Compiled Ink `.json` files |
| `story/` | Authoring `.ink` sources |

## Assets & licensing

**Every** sprite, tile, sound, music track, and font must come from an
approved free/CC0/CC-BY source. Before committing a new asset file:

1. Drop the artist's README/license text into the category's `LICENSE.txt`.
2. Add a row to `CREDITS.md` at the repo root.

Approved sources are documented in the design spec (Section 3). No ripping,
no paid packs without a license, no AI-generated art.

## Status

**Phase 0 — Setup.** Vite + Phaser skeleton, scene graph, system singletons
stubbed, title screen renders. No gameplay yet.

See the design spec for the full 10-phase roadmap.
