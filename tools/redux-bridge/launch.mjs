import { spawn } from 'node:child_process'
import { copyFile, readFile, stat } from 'node:fs/promises'
import { dirname, isAbsolute, join } from 'node:path'
import { once } from 'node:events'

async function launch() {
  const options = process.argv.slice(2)
  if (options.length && (options.length !== 1 || options[0] !== '--check')) {
    throw Error('Usage: node launch.mjs [--check]')
  }
  const config = new URL('./local.json', import.meta.url)
  const probe = new URL('./probe.lua', import.meta.url)
  const paths = JSON.parse((await readFile(config, 'utf8')).replace(/^\uFEFF/, ''))
  for (const name of ['emulator', 'bios', 'disc']) {
    const path = paths[name]
    if (!path || !isAbsolute(path) || !(await stat(path)).isFile()) {
      throw Error('Check the absolute file path for ' + name)
    }
  }
  const {emulator, bios, disc} = paths
  if (!(await stat(probe)).isFile()) throw Error('Missing probe.lua')
  if (disc.toLowerCase().endsWith('.cue')) {
    const cue = await readFile(disc, 'utf8')
    for (const [,track] of cue.matchAll(/^\s*FILE\s+"([^"]+)"/gmi)) {
      if (!(await stat(join(dirname(disc), track))).isFile()) throw Error('Missing track ' + track)
    }
  }
  if (options.includes('--check')) {
    console.log('Emulator, BIOS, disc, referenced tracks and Lua probe found.')
    return
  }
  const cwd = dirname(emulator)
  // Redux resolves -dofile in its own working directory.
  await copyFile(probe, join(cwd, 'redux-bridge-probe.lua'))
  const child = spawn(emulator, ['-interpreter', '-webserver', '-bios', bios,
    '-iso', disc, '-dofile', 'redux-bridge-probe.lua', '-run'],
    {cwd, detached:true, stdio:'ignore'})
  await once(child, 'spawn')
  child.unref()
}
launch().catch(error => { console.error(error.message); process.exitCode = 1 })
