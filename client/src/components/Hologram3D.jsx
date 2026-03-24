import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

const HologramGeometry = () => {
  const group = useRef();

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += 0.005;
      group.current.rotation.x = Math.sin(elapsed) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Torso */}
      <mesh position={[0, 0, 0]}>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshBasicMaterial
          color="#10b981"
          wireframe
          transparent
          opacity={0.7}
          emissive="#059669"
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Shoulders/Arms */}
      <mesh position={[0, 1, 0]}>
        <torusGeometry args={[0.4, 0.1, 16, 100]} />
        <meshBasicMaterial
          color="#34d399"
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Legs */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.3, 0.5, 1.5, 32]} />
        <meshBasicMaterial
          color="#059669"
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>
      {/* Pulsing nodes - simplified static */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 4) * 1.2,
            Math.sin((i * Math.PI) / 4) * 0.5 - 0.5,
            0,
          ]}
        >
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial
            color="#10b981"
            emissive="#34d399"
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
};

const HologramParticles = () => {
  const points = useRef();
  const particleCount = 500;

  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    if (points.current) {
      points.current.rotation.y = elapsed * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          itemSize={3}
          count={particleCount}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#10b981"
        size={0.03}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

const Hologram3D = ({ className = "w-full h-72 lg:h-96" }) => {
  return (
    <div className={`hologram-container ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5] }}
        gl={{ alpha: true, antialias: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <HologramGeometry />
        <HologramParticles />
        <Stars
          radius={100}
          depth={50}
          count={1000}
          factor={7}
          saturation={0}
          fade
          speed={1}
        />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={1}
          zoomSpeed={0.8}
          minDistance={2}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
};

export default Hologram3D;
