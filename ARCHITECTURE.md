# Architecture

TypeScript, Three.js (WebGL 2), Vite. Simulation code has no rendering imports, so it runs in Node tests and could move to another engine.

| Folder | Role |
|---|---|
| `src/data` | Cars, parts, crews, rivals, places, road network. Add content here |
| `src/world` | `geo.ts` projection, regions, elevation. `roads.ts` builds every drivable strip |
| `src/sim` | Spec from parts, vehicle physics, traffic, rival driver, race referee, GPS |
| `src/game` | Career rules, market, saves, input, `game.ts` main loop |
| `src/render` | Streaming world, sky, procedural cars, traffic instancing, garage, signs |
| `src/ui`, `src/audio`, `src/site` | HUD and menus, synthesised sound, website |
| `tools` | Waypoint files and `build_network.py`, which writes `src/data/network.json` |

**Strips.** Every road, ramp, flyover, street and lot is a centre-line with a width. The drivable world is the union of strips near your height, which is why freeways and streets join with no loading. Links between strips drive GPS, traffic and rivals.

**Floating origin.** Simulation uses 64-bit metres. Rendering is shifted near zero as you move, so nothing jitters 60 km from the start.

**Physics.** Custom two-axle slip-angle model at 120 Hz with friction ellipse, load transfer, torque curve, gears, turbo lag, drag, heat, wear and fuel. Chosen over Rapier because the road is an exact mathematical surface: it needs no collision mesh for 421 miles, runs cheaply on phones and gives repeatable tests.

**Saves.** IndexedDB, falling back to localStorage. Versioned with `v`.

**Quality.** Low, medium, high, plus an automatic mode that steps down when frames run slow. `?q=low` forces a level.
