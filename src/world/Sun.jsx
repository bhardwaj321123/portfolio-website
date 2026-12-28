import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, CanvasTexture } from "three";
import { world, damp, reducedMotion } from "./state.js";
import { brass } from "./materials.js";

const RAYS = 24;

// The surface: slow, drifting bands of light, brighter towards the edge.
const sunVertex = `
  varying vec3 vPoint; varying vec3 vNormal2; varying vec3 vToCamera;
  void main() {
    vPoint = position;
    vec4 place = modelViewMatrix * vec4(position, 1.0);
    vNormal2 = normalize(normalMatrix * normal);
    vToCamera = normalize(-place.xyz);
    gl_Position = projectionMatrix * place;
  }
`;
const sunFragment = `
  uniform float time; uniform float heat;
  varying vec3 vPoint; varying vec3 vNormal2; varying vec3 vToCamera;
  void main() {
    vec3 p = vPoint * 3.2;
    // Bending the point with sine waves a few times gives a flowing, liquid look
    for (int i = 0; i < 3; i++) {
      p += 0.55 * sin(p.yzx * 1.7 + time * 0.35 + float(i));
    }
    float flow = 0.5 + 0.5 * sin(p.x + p.y * 1.3 + p.z);
    float edge = pow(1.0 - max(dot(vNormal2, vToCamera), 0.0), 2.0);
    vec3 colour = mix(vec3(1.0, 0.42, 0.06), vec3(1.0, 0.80, 0.30), flow);
    colour += edge * vec3(0.5, 0.36, 0.14);
    gl_FragColor = vec4(colour * heat, 1.0);
  }
`;

function makeHalo() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const light = ctx.createRadialGradient(128, 128, 20, 128, 128, 128);
  light.addColorStop(0, "rgba(255, 190, 90, 0.75)");
  light.addColorStop(0.4, "rgba(255, 150, 60, 0.28)");
  light.addColorStop(1, "rgba(255, 130, 50, 0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

// "Aditya" is a Sanskrit name for the sun, so this is him: a glowing core with
// brass rays that breathe, and stretch when the pointer comes near the middle.
export default function Sun() {
  const rays = useRef();
  const core = useRef();
  const hoops = useRef([]);
  const reach = useRef(1);
  const uniforms = useMemo(() => ({ time: { value: 0 }, heat: { value: 1 } }), []);
  const halo = useMemo(makeHalo, []);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const time = clock.elapsedTime;
    const near = Math.max(0, 1 - Math.hypot(world.pointer.x - 0.35, world.pointer.y) * 1.3);
    reach.current = damp(reach.current, 1 + near * 0.28, 6, delta);

    rays.current.rotation.z += delta * 0.12 * world.timeSpeed;
    rays.current.children.forEach((ray, i) => {
      const breath = Math.sin(time * 1.6 + i * 1.3) * 0.07;
      ray.scale.y = reach.current * (i % 2 ? 0.72 : 1) + breath;
    });
    core.current.scale.setScalar(1 + Math.sin(time * 1.6) * 0.018);
    uniforms.time.value += delta * Math.min(4, world.timeSpeed);
    uniforms.heat.value = 1.02 + Math.sin(time * 1.6) * 0.04 + near * 0.14;

    hoops.current[0].rotation.x += delta * 0.32 * world.timeSpeed;
    hoops.current[1].rotation.y += delta * 0.24 * world.timeSpeed;
  });

  return (
    <group position={[0, 0.5, 0]}>
      <mesh
        ref={core}
        // A small surprise: click the sun and it gives the whole machine a push
        onClick={(event) => {
          event.stopPropagation();
          if (event.delta < 6 && !reducedMotion) world.spinSpeed += 7;
        }}
      >
        <sphereGeometry args={[0.95, 48, 32]} />
        <shaderMaterial uniforms={uniforms} vertexShader={sunVertex} fragmentShader={sunFragment} />
      </mesh>
      <sprite scale={6.4}>
        <spriteMaterial map={halo} blending={AdditiveBlending} depthWrite={false} transparent />
      </sprite>

      <group ref={rays}>
        {Array.from({ length: RAYS }, (_, i) => (
          <group key={i} rotation={[0, 0, (i / RAYS) * Math.PI * 2]}>
            {/* The group's origin is the sun's centre, so stretching it moves the tip outwards */}
            <mesh material={brass} position={[0, 1.36, 0]} scale={[1, 1, 0.45]}>
              <coneGeometry args={[0.1, 0.78, 4]} />
            </mesh>
          </group>
        ))}
      </group>

      <mesh ref={(mesh) => { hoops.current[0] = mesh; }} material={brass} rotation={[0.9, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.035, 10, 96]} />
      </mesh>
      <mesh ref={(mesh) => { hoops.current[1] = mesh; }} material={brass} rotation={[0.3, 0.8, 0]}>
        <torusGeometry args={[2.12, 0.035, 10, 96]} />
      </mesh>
    </group>
  );
}
