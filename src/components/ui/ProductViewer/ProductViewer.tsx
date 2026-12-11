import { Suspense } from "react";

import { Canvas } from "@react-three/fiber";
import { useGLTF, Center, OrbitControls } from "@react-three/drei";

import { RiRam2Line } from "react-icons/ri";
import { BsGpuCard } from "react-icons/bs";

const PcCase = () => {
  const { scene } = useGLTF("/models/free_gaming_pc.glb");

  return (
    <Center>
      <primitive object={scene} scale={2.6} />
    </Center>
  );
};

const PcCaseViewer = () => {
  return (
    <main className="flex items-center justify-between h-screen px-10 pt-10">
      <section className="h-full pt-15">
        <header className="flex flex-col gap-4">
          <h1 className="font-bold text-4xl">سیستمت رو <br /> خودت بچین</h1>
          <p className="mt-4">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </p>
        </header>

        <article className="mt-8 flex flex-col h-50 justify-between">
          <div className="flex justify-between items-center gap-5">
            <div className="flex flex-col gap-y-2">
              <RiRam2Line size={32} color="#595ee0" title="RAM"/>
              <h5 className="font-semibold tracking-wide">KLEVV Cras V RGB 64GB (2x32) DDR5 6000MHz</h5>
            </div>
            <div className="flex flex-col gap-y-2">
              <BsGpuCard size={32} color="#595ee0" title="GPU" />
              <h5 className="font-semibold tracking-wide">Sapphire PULSE AMD Radeon RX 9070 XT GAMING 16GB GDDR6</h5>
            </div>
          </div>

          <div className="flex justify-start gap-4">
            <button className="flex items-center justify-center bg-accent-color text-white px-4 py-1.5 w-30 rounded transition-colors hover:bg-accent-color/90">انتخاب کیس</button>
            <button className="flex items-center justify-center bg-accent-color text-white px-4 py-1.5 w-30 rounded transition-colors hover:bg-accent-color/90">خرید آیتم</button>
          </div>
        </article>
      </section>

      <Canvas
        camera={{
          position: [4, 2, 5],
          fov: 45,
        }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={2} />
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
