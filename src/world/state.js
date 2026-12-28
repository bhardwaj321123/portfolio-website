// Values that change on every frame. They live in a plain object, not in React
// state, because setting React state 60 times a second would redraw the page
// 60 times a second.
// Nothing here may import three.js: the page uses this file too, and would then
// have to download three.js before it can show any text.
export const world = {
  section: 0, // 0 = hero, 1 = first project ... 2.5 = halfway between two
  pointer: { x: 0, y: 0 }, // -1 to 1 across the window
  timeSpeed: 1, // set by the slider in the hero
  spin: 0, // how far the visitor has turned the machine, in radians
  spinSpeed: 0,
  motion: 0, // how much is moving right now, 0 to 1. Drives the blur.
  veil: { side: 1, strength: 0 }, // where the machine fades out behind text
  windows: [0, 0, 0, 0], // phones: where it stays visible (top and bottom, twice)
  planets: {}, // name -> three.js object, so the camera can follow it
};

export const reducedMotion = 
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Moves a value towards a target at the same pace on any screen speed.
export function damp(value, target, pace, dt) {
  return value + (target - value) * (1 - Math.exp(-pace * dt));
}
