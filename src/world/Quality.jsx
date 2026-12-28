import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

const LEVELS = [1.5, 1.25, 1, 0.75]; // pixels drawn per screen pixel

// Keeps the page smooth: if a device can't hold about 50 frames a second,
// draw fewer pixels.
export default function Quality() {
  const setDpr = useThree((state) => state.setDpr);
  const counter = useRef({ frames: 0, time: -2, level: 0 });

  useFrame((_, delta) => {
    const count = counter.current;
    if (delta > 0.25) return; // the tab was in the background
    count.time += delta;
    if (count.time < 0) return; // the first 2 seconds are slow on every device
    count.frames += 1;
    if (count.time < 1.5) return;
    if (count.frames / count.time < 50 && count.level < LEVELS.length - 1) {
      count.level += 1;
      setDpr(Math.min(window.devicePixelRatio, LEVELS[count.level]));
    }
    count.frames = 0;
    count.time = 0;
  });

  return null;
}
