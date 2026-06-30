import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, RoundedBox, Sparkles } from "@react-three/drei";

function FloatingBox({ position, color, scale = 1, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.25 * speed;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3 * speed) * 0.2;
    }
  });
  return (
    <Float speed={1.4 * speed} rotationIntensity={0.6} floatIntensity={1.2}>
      <RoundedBox ref={ref} args={[scale, scale, scale]} radius={0.18} smoothness={4} position={position}>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.4} />
      </RoundedBox>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 5]} intensity={1.6} />
      <pointLight position={[-5, -2, -2]} intensity={0.8} color="#FF5470" />
      <pointLight position={[3, -3, 2]} intensity={0.6} color="#FFC857" />

      <FloatingBox position={[-1.6, 0.6, 0]} color="#FF5470" scale={1.1} speed={1} />
      <FloatingBox position={[1.8, -0.4, -1]} color="#FFC857" scale={0.75} speed={1.3} />
      <FloatingBox position={[0.3, 1.4, -1.5]} color="#8C79C6" scale={0.55} speed={0.8} />
      <FloatingBox position={[-0.8, -1.3, -0.6]} color="#FF8093" scale={0.6} speed={1.1} />

      <Sparkles count={60} scale={6} size={2} speed={0.4} color="#FFC857" />
      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.6]}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
