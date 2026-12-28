import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { HalfFloatType, Mesh, OrthographicCamera, PlaneGeometry, ShaderMaterial, WebGLRenderTarget } from "three";

import { sky } from "./sky.js";
import { world } from "./state.js";

// Motion blur, the way a slow camera shutter does it: each new picture is mixed
// with the ones before it. The faster things move, the more of the old picture
// is kept. When nothing moves, nothing is kept and the picture is sharp.

const vertexShader = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const mixShader = `
  uniform sampler2D now;
  uniform sampler2D before;
  uniform float keep;
  varying vec2 vUv;
  void main() { gl_FragColor = mix(texture2D(now, vUv), texture2D(before, vUv), keep); }
`;

const screenShader = `
  uniform sampler2D picture;
  uniform vec3 skyTop; uniform vec3 skyBottom;
  uniform float side; uniform float strength; uniform vec2 windows[2];
  varying vec2 vUv;
  // 1 inside a window, 0 outside, with a soft edge
  float inside(vec2 w) {
    float down = 1.0 - vUv.y;
    return smoothstep(w.x, w.x + 0.03, down) * (1.0 - smoothstep(w.y - 0.05, w.y, down));
  }
  void main() {
    // Behind the text, the machine dissolves into the sky like haze.
    // side: 1 = text on the left, -1 = on the right, 0 = outside the windows (phones)
    float across = side > 0.0 ? vUv.x : 1.0 - vUv.x;
    float haze = side == 0.0
      ? 1.0 - max(inside(windows[0]), inside(windows[1]))
      : 1.0 - smoothstep(0.41, 0.5, across);
    vec3 sky = mix(skyBottom, skyTop, smoothstep(0.0, 1.0, vUv.y));
    vec3 colour = mix(texture2D(picture, vUv).rgb, sky, haze * strength);
    gl_FragColor = vec4(colour, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function makePasses() {
  const options = { type: HalfFloatType, depthBuffer: false };
  return {
    sharp: new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }),
    mixed: new WebGLRenderTarget(1, 1, options),
    previous: new WebGLRenderTarget(1, 1, options),
    camera: new OrthographicCamera(-1, 1, 1, -1, 0, 1),
    screen: new Mesh(new PlaneGeometry(2, 2)),
    mixMaterial: new ShaderMaterial({
      vertexShader,
      fragmentShader: mixShader,
      uniforms: { now: { value: null }, before: { value: null }, keep: { value: 0 } },
      depthTest: false,
      toneMapped: false,
    }),
    screenMaterial: new ShaderMaterial({
      vertexShader,
      fragmentShader: screenShader,
      uniforms: {
        picture: { value: null },
        skyTop: { value: sky.top },
        skyBottom: { value: sky.bottom },
        side: { value: 1 },
        strength: { value: 0 },
        windows: { value: world.windows },
      },
      depthTest: false,
    }),
  };
}

// On phones, long text can fill the screen and hide the machine completely.
function machineIsHidden() {
  const [topA, bottomA, topB, bottomB] = world.windows;
  return world.veil.side === 0 && (bottomA < 0 || topA > 1) && (bottomB < 0 || topB > 1);
}

export default function MotionBlur() {
  const wasHidden = useRef(false);
  const passes = useMemo(makePasses, []);
  const size = useThree((state) => state.size);
  const dpr = useThree((state) => state.viewport.dpr);

  useEffect(() => {
    const width = Math.max(1, Math.floor(size.width * dpr));
    const height = Math.max(1, Math.floor(size.height * dpr));
    for (const name of ["sharp", "mixed", "previous"]) passes[name].setSize(width, height);
  }, [passes, size, dpr]);

  useEffect(
    () => () => {
      for (const part of Object.values(passes)) part.dispose?.();
      passes.screen.geometry.dispose();
    },
    [passes],
  );

  // Priority 1 tells react-three-fiber that this component does the rendering.
  useFrame(({ gl, scene, camera }, delta) => {
    const { sharp, screen, mixMaterial, screenMaterial } = passes;

    screen.material = screenMaterial;
    screenMaterial.uniforms.side.value = world.veil.side;
    screenMaterial.uniforms.strength.value = world.veil.strength;
    if (machineIsHidden()) {
      // Only the sky shows, so don't draw the machine. This saves battery while reading.
      gl.setRenderTarget(null);
      gl.render(screen, passes.camera);
      wasHidden.current = true;
      return;
    }

    gl.setRenderTarget(sharp);
    gl.render(scene, camera);

    // The power makes the trail equally long at 60 and 120 frames a second.
    // After a pause the old picture is out of date, so none of it is kept.
    const keep = world.motion < 0.02 || wasHidden.current ? 0 : Math.min(0.86, 0.25 + world.motion * 0.75);
    mixMaterial.uniforms.keep.value = keep ** (Math.min(delta, 0.05) * 60);
    wasHidden.current = false;
    mixMaterial.uniforms.now.value = sharp.texture;
    mixMaterial.uniforms.before.value = passes.previous.texture;
    screen.material = mixMaterial;
    gl.setRenderTarget(passes.mixed);
    gl.render(screen, passes.camera);

    screenMaterial.uniforms.picture.value = passes.mixed.texture;
    screen.material = screenMaterial;
    gl.setRenderTarget(null);
    gl.render(screen, passes.camera);

    // The picture just made becomes the "before" of the next frame.
    [passes.mixed, passes.previous] = [passes.previous, passes.mixed];
  }, 1);

  return null;
}
