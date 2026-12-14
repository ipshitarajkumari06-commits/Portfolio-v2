"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Text3D } from "@react-three/drei";
import * as THREE from "three";

// A 3D spiral of light with extruded type. The spiral and the lettering turn slowly and lean toward
// the pointer. Motion stops for visitors who prefer reduced motion.
function Scene({ speed }: { speed: number }) {
  const group = useRef<THREE.Group>(null);

  const spiral = useMemo(() => {
    const points = Array.from({ length: 240 }, (_, i) => {
      const t = i / 239;
      const angle = t * Math.PI * 9;
      const radius = 0.5 + t * 3.0;
      return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, -t * 1.6);
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 600, 0.035, 8, false);
  }, []);

  const text = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    if (group.current) {
      group.current.rotation.z += dt * speed;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.12, 0.05);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.16, 0.05);
    }
    if (text.current) {
      text.current.rotation.x = THREE.MathUtils.lerp(text.current.rotation.x, state.pointer.y * 0.06, 0.05);
      text.current.rotation.y = THREE.MathUtils.lerp(text.current.rotation.y, state.pointer.x * 0.08, 0.05);
    }
  });

  return (
    <>
      <group ref={group}>
        <mesh geometry={spiral}>
          <meshBasicMaterial color="#F3EDE0" transparent opacity={0.8} />
        </mesh>
      </group>

      <group ref={text}>
      <Center position={[0, 0.7, 1]}>
        <Text3D
          font="/blue-pill/helvetiker_bold.typeface.json"
          size={0.62}
          height={0.16}
          bevelEnabled
          bevelThickness={0.05}
          bevelSize={0.03}
          bevelSegments={6}
          curveSegments={10}
        >
          BEYOND
          <meshStandardMaterial color="#E7EEF8" metalness={1} roughness={0.12} />
        </Text3D>
      </Center>

      <Center position={[0, -0.42, 1]}>
        <Text3D
          font="/blue-pill/helvetiker_bold.typeface.json"
          size={0.36}
          height={0.12}
          bevelEnabled
          bevelThickness={0.04}
          bevelSize={0.02}
          bevelSegments={5}
          curveSegments={8}
        >
          EXPERIENTIAL
          <meshStandardMaterial color="#FFB547" metalness={0.9} roughness={0.2} />
        </Text3D>
      </Center>
      </group>
    </>
  );
}

export default function Spiral3D() {
  const [speed, setSpeed] = useState(0.12);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setSpeed(query.matches ? 0 : 0.12);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Canvas camera={{ position: [0, 0, 9], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <pointLight position={[-3, -2, 3]} intensity={1.2} color="#FF8FB8" />
        <Scene speed={speed} />
      </Canvas>
    </div>
  );
}
