# Redux bridge

Local PCSX-Redux diagnostics using its HTTP server and a Lua handler. Node 22, no npm install. Run commands here.

## Windows setup

1. Copy `local.example.json` to `local.json`. Set absolute paths to your emulator, BIOS and disc. Forward slashes work.
2. Run `node launch.mjs --check` to verify files without starting Redux. Run `node test.mjs` for an offline input test.
3. Check for an existing instance first. If none is open, run `Launch-Redux.cmd`. This copies the probe beside Redux and starts interpreter mode with the web server enabled. Use a trusted network since Redux can listen beyond localhost.

For an existing session, enable the web server and load this folder’s `probe.lua` from the Lua console with `dofile([[C:/full/path/to/probe.lua]])`. Reload it after edits. Set `REDUX_PORT` for a nondefault client port.

## Commands

```powershell
node redux.mjs status
node redux.mjs regs
node redux.mjs caps
node redux.mjs screen
```

Status and screenshots use native HTTP. Screenshots go to ignored `sessions/`. Registers, GPU capability checks and controller commands require the probe. GPU recording is not implemented in the client.

```powershell
node redux.mjs pause
node redux.mjs step 1
node redux.mjs press DOWN 6
node redux.mjs resume
```

Step and press accept 1–600 VSyncs and leave Redux paused. A VSync can repeat a game frame. Use `node redux.mjs stop` to cancel a pending action and release the button. Run only one experiment at a time.

Keep local settings, captures, emulator binaries, BIOS, game images and saves out of Git.
