# Freeway Kings

**Buy cheap. Build fast. Rule the freeway.** An open-world 3D street racing RPG for the browser, set on 421 miles of full-scale Southern California freeway. By Tiny Mana Studios.

- Website source: `site.html`. Game source: `play/game.html`. Both are built into `docs/`. In dev, open `/site.html` or `/play/game.html`.
- **Publishing:** GitHub Pages works from `main` with either `/ (root)` or `/docs`. Run `npm run build` and commit `docs/` to update the live site.

```
npm install
npm run dev        # website and game with live reload
npm test           # physics, tuning, market, races, career, saves, road network
npm run build      # type-check and build into docs/
npm run playtest   # plays the built game in a real browser (needs Playwright)
```

| | Drive | Flash | Enter | Camera | Shift | Handbrake | Map | Pause |
|---|---|---|---|---|---|---|---|---|
| Keyboard | Arrows / WASD | F | E | C | Shift, Ctrl | Space | M | Esc |
| Controller | Triggers, left stick | Y / triangle | A / cross | D-pad up | Bumpers | B / circle | View / share | Menu |
| Touch | On-screen wheel and pedals | Flash | Tap the sign | View | Settings | Drift | Map | Top left |

Design: [GAME_DESIGN.md](GAME_DESIGN.md). Code: [ARCHITECTURE.md](ARCHITECTURE.md). What is next: [ROADMAP.md](ROADMAP.md). Asset sources and licences: [ASSET_MANIFEST.md](ASSET_MANIFEST.md).
