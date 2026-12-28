import { useEffect } from "react";
import { world } from "./state.js";

const smooth = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

// Turns the scroll position into world.section. It stays on a whole number
// while a section is on screen, and glides to the next one around each border.
export function useScrollSection() {
  useEffect(() => {
    let borders = [];

    function measure() {
      const sections = [...document.querySelectorAll("[data-section]")];
      borders = sections.slice(1).map((el) => el.getBoundingClientRect().top + window.scrollY);
      update();
    }

    function update() {
      // On phones the change is done by the time the next section is half in view.
      const isWide = window.innerWidth >= 900;
      const middle = window.scrollY + window.innerHeight * (isWide ? 0.6 : 0.75);
      const reach = window.innerHeight * (isWide ? 0.45 : 0.25);
      world.section = borders.reduce(
        (sum, border) => sum + smooth(clamp01((middle - border + reach) / (reach * 2))),
        0,
      );
    }

    // Images and fonts change the page height while loading, so measure again then.
    const watcher = new ResizeObserver(measure);
    watcher.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      watcher.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
}
