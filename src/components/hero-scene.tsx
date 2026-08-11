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
    groupRef.current.rotation.y = rotation[1] + t * 0.2;
    groupRef.current.position.y = position[1] + Math.sin(t * 1.4 + position[0]) * 0.08;
  });

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#f8efe3"),
        roughness: 0.16,
        metalness: 0.25,
        transmission: 0.35,
        thickness: 0.8,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
        sheen: 0.6,
      }),
    []
  );

  const accent = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#b76e79"),
        roughness: 0.32,
        metalness: 0.6,
        clearcoat: 0.9,
      }),
    []
  );

  const gold = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#d4af37"),
        roughness: 0.2,
        metalness: 0.6,
        emissive: new THREE.Color("#3b2c15"),
        emissiveIntensity: 0.12,
      }),
    []
  );

  const dark = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#111111"),
        roughness: 0.26,
        metalness: 0.18,
      }),
    []
  );

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {type === "brush" && (
        <>
          <mesh castShadow receiveShadow material={dark} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.025, 0.03, 0.9, 16]} />
          </mesh>
          <mesh castShadow receiveShadow material={gold} position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.045, 0.45, 16]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.25, 12]} />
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
            <cylinderGeometry args={[0.16, 0.18, 0.55, 24]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.38, 24]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 0.98, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.14, 16]} />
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
            <cylinderGeometry args={[0.1, 0.1, 0.03, 24]} />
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
            <cylinderGeometry args={[0.12, 0.14, 0.45, 24]} />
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
            <cylinderGeometry args={[0.14, 0.16, 0.35, 24]} />
          </mesh>
          <mesh castShadow receiveShadow material={material} position={[0, 0.62, 0]}>
            <cylinderGeometry args={[0.11, 0.12, 0.16, 18]} />
          </mesh>
          <mesh castShadow receiveShadow material={accent} position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
          </mesh>
        </>
      )}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/50 bg-[radial-gradient(circle_at_top_left,_rgba(255,248,242,0.95),_rgba(250,249,246,0.96))] p-4 shadow-[0_30px_80px_rgba(17,17,17,0.16)] lg:h-[560px]">
      <Canvas shadows camera={{ position: [0, 0, 7], fov: 35 }}>
        <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={35} />
        <color attach="background" args={["#f8efe3"]} />
        <fog attach="fog" args={["#f8efe3", 6, 16]} />
        <ambientLight intensity={0.8} />
        <spotLight position={[8, 8, 6]} angle={0.4} penumbra={0.8} intensity={3.2} color="#fff8f2" castShadow />
        <pointLight position={[-6, 6, 4]} intensity={2.5} color="#f7d6dc" />
        <pointLight position={[4, 0, 5]} intensity={1.2} color="#d4af37" />
        <Environment preset="studio" />
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.3}>
          <LuxuryObject type="mirror" position={[-1.9, 0.6, 0.4]} scale={1.05} rotation={[0.2, -0.5, 0]} />
        </Float>
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1.2}>
          <LuxuryObject type="bottle" position={[0.8, 0.4, 0.2]} scale={0.95} rotation={[0.2, 0.4, 0]} />
        </Float>
        <Float speed={1.6} rotationIntensity={0.35} floatIntensity={1.4}>
          <LuxuryObject type="brush" position={[-0.15, 0.95, -0.3]} scale={0.9} rotation={[0.2, 0.4, 0.2]} />
        </Float>
        <Float speed={1.3} rotationIntensity={0.2} floatIntensity={1.1}>
          <LuxuryObject type="compact" position={[2.2, 0.2, 0.3]} scale={0.95} rotation={[0.1, -0.3, 0]} />
        </Float>
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.4}>
          <LuxuryObject type="scissors" position={[1.55, 1.1, -0.1]} scale={0.9} rotation={[0.2, 0.25, 0]} />
        </Float>
        <Float speed={1.5} rotationIntensity={0.35} floatIntensity={1.3}>
          <LuxuryObject type="palette" position={[-2.6, 0.2, -0.3]} scale={1} rotation={[0.2, 0.6, 0]} />
        </Float>
        <Float speed={1.2} rotationIntensity={0.25} floatIntensity={1.2}>
          <LuxuryObject type="candle" position={[0.2, -0.4, 0.4]} scale={0.85} rotation={[0.2, -0.3, 0]} />
        </Float>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
          <circleGeometry args={[3.2, 64]} />
          <meshStandardMaterial color="#fdf6ed" roughness={0.64} metalness={0.08} />
        </mesh>
        <ContactShadows position={[0, -1.0, 0]} scale={18} blur={2} opacity={0.35} far={4} />
      </Canvas>
    </div>
  );
}
