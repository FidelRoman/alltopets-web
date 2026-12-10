"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function Paw() {
  const group = useRef<Group>(null);
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const { x, y } = state.pointer;
    g.rotation.y += (x * 0.7 - g.rotation.y) * Math.min(1, dt * 3) + dt * 0.25;
    g.rotation.x += (-y * 0.4 - g.rotation.x) * Math.min(1, dt * 3);
  });
  const toes: [number, number, number, number][] = [
    [-1.25, 0.55, 0, 0.42],
    [-0.45, 1.25, 0, 0.46],
    [0.45, 1.25, 0, 0.46],
    [1.25, 0.55, 0, 0.42],
  ];
  return (
    <Float speed={2} rotationIntensity={0.35} floatIntensity={1.2}>
      <group ref={group} scale={1.05}>
        <mesh position={[0, -0.55, 0]} scale={[1.45, 1.1, 0.8]}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial color="#ff8a3d" roughness={0.35} metalness={0.05} />
        </mesh>
        {toes.map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} scale={[1, 1.2, 0.85]}>
            <sphereGeometry args={[r, 40, 40]} />
            <meshStandardMaterial color={i % 2 ? "#ffb26b" : "#ff9a52"} roughness={0.35} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Orbs() {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.15;
  });
  const orbs: [number, number, number, string][] = [
    [-2.6, 1.8, -1, "#2dd4bf"],
    [2.7, -1.4, -0.5, "#fbbf24"],
    [2.4, 2.1, -1.5, "#38bdf8"],
    [-2.5, -1.7, -0.8, "#f472b6"],
  ];
  return (
    <group ref={ref}>
      {orbs.map(([x, y, z, c], i) => (
        <Float key={i} speed={1.5 + i * 0.3} floatIntensity={2}>
          <mesh position={[x, y, z]}>
            <icosahedronGeometry args={[0.28, 1]} />
            <meshStandardMaterial color={c} roughness={0.25} flatShading />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function PawScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.6], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={25} color="#2dd4bf" />
      <Paw />
      <Orbs />
      <Sparkles count={40} scale={[7, 5, 3]} size={4} speed={0.5} color="#0d9488" opacity={0.7} />
    </Canvas>
  );
}
