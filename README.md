# Portfolio website

My personal site. My name, Aditya, is a Sanskrit name for the sun, so the site is a 3D solar machine: I am the sun, my projects are the planets, and my skills are beads around the outer ring. The idea comes from Jantar Mantar, the stone observatory in Jaipur, where I study.

I lost the source of my first version with an old laptop, so this is a fresh rebuild made in December 2026.

## Things to try

- Scroll: one camera flies through one scene, from day to night
- Drag the machine to spin it, or click the sun to give it a push
- Move "Speed up time" and watch the motion blur
- Click a planet to go to its project, click its picture to open its code on GitHub, or point at a skill to find its bead

## Stack

- **React** for the page, with **Material UI** for the theme, type, buttons and slider
- **Three.js** for the 3D scene, through **React Three Fiber**, which lets me write the scene as components
- **Vite** to run it locally and build it

## Run it

You need Node.js 22.12 or newer.

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`. Always put that folder online, never the development server.

## Files

| Path | What it holds |
| --- | --- |
| `src/data.js` | Projects, experience, skills and links. Most edits happen here |
| `src/prerender.jsx`, `scripts/prerender.js` | Put the text into the built HTML |
| `src/theme.js` | The Material UI theme: colours and type sizes |
| `src/components/` | One file per page section |
| `src/world/World.jsx` | Puts the 3D scene together, and handles dragging |
| `src/world/Sun.jsx`, `Planets.jsx`, `Dial.jsx` | The parts of the machine |
| `src/world/Plate.jsx` | A project's screenshot, hung on the machine in a brass frame |
| `src/world/PageLink.jsx` | Moves the text with the camera, draws the line from a planet to its title, and lays the GitHub link over its picture |
| `src/world/shots.js` | One camera position per section |
| `src/world/CameraRig.jsx` | Moves the camera between them |
| `src/world/MotionBlur.jsx` | The motion blur |
| `src/world/Quality.jsx` | Lowers the detail if a device is slow |

## How it works

**Scrolling moves the camera.** `useScrollSection` turns the scroll position into a number: 0 is the hero, 1 is the first project, 1.5 is halfway to the second. The camera blends between the two nearest shots.

**Motion blur mixes each frame with the ones before it.** The faster things move, the more of the old picture is kept. When nothing moves, nothing is kept, so text and edges stay sharp.

**The text belongs to the scene.** It has no boxes around it. It turns with the camera, a line joins each title to its planet, and the machine fades into haze behind the words so they stay easy to read.

**Values that change every frame are not React state.** They live in `src/world/state.js`. Changing React state 60 times a second would make React redraw the page 60 times a second. The highlighted skill is React state, because it changes rarely and the page has to react to it.

## How it stays smooth

- The build writes the page's text into `index.html` (`scripts/prerender.js`), so it can be read before any JavaScript arrives. The 3D code loads after it.
- On phones, the machine is not drawn while text covers the whole screen, which saves battery.
- The 180 marks on the ring are drawn in one go, as an instanced mesh.
- There are no 3D models to download. Every shape is built in code, and a screenshot loads only when the camera gets near it.
- If a device can't hold about 50 frames a second, the scene draws fewer pixels.
- People who ask their device for less motion get a still scene. Devices without 3D support get the page without it.

The trade-off: 3D code is large, about 250 KB compressed, so this scores lower on Lighthouse performance than a plain page would.

## Safety

- There is no server, login, form or tracking, so the site holds no data about its visitors.
- The build adds a content security policy (`vite.config.js`): the browser runs only this site's own scripts.
- `public/_headers` adds more safety headers on hosts that read it, such as Netlify and Cloudflare Pages.
- The email address is public on purpose, so expect some spam.

## Published with GitHub Pages

The site is at https://bhardwaj321123.github.io/portfolio-website/. Every push to `main` builds and publishes it again (`.github/workflows/deploy.yml`).

This needs one setting, once: in the repository, open Settings > Pages and set Source to "GitHub Actions".
