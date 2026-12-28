import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import { shots } from "./shots.js";
import { world, damp, reducedMotion } from "./state.js";

// Ties the page's text to the 3D scene on wide screens, so both move as one:
//  - each block of text turns and drifts with the camera
//  - on every screen, a link lies over the picture and planet of the current project
//  - a brass line joins the current planet to its title
export default function PageLink() {
  const blocks = useMemo(() => [], []);
  const links = useMemo(() => document.getElementsByClassName("scene-link"), []);
  const planet = useMemo(() => new Vector3(), []);
  const lean = useMemo(() => ({ x: 0, y: 0 }), []);

  useEffect(() => {
    blocks.push(...document.querySelectorAll("[data-float]"));
    return () => {
      document.documentElement.className = "";
      for (const block of blocks) block.style.cssText = "";
      blocks.length = 0;
    };
  }, [blocks]);

  useFrame(({ camera, size }, delta) => {
    const isWide = size.width >= 900;
    lean.x = damp(lean.x, world.pointer.x, 5, delta);
    lean.y = damp(lean.y, world.pointer.y, 5, delta);

    // If a window is made narrower, undo what the wide layout did to the text.
    if (!isWide && blocks[0]?.style.transform) {
      for (const block of blocks) block.style.cssText = "";
    }

    if (isWide && !reducedMotion) {
      blocks.forEach((block, i) => {
        const away = i - world.section; // 0 when this block is the one on screen
        if (Math.abs(away) > 1) return;
        const side = Math.sign(shots[i].shift); // 1: text on the left
        const turn = side * (5 + Math.abs(away) * 26) + lean.x * 3;
        block.style.transform =
          `perspective(1500px) translate3d(${lean.x * -10}px, ${lean.y * 7}px, ${-Math.abs(away) * 260}px) ` +
          `rotateY(${turn}deg) rotateX(${lean.y * 1.5}deg)`;
        block.style.opacity = Math.max(0, 1 - Math.abs(away) * 1.7);
      });
    }

    // On phones, dark text can still be on screen when the sky turns to night.
    const sky = world.section > 3.5 ? "night" : "day";
    if (document.documentElement.className !== sky) document.documentElement.className = sky;

    const current = Math.round(world.section);
    const block = blocks[current];
    if (!block) return;

    drawLine(camera, size, isWide, current, block);
    placeLink(camera, size, current);
  });

  function placeLink(camera, size, current) {
    const name = shots[current].at;
    for (const link of links) {
      const isCurrent = link.id === `open-${name}` && Math.abs(world.section - current) < 0.3;
      link.style.display = isCurrent ? "block" : "none";
      if (!isCurrent) continue;

      const position = world.planets[name].getWorldPosition(planet);
      // Pixels per scene unit at the planet's distance from the camera
      const unit = size.height / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.distanceTo(position));
      position.project(camera);
      const x = ((position.x + 1) / 2) * size.width;
      const y = ((1 - position.y) / 2) * size.height;
      // The picture hangs above the planet and is about 2.4 units wide from here
      link.style.width = `${unit * 2.4}px`;
      link.style.height = `${unit * 2.6}px`;
      link.style.transform = `translate(${x - unit * 1.2}px, ${y - unit * 2}px)`;
    }
  }

  function drawLine(camera, size, isWide, current, block) {
    const line = document.getElementById("leader-line");
    if (!line) return;
    const target = world.planets[shots[current].at];
    const strength = target && isWide ? 1 - Math.min(1, Math.abs(world.section - current) * 5) : 0;
    line.style.opacity = strength;
    if (strength === 0) return;

    // Where the planet appears on the screen, in pixels
    target.getWorldPosition(planet).project(camera);
    const x = ((planet.x + 1) / 2) * size.width;
    const y = ((1 - planet.y) / 2) * size.height;

    const rule = block.querySelector("[data-rule]").getBoundingClientRect();
    const textIsLeft = shots[current].shift > 0;
    const endX = textIsLeft ? rule.right : rule.left;
    const radius = size.height * 0.2; // stop at the planet's edge
    const startX = x + (textIsLeft ? -radius : radius);
    // Down the gap beside the text, then across, so it never crosses the screenshot
    const out = textIsLeft ? 1 : -1;
    const bendX = endX + out * 18;
    const corner = y > rule.top ? -18 : 18;
    line.firstElementChild.setAttribute(
      "d",
      `M${startX} ${y} L${bendX + out * 18} ${y} L${bendX} ${y + corner} L${bendX} ${rule.top} L${endX} ${rule.top}`,
    );
    line.lastElementChild.setAttribute("cx", startX);
    line.lastElementChild.setAttribute("cy", y);
  }

  return null;
}
