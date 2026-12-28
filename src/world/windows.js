import { world } from "./state.js";

const all = document.getElementsByTagName("section");
const opening = { middle: 0, height: 0 };

// Phones only. Each section keeps an empty window for the machine (SceneWindow
// in Section.jsx). This notes where the windows of the current section and the
// next one are, for the fade in MotionBlur, and returns where the camera should
// put the machine. All values are parts of the screen height, 0 at the top.
export function readWindows(screenHeight) {
  const first = Math.min(all.length - 1, Math.floor(world.section));
  const second = Math.min(all.length - 1, first + 1);
  const t = world.section - first;

  [first, second].forEach((section, i) => {
    const box = all[section].querySelector("[data-window]").getBoundingClientRect();
    world.windows[i * 2] = box.top / screenHeight;
    world.windows[i * 2 + 1] = box.bottom / screenHeight;
  });

  const [topA, bottomA, topB, bottomB] = world.windows;
  opening.middle = ((topA + bottomA) * (1 - t) + (topB + bottomB) * t) / 2;
  opening.height = (bottomA - topA) * (1 - t) + (bottomB - topB) * t;
  return opening;
}
