import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { world, damp, reducedMotion } from "./state.js";
import { brass, darkBrass, coral, teal, ivory, ink } from "./materials.js";

const RING_HEIGHT = -0.55; // the arms and rings run below the planets

// One arm of the machine: a rail around the sun, a rod along it, and a planet on a pin.
export function Orbit({ name, radius, angle, sway, onOpen, plate, children }) {
  const arm = useRef();
  const planet = useRef();
  const travelled = useRef(0);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    planet.current.scale.setScalar(damp(planet.current.scale.x, hovered ? 1.18 : 1, 9, delta));
    if (reducedMotion) return;
    // Slow down while the camera is visiting a project, so it is easy to look at.
    const visiting = world.section > 0.5 && world.section < 3.5 ? 0.25 : 1;
    travelled.current += delta * 0.11 * world.timeSpeed * visiting;
    arm.current.rotation.y = angle + travelled.current + Math.sin(clock.elapsedTime * 0.3 + sway) * 0.08;
  });

  return (
    <group>
      <mesh material={brass} position={[0, RING_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.03, 8, 128]} />
      </mesh>
      <group ref={arm} rotation={[0, angle, 0]}>
        <mesh material={darkBrass} position={[radius / 2, RING_HEIGHT, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.035, 0.05, radius, 10]} />
        </mesh>
        <mesh material={brass} position={[radius, RING_HEIGHT / 2 - 0.1, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.6, 10]} />
        </mesh>
        <group
          ref={(group) => {
            planet.current = group;
            world.planets[name] = group;
          }}
          position={[radius, 0.25, 0]}
          onClick={(event) => {
            event.stopPropagation();
            if (event.delta < 6) onOpen(name); // a drag is not a click
          }}
          onPointerOver={() => {
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "";
          }}
        >
          {children}
        </group>
        <group position={[radius, 0.25, 0]}>{plate}</group>
      </group>
    </group>
  );
}

// Finance Dashboard: a bar chart wrapped around a planet.
export function FinancePlanet() {
  const bars = useRef();
  const count = 28;

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    bars.current.rotation.y += delta * 0.25;
    bars.current.children.forEach((bar, i) => {
      const wave = Math.sin(clock.elapsedTime * 1.1 + i * 0.9) + Math.sin(i * 2.3);
      bar.scale.y = 0.75 + wave * 0.28;
    });
  });

  return (
    <group rotation={[0.25, 0, 0.2]}>
      <mesh material={coral}>
        <sphereGeometry args={[0.46, 40, 28]} />
      </mesh>
      <mesh material={brass} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.66, 0.018, 8, 64]} />
      </mesh>
      <group ref={bars}>
        {Array.from({ length: count }, (_, i) => {
          const turn = (i / count) * Math.PI * 2;
          return (
            <group key={i} position={[Math.cos(turn) * 0.66, 0, Math.sin(turn) * 0.66]} rotation={[0, -turn, 0]} scale={[1, 0.6 + ((i * 7) % 5) * 0.12, 1]}>
              <mesh material={i % 4 === 0 ? brass : ivory} position={[0, 0.17, 0]}>
                <boxGeometry args={[0.05, 0.34, 0.08]} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

// School app: one planet with four moons, one for each role.
export function SchoolPlanet() {
  const moons = useRef([]);
  const materials = [brass, ivory, coral, ink];

  useFrame((_, delta) => {
    if (reducedMotion) return;
    moons.current.forEach((moon, i) => {
      moon.rotation.y += delta * (0.75 - i * 0.12);
    });
  });

  return (
    <group>
      <mesh material={teal}>
        <sphereGeometry args={[0.46, 40, 28]} />
      </mesh>
      <mesh material={brass} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.468, 0.022, 8, 64]} />
      </mesh>
      {materials.map((material, i) => (
        <group key={i} rotation={[0.25 + i * 0.22, 0, i % 2 ? 0.35 : -0.35]}>
          <mesh material={brass} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.66 + i * 0.09, 0.006, 6, 72]} />
          </mesh>
          <group ref={(group) => { moons.current[i] = group; }} rotation={[0, i * 1.7, 0]}>
            <mesh material={material} position={[0.66 + i * 0.09, 0, 0]}>
              <sphereGeometry args={[0.085, 20, 14]} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

// This website: a small working copy of the machine itself.
export function WebsitePlanet() {
  const rings = useRef([]);
  const glowing = useMemo(() => ({ color: "#ffb53d", emissive: "#ff8a1f", emissiveIntensity: 0.7, roughness: 0.4 }), []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    rings.current.forEach((ring, i) => {
      ring.rotation.x += delta * (0.5 - i * 0.13);
      ring.rotation.y += delta * (0.2 + i * 0.17);
    });
  });

  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.26, 1]} />
        <meshStandardMaterial {...glowing} flatShading />
      </mesh>
      {[0.42, 0.54, 0.66].map((radius, i) => (
        <group key={radius} ref={(group) => { rings.current[i] = group; }} rotation={[i, i * 0.7, 0]}>
          <mesh material={i === 1 ? ink : brass}>
            <torusGeometry args={[radius, 0.035, 10, 72]} />
          </mesh>
          <mesh material={ivory} position={[radius, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
