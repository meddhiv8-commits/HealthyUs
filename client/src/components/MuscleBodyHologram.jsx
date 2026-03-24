import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

const MuscleBodyHologram = ({ className = "w-full h-96 lg:h-[500px]" }) => {
  const group = useRef();
  const [hovered, setHovered] = useState(false);

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        shadows
      >
        <color attach="background" args={["#000408"]} />
        <ambientLight intensity={0.3} />
        <spotLight
          position={[-5, 5, 5]}
          angle={0.3}
          penumbra={1}
          castShadow
          intensity={1.5}
        />
        <pointLight position={[5, 5, 5]} intensity={0.8} />

        {/* Hologram Glow Effect */}
        <Stars
          radius={100}
          depth={50}
          count={2000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <group ref={group} scale={1.2} position={[0, -0.5, 0]}>
          {/* Head - muscular neck */}
          <mesh position={[0, 1.8, 0]} castShadow>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshPhysicalMaterial
              color="#e0f2fe"
              metalness={0.1}
              roughness={0.2}
              emissive="#10b981"
              emissiveIntensity={0.2}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Traps & Shoulders */}
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.35, 0.5, 0.4, 16]} />
            <meshPhysicalMaterial
              color="#10b981"
              metalness={0.2}
              roughness={0.3}
              emissive="#059669"
              emissiveIntensity={hovered ? 0.4 : 0.1}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Pecs */}
          <mesh position={[0, 1.1, 0.1]} castShadow>
            <boxGeometry args={[0.6, 0.4, 0.25]} />
            <meshPhysicalMaterial
              color="#10b981"
              metalness={0.1}
              roughness={0.4}
              emissive="#059669"
              emissiveIntensity={0.15}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Abs / Core */}
          <mesh position={[0, 0.65, 0.1]} castShadow>
            <cylinderGeometry args={[0.35, 0.25, 0.5, 16]} />
            <meshPhysicalMaterial
              color="#047857"
              metalness={0.3}
              roughness={0.2}
              emissive="#065f46"
              emissiveIntensity={0.25}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Biceps */}
          <mesh
            position={[-0.45, 1.0, 0.2]}
            castShadow
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
          >
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshPhysicalMaterial
              color="#34d399"
              metalness={0.4}
              roughness={0.1}
              emissive="#10b981"
              emissiveIntensity={hovered ? 0.6 : 0.2}
              transparent
              opacity={0.85}
            />
          </mesh>
          <mesh
            position={[0.45, 1.0, 0.2]}
            castShadow
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
          >
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshPhysicalMaterial
              color="#34d399"
              metalness={0.4}
              roughness={0.1}
              emissive="#10b981"
              emissiveIntensity={hovered ? 0.6 : 0.2}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Forearms */}
          <mesh position={[-0.45, 0.6, 0.2]} castShadow>
            <cylinderGeometry args={[0.08, 0.12, 0.5, 12]} />
            <meshPhysicalMaterial
              color="#6ee7b7"
              metalness={0.2}
              roughness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>
          <mesh position={[0.45, 0.6, 0.2]} castShadow>
            <cylinderGeometry args={[0.08, 0.12, 0.5, 12]} />
            <meshPhysicalMaterial
              color="#6ee7b7"
              metalness={0.2}
              roughness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Quads */}
          <mesh position={[-0.2, 0.1, 0.15]} castShadow>
            <boxGeometry args={[0.25, 0.8, 0.25]} />
            <meshPhysicalMaterial
              color="#059669"
              metalness={0.3}
              roughness={0.25}
              emissive="#047857"
              emissiveIntensity={0.2}
              transparent
              opacity={0.85}
            />
          </mesh>
          <mesh position={[0.2, 0.1, 0.15]} castShadow>
            <boxGeometry args={[0.25, 0.8, 0.25]} />
            <meshPhysicalMaterial
              color="#059669"
              metalness={0.3}
              roughness={0.25}
              emissive="#047857"
              emissiveIntensity={0.2}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Calves */}
          <mesh position={[-0.2, -0.4, 0.15]} castShadow>
            <cylinderGeometry args={[0.12, 0.1, 0.4, 12]} />
            <meshPhysicalMaterial
              color="#047857"
              metalness={0.2}
              roughness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>
          <mesh position={[0.2, -0.4, 0.15]} castShadow>
            <cylinderGeometry args={[0.12, 0.1, 0.4, 12]} />
            <meshPhysicalMaterial
              color="#047857"
              metalness={0.2}
              roughness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Scan Lines Effect */}
          <mesh position={[0, 0, 0]}>
            <ringGeometry args={[2, 2.1, 64]} />
            <meshBasicMaterial color="#10b981" transparent opacity={0.3} />
          </mesh>
        </group>

        <OrbitControls
          enableZoom={true}
          enableRotate={true}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(Math.PI * 3) / 4}
          minDistance={2}
          maxDistance={8}
        />
      </Canvas>
    </div>
  );
};

export default MuscleBodyHologram;
