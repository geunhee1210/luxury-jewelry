'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Environment, 
  Float, 
  MeshTransmissionMaterial,
  MeshReflectorMaterial,
  Sparkles,
  useEnvironment
} from '@react-three/drei';
import * as THREE from 'three';

// Diamond geometry component
function Diamond({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create diamond shape geometry
  const geometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.5 * scale, 0.8 * scale, 8);
    geo.rotateX(Math.PI);
    return geo;
  }, [scale]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position} geometry={geometry}>
      <MeshTransmissionMaterial
        backside
        samples={16}
        resolution={512}
        transmission={0.95}
        roughness={0.0}
        thickness={0.5}
        ior={2.4}
        chromaticAberration={0.06}
        anisotropy={0.1}
        distortion={0.0}
        distortionScale={0.3}
        color="#ffffff"
      />
    </mesh>
  );
}

// Ring band component
function RingBand({ metalType = 'gold' }: { metalType?: 'gold' | 'platinum' | 'rosegold' }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const materialProps = useMemo(() => {
    switch (metalType) {
      case 'platinum':
        return { color: '#E5E4E2', metalness: 0.9, roughness: 0.1 };
      case 'rosegold':
        return { color: '#B76E79', metalness: 0.85, roughness: 0.15 };
      default: // gold
        return { color: '#D4AF37', metalness: 0.85, roughness: 0.15 };
    }
  }, [metalType]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -0.3, 0]}>
      <torusGeometry args={[0.6, 0.08, 32, 100]} />
      <meshStandardMaterial 
        {...materialProps}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

// Prong settings for the diamond
function Prongs() {
  const prongPositions: [number, number, number][] = [
    [0.15, 0.1, 0],
    [-0.15, 0.1, 0],
    [0, 0.1, 0.15],
    [0, 0.1, -0.15],
  ];

  return (
    <>
      {prongPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.02, 0.015, 0.3, 8]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.15} />
        </mesh>
      ))}
    </>
  );
}

// Complete ring assembly
function Ring() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.3}
      floatIntensity={0.5}
    >
      <group ref={groupRef}>
        <Diamond position={[0, 0.35, 0]} scale={0.8} />
        <RingBand metalType="gold" />
        <Prongs />
        
        {/* Small accent diamonds */}
        {[0.3, 0.5, -0.3, -0.5].map((angle, i) => (
          <mesh key={i} position={[Math.sin(angle * Math.PI) * 0.52, -0.3, Math.cos(angle * Math.PI) * 0.52]}>
            <octahedronGeometry args={[0.03, 0]} />
            <MeshTransmissionMaterial
              transmission={0.95}
              roughness={0}
              thickness={0.2}
              ior={2.4}
              color="#ffffff"
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// Ground reflection
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
      <planeGeometry args={[50, 50]} />
      <MeshReflectorMaterial
        blur={[300, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={50}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#050505"
        metalness={0.5}
        mirror={0.5}
      />
    </mesh>
  );
}

// Light setup
function Lighting() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <spotLight
        position={[5, 10, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        castShadow
      />
      <spotLight
        position={[-5, 10, -5]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#D4AF37"
      />
      <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />
    </>
  );
}

// Main component
export default function DiamondRing() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#0a0a0a']} />
        <fog attach="fog" args={['#0a0a0a', 5, 15]} />
        
        <Lighting />
        <Ring />
        <Ground />
        
        <Sparkles
          count={50}
          scale={5}
          size={2}
          speed={0.4}
          color="#D4AF37"
        />
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}


