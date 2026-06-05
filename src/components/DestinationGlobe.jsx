import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

// Convert Lat/Lon to 3D Cartesian coordinates
const latLonToVector3 = (lat, lon, radius) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = (radius * Math.sin(phi) * Math.sin(theta));
  const y = (radius * Math.cos(phi));

  return new THREE.Vector3(x, y, z);
};

// Top luxury destinations
const locations = [
  { name: 'Maldives', lat: 3.2028, lon: 73.2207, price: '₹120,000' },
  { name: 'Swiss Alps', lat: 46.8182, lon: 8.2275, price: '₹210,000' },
  { name: 'Santorini', lat: 36.3932, lon: 25.4615, price: '₹150,000' },
  { name: 'Kyoto', lat: 35.0116, lon: 135.7681, price: '₹180,000' },
  { name: 'Bali', lat: -8.4095, lon: 115.1889, price: '₹90,000' },
  { name: 'Bora Bora', lat: -16.5004, lon: -151.7415, price: '₹250,000' },
];

const Marker = ({ position, data, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <mesh
        onPointerOver={(e) => (e.stopPropagation(), setHovered(true))}
        onPointerOut={() => setHovered(false)}
        onClick={() => onClick(data)}
      >
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={hovered ? "var(--color-neon-cyan)" : "white"} />
      </mesh>
      
      {/* Outer glow ring */}
      <mesh>
        <ringGeometry args={[0.08, 0.12, 32]} />
        <meshBasicMaterial 
          color="var(--color-neon-cyan)" 
          transparent={true} 
          opacity={hovered ? 0.8 : 0.3} 
          side={THREE.DoubleSide} 
        />
      </mesh>

      {hovered && (
        <Html distanceFactor={5}>
          <div className="bg-black/80 backdrop-blur-md border border-[var(--color-neon-cyan)]/50 px-4 py-2 rounded-xl text-white whitespace-nowrap shadow-[0_0_15px_rgba(6,182,212,0.5)] transform -translate-x-1/2 -translate-y-12 pointer-events-none">
            <p className="font-black text-sm uppercase tracking-widest">{data.name}</p>
            <p className="text-[10px] text-[var(--color-neon-cyan)] font-bold">Click to explore</p>
          </div>
        </Html>
      )}
    </group>
  );
};

const Globe = ({ onSelectDestination }) => {
  const globeRef = useRef();
  
  useFrame(({ clock }) => {
    // Slow rotation
    if (globeRef.current) {
      globeRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Base Earth Sphere */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          color="#001835"
          emissive="#001835"
          roughness={0.8}
          metalness={0.2}
          wireframe={true}
          transparent={true}
          opacity={0.15}
        />
      </mesh>

      {/* Solid Inner Sphere to block back-face markers */}
      <mesh>
         <sphereGeometry args={[1.98, 32, 32]} />
         <meshBasicMaterial color="#050a15" />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh scale={2.1}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial color="var(--color-royal-purple)" transparent={true} opacity={0.05} side={THREE.BackSide} />
      </mesh>

      {/* Markers */}
      {locations.map((loc, i) => (
        <Marker 
          key={i} 
          position={latLonToVector3(loc.lat, loc.lon, 2)} 
          data={loc}
          onClick={onSelectDestination}
        />
      ))}
    </group>
  );
};

const DestinationGlobe = ({ onSelectDestination }) => {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <Globe onSelectDestination={onSelectDestination} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate={false}
        />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-blue)] via-transparent to-[var(--color-primary-blue)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-blue)] via-transparent to-[var(--color-primary-blue)] pointer-events-none"></div>
    </div>
  );
};

export default DestinationGlobe;
