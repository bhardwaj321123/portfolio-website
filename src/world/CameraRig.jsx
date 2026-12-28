import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import { world, damp, reducedMotion } from "./state.js";
import { blendShots } from "./shots.js";
import { readWindows } from "./windows.js";

// Moves the camera to the shot for the current section, and measures how fast
// it moves so the blur knows how strong to be.
export default function CameraRig() {
  const shot = useMemo(() => ({ position: new Vector3(), look: new Vector3(), shift: 0, fit: [1, 1] }), []);
  const look = useMemo(() => new Vector3(), []);
  const before = useMemo(() => new Vector3(), []);
  const smoothed = useMemo(() => ({ section: 0, shift: null }), []);

  useFrame(({ camera, size }, delta) => {
    const dt = Math.min(delta, 0.05);
    const isWide = size.width >= 900;

    smoothed.section = reducedMotion ? world.section : damp(smoothed.section, world.section, 5, dt);
    blendShots(smoothed.section, isWide, shot);

    const shape = size.width / size.height;
    const opening = isWide ? null : readWindows(size.height);
    shot.position.sub(shot.look);
    if (isWide) {
      // Small laptops are narrower, so the camera steps back a little.
      shot.position.multiplyScalar(Math.max(1, 1.85 / shape));
    } else {
      // On phones, stand just far enough away to fit the shot into its window.
      const view = 2 * Math.tan((camera.fov * Math.PI) / 360); // height seen from 1 unit away
      shot.position.setLength(Math.max(shot.fit[0] / shape, shot.fit[1] / opening.height) / view);
    }
    shot.position.add(shot.look);

    // Lean a little towards the pointer, so the scene feels solid.
    if (!reducedMotion) {
      shot.position.x += world.pointer.x * 0.5;
      shot.position.y += world.pointer.y * 0.35;
    }

    // The side follows the shift, and the fade drops to nothing as it changes over.
    world.veil.side = isWide ? Math.sign(shot.shift) : 0;
    world.veil.strength = isWide ? shot.veil * 0.93 * Math.min(1, Math.abs(shot.shift) / 0.15) : 1;

    before.copy(camera.position);
    camera.position.copy(shot.position);
    look.copy(shot.look);
    camera.lookAt(look);

    // Slide the picture: sideways on a wide screen, into the window on a phone.
    const x = isWide ? -shot.shift * size.width : 0;
    const y = isWide ? 0 : size.height * (0.5 - opening.middle);
    camera.setViewOffset(size.width, size.height, x, y, size.width, size.height);

    const cameraSpeed = before.distanceTo(camera.position) / Math.max(dt, 0.001);
    const target = Math.min(1, cameraSpeed / 22 + Math.abs(world.spinSpeed) / 5 + (world.timeSpeed - 1) / 14);
    world.motion = damp(world.motion, reducedMotion ? 0 : target, 8, dt);
  });

  return null;
}
