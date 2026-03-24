import React, { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const BodyHologram = ({ className = "w-full h-72 lg:h-96" }) => {
  const group = useRef();

  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 5] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} />

        {/* Simple Body */}
        <group ref={group} rotation={[0, 0, 0]}>
          {/* Head */}
          <mesh position={[0, 1.6, 0]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshBasicMaterial
              color="lightblue"
              wireframe
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Torso */}
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.25, 0.3, 0.6, 16]} />
            <meshBasicMaterial
              color="#10b981"
              wireframe
              transparent
              opacity={0.7}
            />
          </mesh>

          {/* Arms */}
          <mesh position={[-0.4, 0.8, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 0.8, 8]} />
            <meshBasicMaterial
              color="#34d399"
              wireframe
              transparent
              opacity={0.6}
            />
          </mesh>
          <mesh position={[0.4, 0.8, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 0.8, 8]} />
            <meshBasicMaterial
              color="#34d399"
              wireframe
              transparent
              opacity={0.6}
            />
          </mesh>

          {/* Legs */}
          <mesh position={[-0.15, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 1, 8]} />
            <meshBasicMaterial
              color="#059669"
              wireframe
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh position={[0.15, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 1, 8]} />
            <meshBasicMaterial
              color="#059669"
              wireframe
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>

        <OrbitControls
          enableZoom={true}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default BodyHologram;
