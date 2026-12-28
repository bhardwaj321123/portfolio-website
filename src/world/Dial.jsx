import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, Object3D, SRGBColorSpace } from "three";
import { allSkills } from "../data.js";
import { world, damp, reducedMotion } from "./state.js";
import { brass, darkBrass, ivory, ink, stone } from "./materials.js";

const RADIUS = 6.6;
const HEIGHT = -0.55;
const TICKS = 180;

// The outer ring: marks like a measuring instrument, and one bead per skill.
export default function Dial({ activeSkill, onHoverSkill }) {
  const ring = useRef();
  useFrame((_, delta) => {
    if (!reducedMotion) ring.current.rotation.y -= delta * 0.02 * world.timeSpeed;
  });

  return (
    <group position={[0, HEIGHT, 0]}>
      <mesh material={brass} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RADIUS, 0.06, 10, 160]} />
      </mesh>
      <mesh material={darkBrass} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RADIUS - 0.55, 0.025, 8, 160]} />
      </mesh>
      <Ticks />
      <group ref={ring}>
        {allSkills.map((name, i) => (
          <Bead
            key={name}
            name={name}
            angle={(i / allSkills.length) * Math.PI * 2}
            active={activeSkill === name}
            onHover={onHoverSkill}
          />
        ))}
      </group>
      <Stand />
    </group>
  );
}

// 180 marks drawn in one go (an "instanced" mesh), which is far cheaper than 180 meshes.
function Ticks() {
  const mesh = useRef();
  useLayoutEffect(() => {
    const mark = new Object3D();
    for (let i = 0; i < TICKS; i++) {
      const angle = (i / TICKS) * Math.PI * 2;
      const long = i % 15 === 0 ? 1.7 : i % 5 === 0 ? 1.2 : 0.7;
      const radius = RADIUS - 0.08 - (0.22 * long) / 2;
      mark.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      mark.rotation.y = -angle;
      mark.scale.set(long, 1, long > 1 ? 1.5 : 1);
      mark.updateMatrix();
      mesh.current.setMatrixAt(i, mark.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={mesh} args={[null, null, TICKS]} material={brass} frustumCulled={false}>
      <boxGeometry args={[0.22, 0.02, 0.02]} />
    </instancedMesh>
  );
}

function Bead({ name, angle, active, onHover }) {
  const bead = useRef();
  const label = useRef();
  const texture = useMemo(() => makeLabel(name), [name]);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((_, delta) => {
    bead.current.scale.setScalar(damp(bead.current.scale.x, active ? 2 : 1, 10, delta));
    // Names show only when the camera is above the dial.
    const visible = Math.max(0, 1 - Math.abs(world.section - 5) * 2);
    label.current.material.opacity = visible;
    label.current.visible = visible > 0.01;
    const size = damp(label.current.scale.y, active ? 1.15 : 0.82, 10, delta);
    label.current.scale.set(size * 4, size, 1);
  });

  const x = Math.cos(angle);
  const z = Math.sin(angle);
  return (
    <group onPointerOver={() => onHover(name)} onPointerOut={() => onHover(null)}>
      <mesh ref={bead} material={active ? ivory : ink} position={[x * RADIUS, 0.12, z * RADIUS]}>
        <sphereGeometry args={[0.15, 20, 14]} />
      </mesh>
      <sprite ref={label} position={[x * (RADIUS + 1.35), 0.2, z * (RADIUS + 0.9)]} scale={[2.4, 0.6, 1]}>
        <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
      </sprite>
    </group>
  );
}

function makeLabel(text) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  // Wait for the web font, or the label would be drawn in a fallback font.
  document.fonts.load("76px Marcellus").finally(() => {
    ctx.font = "76px Marcellus, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff1dc";
    ctx.fillText(text, 256, 66);
    texture.needsUpdate = true;
  });
  return texture;
}

function Stand() {
  return (
    <group>
      <mesh material={brass} position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.14, 0.22, 0.5, 24]} />
      </mesh>
      <mesh material={darkBrass} position={[0, -1, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 2, 20]} />
      </mesh>
      {[[0.5, -1.7], [0.95, -1.95], [1.5, -2.2]].map(([radius, y]) => (
        <mesh key={y} material={stone} position={[0, y, 0]}>
          <cylinderGeometry args={[radius, radius + 0.06, 0.25, 48]} />
        </mesh>
      ))}
    </group>
  );
}
