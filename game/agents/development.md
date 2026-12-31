# development.md

## Overview

Beacon Run lives in `%USERPROFILE%\Documents\Github\2026-12-Code-Base-Animation\game`. Deliver three power cells to Gull Island’s beacon. Combat, AI and construction are future ideas.

## Coding framework

Babylon.js 8, TypeScript, Vite and Node 22. No emulator or Blender needed.

## How to form the world

Define footprints in terrain, build meshes in landscape, paint surfaces in textures and place props in scenery. Keep collision aligned with the visible slopes. Check routes while carrying a cell.

## How to write game code

Keep the entry point small. Separate systems by responsibility. Simulate at 60 Hz. Update demo and test routes together when layouts change. Keep these guides current.

## Launching the game and checking your work

From the game folder, run `npm.cmd ci` if dependencies are missing. Use `Play.cmd` or `npm.cmd run dev -- --host 127.0.0.1 --port 5189 --strictPort`.

- [Play](http://127.0.0.1:5189/) or [show the visible demo](http://127.0.0.1:5189/?watch=1). P pauses the demo. Movement takes over. Let the user interrupt.
- WASD/arrows move, Space jumps, E interacts, M maps, C compares cameras, R restarts.
- Run `npm.cmd test`, `npm.cmd run build` and `npm.cmd run smoke`. The headless Edge check expects 3/3, then prints 0/3 on restart. Inspect `original.png`, `preview.png` and `overview.png`.

## Overview of files made so far

- `main.ts` runs the loop. `index.html` holds the HUD. `smoke.mjs` tests deliveries.
- In `src/`, `render.ts` provides shared drawing tools.
- `terrain.ts`, `landscape.ts`, `textures.ts`, `scenery.ts` build the world.
- `runner.ts`, `movement.ts`, `controls.ts` handle character, physics, input and demo.
- `mission.ts` handles cells, beacon and victory.
- `camera.ts` follows the player. `framing.ts` owns presets and sliders.
