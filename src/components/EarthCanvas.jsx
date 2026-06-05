import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const Earth = () => {
  const earthRef = useRef();
  
  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    earthRef.current.rotation.y = elapsedTime / 6;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, -3, -5]} intensity={2} color="var(--color-neon-cyan)" />
      
      <mesh ref={earthRef} scale={2.5}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="var(--color-primary-blue)"
          emissive="var(--color-royal-purple)"
          emissiveIntensity={0.2}
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </mesh>

      {/* Outer Glow / Atmosphere */}
      <mesh scale={2.6}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color="var(--color-neon-cyan)" transparent={true} opacity={0.1} side={THREE.BackSide} />
      </mesh>
    </>
  );
};

const EarthCanvas = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
      >
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Earth />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary-blue)]/80 via-transparent to-[var(--color-primary-blue)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-blue)] via-transparent to-transparent pointer-events-none"></div>
    </div>
  );
};

export default EarthCanvas;
