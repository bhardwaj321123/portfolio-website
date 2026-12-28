// Writes the page's text into dist/index.html, so visitors can read it before any
// JavaScript has arrived. Search engines and link previews can read it too.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { html } from "../dist-prerender/prerender.js";

const file = "dist/index.html";
const empty = '<div id="root"></div>';
const page = readFileSync(file, "utf8");
if (!page.includes(empty)) throw new Error(`${file} has no empty root to fill`);

writeFileSync(file, page.replace(empty, () => `<div id="root">${html}</div>`));
rmSync("dist-prerender", { recursive: true });
