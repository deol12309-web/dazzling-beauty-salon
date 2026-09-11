"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

function SkinLayerMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.25;
      meshRef.current.rotation.x = Math.sin(t * 0.15) * 0.1;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.35;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Epidermis Translucent Crystal Sphere */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.6, 4]} />
        <meshPhysicalMaterial
          color="#fdfbf7"
          roughness={0.08}
          metalness={0.15}
          transmission={0.7}
          thickness={1.2}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          ior={1.4}
          sheen={0.8}
          sheenColor={new THREE.Color("#c5a059")}
        />
      </mesh>

      {/* Inner Dermis Collagen Core */}
      <mesh ref={coreRef} castShadow receiveShadow scale={0.72}>
        <dodecahedronGeometry args={[1.4, 2]} />
        <meshPhysicalMaterial
          color="#b76e79"
          roughness={0.2}
          metalness={0.4}
          clearcoat={0.9}
          emissive={new THREE.Color("#5e2a32")}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Orbiting Hydration Micro-spheres */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 2.2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.4, Math.sin(angle) * radius]}
            scale={0.12}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
              color="#c5a059"
              metalness={0.9}
              roughness={0.1}
              emissive="#4a3715"
              emissiveIntensity={0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Skin3DModel() {
  return (
    <div className="relative h-[380px] sm:h-[480px] w-full overflow-hidden rounded-[2.5rem] border border-[#e6dccf]/80 bg-gradient-to-b from-[#fdfbf7] to-[#faf8f5] p-4 shadow-[0_25px_70px_-15px_rgba(28,27,26,0.06)] backdrop-blur-2xl">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{ powerPreference: "high-performance", antialias: true }}
        camera={{ position: [0, 0, 6], fov: 40 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={40} />
        <color attach="background" args={["#faf8f5"]} />
        <ambientLight intensity={1.1} color="#fdfbf7" />
        <directionalLight position={[6, 8, 5]} intensity={2.5} color="#ffffff" castShadow />
        <pointLight position={[-5, 5, 3]} intensity={2.0} color="#b76e79" />
        <pointLight position={[4, -4, 4]} intensity={2.2} color="#c5a059" />
        <Environment preset="studio" />
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
          <SkinLayerMesh />
        </Float>
        <ContactShadows position={[0, -2.1, 0]} scale={12} blur={2.5} opacity={0.35} far={4} />
      </Canvas>

      {/* Floating 3D Label Overlay */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-[#c5a059]/40 bg-[#fdfbf7]/90 px-5 py-2 text-[0.62rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#c5a059] shadow-xs backdrop-blur-md whitespace-nowrap">
        <span>Interactive 3D Skin Layer Probe</span>
      </div>
    </div>
  );
}
