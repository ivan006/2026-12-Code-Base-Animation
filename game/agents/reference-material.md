# reference-material.md

## Overview

Team Buddies is a gameplay and art reference. Keep Beacon Run’s code and assets original.

## How to inspect the original

Compare screenshots before and after short inputs. Check scale, framing, routes and which details are painted. Battle Hill was last saved in slot 1. Verify before loading.

## The emulator-to-command-line bridge

From [game-bridge](../../game-bridge/README.md), run `node redux.mjs status`. Offline tests write to ignored `temp/`. Captures and traces go to ignored `sessions/`.

- `screen` saves a PNG in ignored `sessions/`. `regs` reads MIPS registers. `caps` checks GPU dump support.
- `pause` before `step 1` or `press DOWN 6`. Both count VSyncs and leave Redux paused. Use `resume` to continue.

Redux HTTP defaults to 127.0.0.1:8080. Override with `REDUX_PORT`. Timed input and inspection use `probe.lua`. GPU recording remains untested.

## Managing the emulator wisely

Check for an existing window even if HTTP fails. The user closes instances. Avoid duplicates and preserve saves. Use the launcher on a trusted network. It enables the web server and interpreter without test mode. Tell the user when paused. Stop immediately when asked to wait.

## Emulator keyboard controls

- Arrows move. Enter starts. Backspace selects.
- X = Cross, Z = Square, S = Triangle, D = Circle.
- Q/R = L1/R1, A/F = L2/R2, W/T = L3/R3.

## Where the original game and emulator files are

Relative to `%USERPROFILE%` on this PC.

- Bridge — `game-bridge/` in this repository. See `README.md` and ignored `local.json`.
- Emulator — `Documents\Codex\2026-12-30\referenced-chatgpt-conversation-this-is-an\work\redux\pcsx-redux.exe`
- Archive — `Downloads\pcsx-redux-nightly-36290.20261230.17-x64.zip`
- BIOS — `Downloads\bios\scph5501.bin`
- Disc — `Downloads\Team Buddies\Team Buddies (USA)\Team Buddies (USA).cue`. Keep both BIN tracks beside it.


