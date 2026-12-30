import { Vector3 as V } from '@babylonjs/core/Maths/math.vector'
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera'
import { engine, scene } from './render'
import { ground } from './terrain'
export const follow = {
  verticalFov: 0.76,
  height: 10.5,
  distance: 15.5,
  targetHeight: 0.6,
  lookAhead: 2.55,
  tracking: 0.82,
}
const cam = new FreeCamera('follow', new V(0, 12, -15), scene)
cam.fov = follow.verticalFov
const focus = new V(0, 0, -3)
export function updateCamera(p: V, overview: boolean) {
  focus.y += (ground(p.x, p.z) - focus.y) * 0.12
  focus.x += (p.x * follow.tracking - focus.x) * 0.13
  focus.z += (p.z * follow.tracking - focus.z) * 0.13
  if (overview) {
    const height = 46 * Math.max(1, engine.getRenderHeight() / engine.getRenderWidth())
    cam.position.set(0, height, -height * 0.31)
    cam.setTarget(new V(0, 0, 0))
  } else {
    cam.position.set(focus.x, follow.height + focus.y, focus.z - follow.distance)
    cam.setTarget(new V(focus.x, follow.targetHeight + focus.y, focus.z + follow.lookAhead))
  }
}
