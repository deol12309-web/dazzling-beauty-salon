"use client";

import { Float, PerspectiveCamera, ContactShadows, Environment } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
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
    groupRef.current.rotation.y = rotation[1] + t * 0.18;
    groupRef.current.position.y = position[1] + Math.sin(t * 1.2 + position[0]) * 0.07;
  });

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#fbf6f0"),
        roughness: 0.12,
        metalness: 0.22,
        transmission: 0.42,
        thickness: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        sheen: 0.7,
        sheenColor: new THREE.Color("#fffaf4"),
      }),
    []
  );

  const accent = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#b76e79"),
        roughness: 0.22,
        metalness: 0.65,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
      }),
    []
  );

  const gold = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#d4af37"),
        roughness: 0.14,
        metalness: 0.88,
        clearcoat: 1.0,
        emissive: new THREE.Color("#4a3715"),
        emissiveIntensity: 0.15,
      }),
    []
  );

  const dark = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#161616"),
        roughness: 0.22,
        metalness: 0.32,
        clearcoat: 0.8,
      }),
    []
  );

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {type === "brush" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.025, 0.03, 0.9, 24]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.045, 0.45, 24]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.25, 24]} />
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
            <cylinderGeometry args={[0.16, 0.18, 0.55, 32]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.38, 32]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 0.98, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.14, 24]} />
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
            <cylinderGeometry args={[0.1, 0.1, 0.03, 32]} />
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
            <cylinderGeometry args={[0.12, 0.14, 0.45, 32]} />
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
            <cylinderGeometry args={[0.14, 0.16, 0.35, 32]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.62, 0]}>
            <cylinderGeometry args={[0.11, 0.12, 0.16, 24]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.06, 24, 24]} />
          </mesh>
        </>
      )}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[2.25rem] border border-[#e7d8c7]/80 bg-[radial-gradient(ellipse_at_top_left,_rgba(255,250,245,0.98),_rgba(247,242,236,0.96))] p-4 shadow-[0_30px_90px_-15px_rgba(17,17,17,0.12)] lg:h-[560px]">
      <Canvas shadows camera={{ position: [0, 0, 7], fov: 35 }}>
        <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={35} />
        <color attach="background" args={["#f9f3ec"]} />
        <fog attach="fog" args={["#f9f3ec", 6.5, 16]} />
        <ambientLight intensity={0.9} color="#fffaf4" />
        <spotLight position={[8, 8, 6]} angle={0.45} penumbra={0.9} intensity={3.8} color="#ffffff" castShadow />
        <pointLight position={[-6, 6, 4]} intensity={2.8} color="#f7d6dc" />
        <pointLight position={[4, -1, 5]} intensity={1.6} color="#d4af37" />
        <Environment preset="studio" />
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1.1}>
          <LuxuryObject type="mirror" position={[-1.9, 0.6, 0.4]} scale={1.05} rotation={[0.2, -0.5, 0]} />
        </Float>
        <Float speed={1.1} rotationIntensity={0.25} floatIntensity={1.0}>
          <LuxuryObject type="bottle" position={[0.8, 0.4, 0.2]} scale={0.95} rotation={[0.2, 0.4, 0]} />
        </Float>
        <Float speed={1.4} rotationIntensity={0.3} floatIntensity={1.2}>
          <LuxuryObject type="brush" position={[-0.15, 0.95, -0.3]} scale={0.9} rotation={[0.2, 0.4, 0.2]} />
        </Float>
        <Float speed={1.25} rotationIntensity={0.2} floatIntensity={0.95}>
          <LuxuryObject type="compact" position={[2.2, 0.2, 0.3]} scale={0.95} rotation={[0.1, -0.3, 0]} />
        </Float>
        <Float speed={1.3} rotationIntensity={0.3} floatIntensity={1.2}>
          <LuxuryObject type="scissors" position={[1.55, 1.1, -0.1]} scale={0.9} rotation={[0.2, 0.25, 0]} />
        </Float>
        <Float speed={1.35} rotationIntensity={0.3} floatIntensity={1.15}>
          <LuxuryObject type="palette" position={[-2.6, 0.2, -0.3]} scale={1} rotation={[0.2, 0.6, 0]} />
        </Float>
        <Float speed={1.1} rotationIntensity={0.2} floatIntensity={1.0}>
          <LuxuryObject type="candle" position={[0.2, -0.4, 0.4]} scale={0.85} rotation={[0.2, -0.3, 0]} />
        </Float>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
          <circleGeometry args={[3.4, 64]} />
          <meshStandardMaterial color="#fcf7f0" roughness={0.58} metalness={0.12} />
        </mesh>
        <ContactShadows position={[0, -1.0, 0]} scale={18} blur={2.4} opacity={0.4} far={4} />
      </Canvas>
    </div>
  );
}

