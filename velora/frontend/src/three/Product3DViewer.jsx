import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, useTexture, RoundedBox, ContactShadows, Float } from "@react-three/drei";

function ProductMesh({ image }) {
  const texture = useTexture(image);
  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.6}>
      <group rotation={[0, 0.4, 0]}>
        <RoundedBox args={[2.4, 2.4, 0.18]} radius={0.12} smoothness={4}>
          <meshStandardMaterial map={texture} roughness={0.25} metalness={0.15} />
        </RoundedBox>
        {/* edge ring accent */}
        <mesh position={[0, 0, -0.12]}>
          <torusGeometry args={[1.55, 0.015, 16, 100]} />
          <meshStandardMaterial color="#FF5470" emissive="#FF5470" emissiveIntensity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function Fallback() {
  return (
    <mesh rotation={[0.4, 0.4, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#FF5470" />
    </mesh>
  );
}

export default function Product3DViewer({ image }) {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-midnight-500 via-midnight-700 to-midnight-900 sm:h-[440px]">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:28px_28px] opacity-20" />
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />
        <pointLight position={[-4, -2, -3]} intensity={0.6} color="#FF5470" />
        <Suspense fallback={<Fallback />}>
          <ProductMesh image={image} />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={6} blur={2.4} far={3} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={2.2}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/30 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm">
        Drag to rotate · 360° view
      </div>
    </div>
  );
}
