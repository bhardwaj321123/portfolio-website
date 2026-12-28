import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Color } from "three";
import { shots } from "./shots.js";
import { sky } from "./sky.js";
import { world, damp } from "./state.js";

const skies = shots.map((shot) => shot.sky.map((colour) => new Color(colour)));

// A full-screen gradient that goes from day at the top of the page to night at
// the bottom, shared with MotionBlur, which fades the
// machine into the same colours behind the text.
export default function Backdrop() {
  const uniforms = useMemo(() => ({ top: { value: sky.top }, bottom: { value: sky.bottom } }), []);
  const smoothed = useMemo(() => ({ section: 0 }), []);

  useFrame((_, delta) => {
    smoothed.section = damp(smoothed.section, world.section, 5, Math.min(delta, 0.05));
    const first = Math.min(skies.length - 1, Math.floor(smoothed.section));
    const second = Math.min(skies.length - 1, first + 1);
    const t = smoothed.section - first;
    sky.top.lerpColors(skies[first][0], skies[second][0], t);
    sky.bottom.lerpColors(skies[first][1], skies[second][1], t);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        depthTest={false}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`varying float vY; void main() { vY = uv.y; gl_Position = vec4(position.xy, 1.0, 1.0); }`}
        fragmentShader={`
          uniform vec3 top; uniform vec3 bottom; varying float vY;
          void main() { gl_FragColor = vec4(mix(bottom, top, smoothstep(0.0, 1.0, vY)), 1.0); }
        `}
      />
    </mesh>
  );
}
