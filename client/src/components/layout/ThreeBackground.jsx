import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const ParticlesComponent = () => {
  const points = useRef();

  const particleCount = 2000;

  const [positions, maxDist] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    let max = 0;
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      const dist = Math.sqrt(x * x + y * y + z * z);
      if (dist > max) max = dist;
    }
    return [pos, max];
  }, [particleCount]);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    if (points.current) {
      points.current.rotation.y = elapsed * 0.05;
      points.current.rotation.x = elapsed * 0.02;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#4ade80"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-darkSpace">
      <Canvas
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
        }}
        camera={{ position: [0, 0, 15] }}
      >
        <ambientLight intensity={0.5} />
        <ParticlesComponent />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
