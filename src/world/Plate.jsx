import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { SRGBColorSpace, TextureLoader } from "three";
import { world, damp, reducedMotion } from "./state.js";
import { brass, darkBrass } from "./materials.js";

const WIDTH = 2.5;
const HEIGHT = WIDTH * (750 / 1200);

// A project's screenshot, hung on the machine behind its planet in a brass
// frame. It unfolds when the camera arrives, and folds away when it leaves.
export default function Plate({ image, section, side }) {
  const plate = useRef();
  const [texture, setTexture] = useState(null);
  const asked = useRef(false);
  const gl = useThree((state) => state.gl);
  const loader = useMemo(() => new TextureLoader(), []);

  useFrame((_, delta) => {
    const distance = Math.abs(world.section - section);

    // Fetch the picture only when the visitor is getting close to it.
    if (distance < 1 && !asked.current) {
      asked.current = true;
      loader.load(image, (loaded) => {
        loaded.colorSpace = SRGBColorSpace;
        loaded.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
        setTexture(loaded);
      });
    }

    const open = texture && distance < 0.45 ? 1 : 0;
    const now = reducedMotion ? open : damp(plate.current.scale.y, open, 5, delta);
    plate.current.scale.set(0.6 + now * 0.4, Math.max(0.001, now), 1);
    plate.current.visible = now > 0.01;
    plate.current.rotation.y = Math.PI / 2 + side * 0.16 + (reducedMotion ? 0 : world.pointer.x * 0.12);
  });

  const bars = [
    [0, HEIGHT / 2, WIDTH + 0.12, 0.06],
    [0, -HEIGHT / 2, WIDTH + 0.12, 0.06],
    [WIDTH / 2, 0, 0.06, HEIGHT],
    [-WIDTH / 2, 0, 0.06, HEIGHT],
  ];

  return (
    <group ref={plate} position={[-0.75, 1.12, 0]} visible={false}>
      <mesh>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshBasicMaterial key={texture ? "picture" : "empty"} map={texture} color={texture ? "#f4ece4" : "#2a1a2e"} />
      </mesh>
      {bars.map(([x, y, width, height]) => (
        <mesh key={`${x},${y}`} material={brass} position={[x, y, 0]}>
          <boxGeometry args={[width, height, 0.08]} />
        </mesh>
      ))}
      {/* the rod that carries it */}
      <mesh material={darkBrass} position={[0, -HEIGHT / 2 - 0.45, -0.04]}>
        <cylinderGeometry args={[0.03, 0.03, 0.9, 10]} />
      </mesh>
    </group>
  );
}
