# Beacon Run — handoff for the next assistant

Last checked 31 December 2026. This guide applies to the game directory. Check the current code and the user's latest requests before relying on a historical result.

## Start here

Beacon Run is a local, original 3D action prototype built with Babylon.js 8, TypeScript and Vite. The current mission on Gull Island is to find three gold power cells, carry them one at a time and install them in the central beacon. The user likes the playful low-poly feel of Team Buddies. Use it to study general design principles. Keep our world, characters, artwork and implementation original.

The Windows project is at `%USERPROFILE%\Documents\Github\2026-12-Code-Base-Animation\game`. The repo root is one level above. Other projects share this repo. Work inside game unless the task calls for something else. Check existing edits before changing files. A file saved locally is not necessarily committed or pushed.

### Run the game

Use PowerShell in the game directory. Node 22.13 worked here. If dependencies are missing on a fresh checkout, run `npm.cmd ci` with the lockfile. Blender, Redux and a ROM are unnecessary for the game.

```powershell
Set-Location "$HOME\Documents\Github\2026-12-Code-Base-Animation\game"
npm.cmd run dev -- --host 127.0.0.1 --port 5189 --strictPort
```

Check for an existing server first. If the port is occupied, verify its page is Beacon Run before reusing it. Double-clicking `Play.cmd` also launches Vite and opens the browser, but may use a different port.

- Play at http://127.0.0.1:5189/ or watch http://127.0.0.1:5189/?watch=1 on the explicit port above.
- Move with WASD or arrows. Space jumps. E picks up, drops or installs a cell depending on proximity. M toggles the overhead map. C compares camera presets. R restarts in manual play.
- The user wants to **watch and interrupt playtests**. For a demonstration, use a visible browser, announce what you are testing and give them room to respond. P pauses or resumes the demo. Movement takes over from the demo. A headless test is useful for verification but invisible to the user.
- When the user says wait, stop inputs and checks until they give the word. Tell them when you deliberately pause a game so it does not look frozen.

## Where to make changes

Keep the entry point small and split new systems by responsibility. Read the relevant modules together before editing.

| File | Responsibility |
| --- | --- |
| `main.ts` | Builds the scene and blocker list, advances the simulation at 60 Hz, updates the view and renders. |
| `index.html` | Canvas, HUD, prompts, win message and CSS. |
| `src/render.ts` | Engine, scene, lighting, materials, mesh helpers, texture painting and seeded randomness. |
| `src/terrain.ts` | Tier and mountain footprints, tree positions, height samples, shoreline and movement limits. |
| `src/landscape.ts` | Ground mesh, cliff slopes, caps and texture coordinates. |
| `src/textures.ts` | Painted terrain, leaf patches, pond, cobbles, cliff motifs and summit textures. |
| `src/scenery.ts` | Tree models, lighthouse, flags, sea accents and scenery blockers. |
| `src/runner.ts` | Capsule mesh, face artwork, gloves, boots, shadow and animation. |
| `src/movement.ts` | Player motion, gravity, slope checks, obstacle response and simulation updates. |
| `src/mission.ts` | Beacon, cell locations, carry and delivery rules, score, prompts and victory. |
| `src/controls.ts` | Keyboard input, map, demo sequence, pause and manual takeover. |
| `src/camera.ts` | Follow smoothing, view position, field of view and overhead map. |
| `src/framing.ts` | Presets A and B, live sliders and runner scale. |
| `smoke.mjs` | Local Edge test with a test-only Vite hook. Drives a known delivery route. |

### Decisions to preserve

- **Preset B is the approved default.** A closer camera and smaller runner make the terrain feel larger. B uses scale 0.66, height 8.5, distance 12.8, target height 0.82, look-ahead 0 and tracking 1. The vertical FOV is 0.76 radians. Keep A available for comparisons. Live slider adjustments reset on reload. If scale changes, check the shadow, floating hands, carried cell and collision clearance.
- The runner is one rounded torso/head with a painted face and detached hands and feet. Keep the silhouette readable while moving. Use bold colours and low-poly forms.
- Geometry defines silhouettes and traversable space. Paint small details into repeating textures. Grass fringes, stone bands, foliage patches and the rail design on rock faces are flat artwork. Decorative rails have no separate collision.
- Build hills as shallow straight slopes leading to level plateaus with clipped corners. A smaller tier may sit on top. Mountains use taller, steeper slopes and flat caps. Place them in groups with open passages, sheltered areas and landmarks. Trees have short trunks and broad faceted crowns.
- Changes to terrain affect rendering, passability, the demo and tests. Check the approach to each cell, the return journey while carrying it and the east and lagoon passages. Update the demo and test routes together if the layout changes. Preserve the distinction between accessible hills and blocked cliffs.

## Verify a change

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run smoke
```

The first command type-checks. The second builds into `dist`. The third launches headless Microsoft Edge via Playwright Core, normally using a local server on 4198. It rewrites `original.png` (A), `preview.png` (B) and `overview.png` (map). Inspect the images for visual changes. The test asserts 3/3 deliveries and prints the restart count, which should be 0/3. It does not assert every visual or collision detail. Do not edit generated bundles or dependencies. The last run passed with a Vite bundle-size warning.

Combat, team AI, vehicles and multi-crate construction have been discussed. They are future ideas, not implemented features or an agreed next task. Ask what to prioritise if the next request is open-ended. Update this guide when workflows or agreed defaults change.

## Optional reference emulator — separate from Beacon Run

Only use Redux when the user wants reference gameplay or diagnostics. **The user handles closing emulator instances.** Check for a running instance before launching. Never assume a refused HTTP connection means the emulator is closed. The actual window may be named `pcsx-redux.main`. Do not kill, restart, load a state or overwrite progress without the user's direction.

Local paths on this PC, relative to `%USERPROFILE%`:

- Bridge workspace: `Documents\Codex\2026-12-30\referenced-chatgpt-conversation-this-is-an`. The original helper scripts are in `outputs`. The extracted emulator is in `work\redux`. The launcher depends on that relative layout and copies `probe.lua` into the emulator directory.
- Archive: `Downloads\pcsx-redux-nightly-36290.20261230.17-x64.zip`.
- US BIOS: `Downloads\bios\scph5501.bin`. Disc: `Downloads\Team Buddies\Team Buddies (USA)\Team Buddies (USA).cue` with both BIN tracks alongside it. Keep these personal files outside the repo.
- Last verified Battle Hill save was **Redux slot 1**. Recheck availability before relying on it. Save slots can change. Do not assume that the current session is loaded, running or paused.

The known launcher is `outputs\Launch-Redux.cmd`. It uses interpreter mode, normal settings, the built-in HTTP server and the Lua probe. No custom socket is required. The web server may listen beyond localhost, so keep it on a trusted network. Slow loading and attract-mode demos have both occurred. The cause of earlier stalls was never confirmed.

For an already running instance, these PowerShell checks are read-only:

```powershell
$bridge = "$HOME\Documents\Codex\2026-12-30\referenced-chatgpt-conversation-this-is-an\outputs\redux.mjs"
node $bridge status
node $bridge regs
node $bridge caps
Invoke-RestMethod http://127.0.0.1:8080/api/v1/state/usage
```

The JavaScript client defaults to 127.0.0.1:8080. Set `REDUX_PORT` if the user changed the port. Status uses native HTTP. Registers, capabilities and timed inputs need the Lua handlers. A 404 on the probe can mean Lua was never loaded. GPU dump functions were detected, but end-to-end recording was not verified.

For authorised gameplay, `node $bridge pause` precedes `node $bridge step 1` or `node $bridge press DOWN 6`. Both leave the emulator paused. Counts are VSyncs, which can differ from rendered frames. `node $bridge screen` writes a PNG to the current directory, so run it in the bridge workspace's work folder. `node $bridge resume` resumes play. Restore the intended pause state and tell the user what changed.
