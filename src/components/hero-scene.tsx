"use client";

import { Float, PerspectiveCamera, ContactShadows, Environment } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";

type LuxuryObjectProps = {
  type: "brush" | "mirror" | "bottle" | "compact" | "scissors" | "dryer" | "palette" | "candle";
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
};

function LuxuryObject({ type, position, rotation = [0, 0, 0], scale = 1 }: LuxuryObjectProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = rotation[1] + t * 0.15;
    groupRef.current.position.y = position[1] + Math.sin(t * 1.1 + position[0]) * 0.06;
  });

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#1a1410"),
        roughness: 0.08,
        metalness: 0.30,
        transmission: 0.35,
        thickness: 1.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        sheen: 0.9,
        sheenColor: new THREE.Color("#dfba73"),
      }),
    []
  );

  const accent = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#b76e79"),
        roughness: 0.18,
        metalness: 0.72,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        emissive: new THREE.Color("#3a1a20"),
        emissiveIntensity: 0.18,
      }),
    []
  );

  const gold = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#c5a059"),
        roughness: 0.10,
        metalness: 0.95,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        emissive: new THREE.Color("#5a3d12"),
        emissiveIntensity: 0.22,
        reflectivity: 1.0,
      }),
    []
  );

  const dark = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#0d0b09"),
        roughness: 0.18,
        metalness: 0.45,
        clearcoat: 0.9,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {type === "brush" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.025, 0.03, 0.9, 28]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.045, 0.45, 28]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.25, 28]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.7, 0.02]} scale={[1.1, 0.95, 0.9]}>
            <boxGeometry args={[0.14, 0.1, 0.1]} />
          </mesh>
        </>
      )}
      {type === "mirror" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.06, 0]}>
            <boxGeometry args={[1.2, 0.08, 0.8]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.22, 0]}>
            <boxGeometry args={[1, 0.72, 0.04]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0, -0.35, 0]}>
            <boxGeometry args={[1.1, 0.1, 0.35]} />
          </mesh>
        </>
      )}
      {type === "bottle" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.55, 36]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.38, 36]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 0.98, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.14, 28]} />
          </mesh>
        </>
      )}
      {type === "compact" && (
        <>
          <mesh castShadow receiveShadow material={accent} position={[0, 0, 0]}>
            <boxGeometry args={[0.6, 0.45, 0.1]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.02, 0.08]}>
            <boxGeometry args={[0.54, 0.38, 0.02]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0, 0.02, 0.1]}>
            <cylinderGeometry args={[0.1, 0.1, 0.03, 36]} />
          </mesh>
        </>
      )}
      {type === "scissors" && (
        <>
          <mesh castShadow receiveShadow material={gold} position={[-0.22, 0.18, 0]} rotation={[0, 0, -0.4]}>
            <boxGeometry args={[0.45, 0.06, 0.04]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0.22, 0.18, 0]} rotation={[0, 0, 0.4]}>
            <boxGeometry args={[0.45, 0.06, 0.04]} />
          </mesh>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.01, 0]}>
            <boxGeometry args={[0.2, 0.08, 0.04]} />
          </mesh>
        </>
      )}
      {type === "dryer" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.25, 0]}>
            <boxGeometry args={[0.4, 0.45, 0.24]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0.06, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.14, 0.45, 36]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0.25, 0.22, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
          </mesh>
        </>
      )}
      {type === "palette" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.05, 0]}>
            <boxGeometry args={[0.7, 0.5, 0.06]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[-0.2, 0.06, 0.06]}>
            <boxGeometry args={[0.12, 0.14, 0.02]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0, 0.06, 0.06]}>
            <boxGeometry args={[0.12, 0.14, 0.02]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0.2, 0.06, 0.06]}>
            <boxGeometry args={[0.12, 0.14, 0.02]} />
          </mesh>
        </>
      )}
      {type === "candle" && (
        <>
          <mesh castShadow receiveShadow material={gold} position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.14, 0.16, 0.35, 36]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.62, 0]}>
            <cylinderGeometry args={[0.11, 0.12, 0.16, 28]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.07, 28, 28]} />
          </mesh>
        </>
      )}
    </group>
  );
}

// Atmospheric dust mote particles
function DustMotes() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 60;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 8,
      y: (Math.random() - 0.5) * 4,
      z: (Math.random() - 0.5) * 4,
      speed: 0.2 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      radius: 0.012 + Math.random() * 0.018,
    }));
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    particles.forEach((p, i) => {
      dummy.position.set(
        p.x + Math.sin(t * p.speed * 0.5 + p.phase) * 0.3,
        p.y + Math.sin(t * p.speed + p.phase * 2) * 0.25,
        p.z + Math.cos(t * p.speed * 0.4 + p.phase) * 0.2
      );
      dummy.scale.setScalar(p.radius * (0.8 + Math.sin(t * p.speed * 2 + p.phase) * 0.2));
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#c5a059"),
        transparent: true,
        opacity: 0.45,
      }),
    []
  );

  return (
    <instancedMesh ref={meshRef} args={[undefined, material, count]}>
      <sphereGeometry args={[1, 6, 6]} />
    </instancedMesh>
  );
}

// Mouse-parallax camera controller
function CameraController() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    // Smooth lerp toward mouse
    target.current.x += (mouse.current.x - target.current.x) * 0.03;
    target.current.y += (mouse.current.y - target.current.y) * 0.03;
    camera.position.x = target.current.x * 0.6;
    camera.position.y = 0.3 + target.current.y * 0.4;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[2.5rem] border border-[#c5a059]/22 bg-[radial-gradient(ellipse_at_top_right,_rgba(20,15,10,0.98),_rgba(10,8,6,0.99))] p-4 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8),_0_0_0_1px_rgba(197,160,89,0.10)_inset] lg:h-[560px]">
      {/* Gold ambient corner glows */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(197,160,89,0.10) 0%, transparent 70%)", filter: "blur(30px)" }} />
      <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(183,110,121,0.08) 0%, transparent 70%)", filter: "blur(24px)" }} />

      <Canvas
        shadows
        dpr={[1, 1.8]}
        gl={{ powerPreference: "high-performance", antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        camera={{ position: [0, 0.3, 7], fov: 34 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.3, 7]} fov={34} />
        <CameraController />
        <color attach="background" args={["#0a0806"]} />
        <fog attach="fog" args={["#0a0806", 7, 18]} />

        {/* Rich multi-point lighting */}
        <ambientLight intensity={0.5} color="#ffe8cc" />
        {/* Key light — warm gold */}
        <spotLight position={[7, 9, 5]} angle={0.40} penumbra={0.85} intensity={5.5} color="#ffe4a0" castShadow />
        {/* Fill light — cool rose */}
        <pointLight position={[-6, 5, 4]} intensity={3.2} color="#f7a8b4" />
        {/* Gold accent light from below */}
        <pointLight position={[2, -2, 5]} intensity={2.2} color="#d4af37" />
        {/* Rim light — icy blue for depth */}
        <pointLight position={[-4, 8, -3]} intensity={1.8} color="#a0c8ff" />
        {/* Deep warm fill */}
        <pointLight position={[5, -3, -2]} intensity={1.2} color="#ff9060" />

        <Environment preset="city" />

        <DustMotes />

        <Float speed={1.2} rotationIntensity={0.28} floatIntensity={1.05}>
          <LuxuryObject type="mirror" position={[-1.9, 0.6, 0.4]} scale={1.05} rotation={[0.2, -0.5, 0]} />
        </Float>
        <Float speed={1.1} rotationIntensity={0.22} floatIntensity={0.95}>
          <LuxuryObject type="bottle" position={[0.8, 0.4, 0.2]} scale={0.95} rotation={[0.2, 0.4, 0]} />
        </Float>
        <Float speed={1.4} rotationIntensity={0.28} floatIntensity={1.15}>
          <LuxuryObject type="brush" position={[-0.15, 0.95, -0.3]} scale={0.9} rotation={[0.2, 0.4, 0.2]} />
        </Float>
        <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.90}>
          <LuxuryObject type="compact" position={[2.2, 0.2, 0.3]} scale={0.95} rotation={[0.1, -0.3, 0]} />
        </Float>
        <Float speed={1.3} rotationIntensity={0.28} floatIntensity={1.15}>
          <LuxuryObject type="scissors" position={[1.55, 1.1, -0.1]} scale={0.9} rotation={[0.2, 0.25, 0]} />
        </Float>
        <Float speed={1.35} rotationIntensity={0.28} floatIntensity={1.1}>
          <LuxuryObject type="palette" position={[-2.6, 0.2, -0.3]} scale={1} rotation={[0.2, 0.6, 0]} />
        </Float>
        <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.95}>
          <LuxuryObject type="candle" position={[0.2, -0.4, 0.4]} scale={0.85} rotation={[0.2, -0.3, 0]} />
        </Float>

        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
          <circleGeometry args={[4.5, 72]} />
          <meshStandardMaterial color="#0d0b09" roughness={0.3} metalness={0.4} />
        </mesh>

        <ContactShadows
          position={[0, -1.05, 0]}
          scale={20}
          blur={3.5}
          opacity={0.65}
          far={5}
          color="#000000"
        />
      </Canvas>
    </div>
  );
}
