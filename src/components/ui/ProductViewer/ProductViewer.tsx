import { Suspense } from "react";

import { Canvas } from "@react-three/fiber";
import { useGLTF, Center, OrbitControls } from "@react-three/drei";

const PcCase = () => {
  const { scene } = useGLTF("/models/free_gaming_pc.glb");

  return (
    <Center>
      <primitive object={scene} scale={2.5} />
    </Center>
  );
};

const PcCaseViewer = () => {
  return (
    <main className="w-full h-125">
      <Canvas
        camera={{
          position: [4, 2, 5],
          fov: 45,
        }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight
          position={[-5, 3, -5]}
          intensity={2}
          color="#f1f1f1"
        />

        <Suspense fallback={null}>
          <PcCase />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={true}
          enableRotate={true}
          enableDamping={true}
          dampingFactor={0.08}
          minDistance={3}
          maxDistance={8}
        />
      </Canvas>
    </main>
  );
};

export default PcCaseViewer;
