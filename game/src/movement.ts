import { Vector3 as V } from '@babylonjs/core/Maths/math.vector'
import { ground, passable } from './terrain'
import { body, player, animateRunner } from './runner'
import { held, base, updateMission } from './mission'
import { down, takeJump, pollControls } from './controls'
const p = player.position
let altitude = 0,
  vy = 0,
  time = 0
function traverse(dx: number, dz: number) {
  if (passable(p.x + dx, p.z + dz)) {
    p.x += dx
    p.z += dz
    return
  }
  if (dx && passable(p.x + dx, p.z)) p.x += dx
  if (dz && passable(p.x, p.z + dz)) p.z += dz
}
export function simulate(dt: number, blockers: V[]) {
  if (!pollControls()) return
  if (takeJump() && altitude === 0) vy = 7
  time += dt
  const x = down('D', 'Right') - down('A', 'Left'),
    z = down('W', 'Up') - down('S', 'Down'),
    len = Math.hypot(x, z)
  if (len) {
    const speed = ((held ? 4.7 : 6.6) * dt) / len
    traverse(x * speed, z * speed)
    const angle = Math.atan2(x, z) - body.rotation.y
    body.rotation.y += Math.atan2(Math.sin(angle), Math.cos(angle)) * 0.24
  }
  for (const b of blockers) {
    const dx = p.x - b.x,
      dz = p.z - b.z,
      d = Math.hypot(dx, dz),
      r = b === base.position ? 1.18 : 1
    if (d < r && d > 0) {
      traverse(dx * (r / d - 1), dz * (r / d - 1))
    }
  }
  vy -= 19 * dt
  altitude = Math.max(0, altitude + vy * dt)
  if (!altitude) vy = 0
  const floor = ground(p.x, p.z)
  p.y = floor + altitude
  animateRunner(time, len > 0, !!held)
  updateMission(time)
}
