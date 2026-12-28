import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { NeutralToneMapping, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { world, reducedMotion } from "./state.js";
import Backdrop from "./Backdrop.jsx";
import CameraRig from "./CameraRig.jsx";
import Dial from "./Dial.jsx";
import MotionBlur from "./MotionBlur.jsx";
import PageLink from "./PageLink.jsx";
import Plate from "./Plate.jsx";
import Quality from "./Quality.jsx";
import Sun from "./Sun.jsx";
import { Orbit, FinancePlanet, SchoolPlanet, WebsitePlanet } from "./Planets.jsx";

// The 3D scene. It fills the window and stays behind the page while you scroll.
export default function World({ activeSkill, onHoverSkill, onOpenProject }) {
  return (
    <Canvas
      className="world"
      dpr={Math.min(window.devicePixelRatio, 1.5)}
      camera={{ fov: 35, near: 0.1, far: 80, position: [0, 5.4, 14.5] }}
      gl={{ antialias: false, powerPreference: "high-performance", toneMapping: NeutralToneMapping }}
      aria-hidden="true"
    >
      <Backdrop />
      <Reflections />
      <directionalLight position={[6, 9, 7]} intensity={2.2} color="#fff0d8" />
      <pointLight position={[0, 0.5, 0]} intensity={9} distance={12} color="#ffb05c" />
      <Turntable>
        <Sun />
        <Orbit name="finance" radius={3.1} angle={0.5} sway={0} onOpen={onOpenProject}
          plate={<Plate image="images/finance-dashboard.webp" section={1} side={1} />}>
          <FinancePlanet />
        </Orbit>
        <Orbit name="school" radius={4.2} angle={2.7} sway={2} onOpen={onOpenProject}
          plate={<Plate image="images/school-management.webp" section={2} side={-1} />}>
          <SchoolPlanet />
        </Orbit>
        <Orbit name="website" radius={5.2} angle={4.6} sway={4} onOpen={onOpenProject}>
          <WebsitePlanet />
        </Orbit>
        <Dial activeSkill={activeSkill} onHoverSkill={onHoverSkill} />
      </Turntable>
      <CameraRig />
      <PageLink />
      <MotionBlur />
      <Quality />
    </Canvas>
  );
}

// Metal looks flat with nothing to reflect. This makes a simple studio room to
// reflect, built in code, so there is no image to download.
function Reflections() {
  const { gl, scene } = useThree();
  const [restored, setRestored] = useState(0);
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = generator.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 0.75;
    room.dispose();
    generator.dispose();

    // Phones can take the graphics memory away from a page in the background.
    // Three.js restores almost everything after that, but not this room.
    const canvas = gl.domElement;
    const restore = () => setRestored((count) => count + 1);
    canvas.addEventListener("webglcontextrestored", restore);
    return () => {
      canvas.removeEventListener("webglcontextrestored", restore);
      target.dispose();
    };
  }, [gl, scene, restored]);
  return null;
}

const TOP_SPEED = 20; // radians a second, so many quick clicks on the sun can't break the picture

// Lets people grab the machine and spin it. It keeps turning for a while after
// they let go, like a heavy wheel.
function Turntable({ children }) {
  const group = useRef();
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    let lastX = null;
    const down = (event) => { lastX = event.clientX; };
    const move = (event) => {
      if (lastX === null) return;
      if (event.buttons === 0) return up(); // the button was released outside the window
      const turn = ((event.clientX - lastX) / window.innerWidth) * 5;
      world.spin += turn;
      world.spinSpeed = world.spinSpeed * 0.6 + turn * 60 * 0.4;
      lastX = event.clientX;
    };
    const up = () => { lastX = null; };
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [canvas]);

  useFrame((_, delta) => {
    world.spinSpeed = Math.max(-TOP_SPEED, Math.min(TOP_SPEED, world.spinSpeed));
    world.spin += world.spinSpeed * delta;
    world.spinSpeed *= Math.exp(-delta * (reducedMotion ? 20 : 1.8));
    group.current.rotation.y = world.spin;
  });

  return <group ref={group}>{children}</group>;
}
