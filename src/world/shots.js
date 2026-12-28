import { Vector3 } from "three";
import { world } from "./state.js";

// One camera shot per page section, in page order.
//   at:    where the camera looks (a point, or the name of a planet to follow)
//   from:  where it stands. For a planet: how far outside it, and how much above it
//   lift:  look this much above the planet, to fit its screenshot in
//   veil:  how much the machine fades out behind the text, 0 to 1
//   shift: slides the picture sideways, to leave room for the text (desktop only)
//   fit:   [width, height] of what must be visible on a phone, in scene units
//   phoneAt: where it looks on a phone, when that differs
//   sky:   [colour at the top, colour at the bottom]
export const shots = [
  { at: [0, -0.2, 0], from: [0, 5.6, 17], shift: 0.23, veil: 0.4, fit: [8.6, 5], sky: ["#dd8063", "#f8d0ac"] },
  { at: "finance", outside: 4.3, above: 0.75, lift: 0.74, shift: 0.24, veil: 1, fit: [2.9, 3], sky: ["#e08a6c", "#f9d5b0"] },
  { at: "school", outside: 4.3, above: 0.75, lift: 0.74, shift: -0.24, veil: 1, fit: [2.9, 3], sky: ["#8fc0ad", "#ece8c2"] },
  { at: "website", outside: 3.6, above: 0.8, shift: 0.24, veil: 1, fit: [2.6, 2.6], sky: ["#e6a068", "#fbdfaa"] },
  { at: [0, 0.2, 0], from: [-11, 1.5, 10], shift: -0.24, veil: 1, fit: [7.5, 5], sky: ["#4c1b37", "#9c3f3f"] },
  { at: [0, 0, 0.7], from: [0, 24, 11.5], shift: 0.19, veil: 0.15, fit: [19, 13], sky: ["#35142f", "#84353f"] },
  { at: [0, 3.5, 0], phoneAt: [0, 0.2, 0], from: [0, 1, 18.5], shift: 0, veil: 0, fit: [9, 6], sky: ["#1a1026", "#6b2f45"] },
];

const point = new Vector3();

// Fills "out" with the camera position and the point it looks at.
function readShot(shot, isWide, out) {
  if (typeof shot.at === "string") {
    world.planets[shot.at]?.getWorldPosition(point);
    const distance = Math.hypot(point.x, point.z) || 1;
    const scale = (distance + shot.outside) / distance;
    out.look.copy(point).setY(point.y + (shot.lift ?? 0));
    out.position.set(point.x * scale, point.y + shot.above + (shot.lift ?? 0) * 0.6, point.z * scale);
  } else {
    out.look.set(...((!isWide && shot.phoneAt) || shot.at));
    out.position.set(...shot.from);
  }
}

const a = { position: new Vector3(), look: new Vector3() };
const b = { position: new Vector3(), look: new Vector3() };

function blendSetting(name, usual, first, second, t) {
  const from = shots[first][name] ?? usual;
  const to = shots[second][name] ?? usual;
  return from + (to - from) * t;
}

// Blends two neighbouring shots. The camera swings around the sun instead of
// moving in a straight line, because a straight line would fly through it.
export function blendShots(section, isWide, out) {
  const first = Math.min(shots.length - 1, Math.floor(section));
  const second = Math.min(shots.length - 1, first + 1);
  const t = section - first;
  readShot(shots[first], isWide, a);
  readShot(shots[second], isWide, b);

  const angleA = Math.atan2(a.position.x, a.position.z);
  let turn = Math.atan2(b.position.x, b.position.z) - angleA;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn)); // take the short way round
  const radiusA = Math.hypot(a.position.x, a.position.z);
  const radiusB = Math.hypot(b.position.x, b.position.z);
  const angle = angleA + turn * t;
  const radius = radiusA + (radiusB - radiusA) * t;

  out.position.set(
    Math.sin(angle) * radius,
    a.position.y + (b.position.y - a.position.y) * t,
    Math.cos(angle) * radius,
  );
  out.look.lerpVectors(a.look, b.look, t);
  out.shift = shots[first].shift + (shots[second].shift - shots[first].shift) * t;
  out.veil = blendSetting("veil", 0, first, second, t);
  for (const i of [0, 1]) {
    out.fit[i] = shots[first].fit[i] + (shots[second].fit[i] - shots[first].fit[i]) * t;
  }
}
