'use client';

import { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Environment, 
  OrbitControls, 
  MeshTransmissionMaterial,
  ContactShadows,
  Float,
  Sparkles
} from '@react-three/drei';
import * as THREE from 'three';

interface ConfigProps {
  shape: string;
  carat: number;
  metal: string;
  setting: string;
  color: string;
  clarity: string;
  engraving: string;
}

// Diamond shapes geometry generators
function getDiamondGeometry(shape: string, carat: number) {
  const scale = 0.3 + (carat * 0.15);
  
  switch (shape) {
    case 'princess':
      return new THREE.BoxGeometry(scale, scale * 0.6, scale);
    case 'cushion':
      const cushion = new THREE.BoxGeometry(scale, scale * 0.6, scale);
      return cushion;
    case 'oval':
      return new THREE.SphereGeometry(scale * 0.5, 32, 32).scale(1.3, 0.6, 1);
    case 'emerald':
      return new THREE.BoxGeometry(scale * 1.4, scale * 0.5, scale);
    case 'pear':
      return new THREE.ConeGeometry(scale * 0.5, scale, 32);
    case 'marquise':
      const marquise = new THREE.SphereGeometry(scale * 0.4, 32, 32);
      marquise.scale(2, 0.5, 1);
      return marquise;
    case 'radiant':
      return new THREE.BoxGeometry(scale * 1.1, scale * 0.5, scale * 1.1);
    default: // round
      const cone = new THREE.ConeGeometry(scale * 0.5, scale * 0.8, 8);
      cone.rotateX(Math.PI);
      return cone;
  }
}

// Diamond component
function Diamond({ config }: { config: ConfigProps }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => 
    getDiamondGeometry(config.shape, config.carat), 
    [config.shape, config.carat]
  );

  // Color tint based on color grade
  const colorTint = useMemo(() => {
    const colors: Record<string, string> = {
      'D': '#ffffff',
      'E': '#fffef8',
      'F': '#fffdf0',
      'G': '#fffce8',
      'H': '#fffbe0',
    };
    return colors[config.color] || '#ffffff';
  }, [config.color]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0.4, 0]} geometry={geometry}>
      <MeshTransmissionMaterial
        backside
        samples={16}
        resolution={512}
        transmission={0.98}
        roughness={0.0}
        thickness={0.3}
        ior={2.42}
        chromaticAberration={0.06}
        anisotropy={0.1}
        color={colorTint}
        attenuationColor={colorTint}
        attenuationDistance={0.2}
      />
    </mesh>
  );
}

// Ring band
function RingBand({ config }: { config: ConfigProps }) {
  const materialProps = useMemo(() => {
    const metals: Record<string, { color: string; metalness: number; roughness: number }> = {
      platinum: { color: '#E5E4E2', metalness: 0.95, roughness: 0.05 },
      whitegold: { color: '#F5F5F5', metalness: 0.9, roughness: 0.1 },
      yellowgold: { color: '#D4AF37', metalness: 0.85, roughness: 0.15 },
      rosegold: { color: '#B76E79', metalness: 0.85, roughness: 0.15 },
    };
    return metals[config.metal] || metals.platinum;
  }, [config.metal]);

  // Prong positions for different settings
  const prongCount = config.setting === 'solitaire' ? 4 : 
                     config.setting === 'halo' ? 6 : 
                     config.setting === 'threestone' ? 8 : 4;

  return (
    <group>
      {/* Main band */}
      <mesh position={[0, -0.35, 0]}>
        <torusGeometry args={[0.7, 0.1, 32, 100]} />
        <meshStandardMaterial 
          {...materialProps}
          envMapIntensity={2}
        />
      </mesh>
      
      {/* Prongs */}
      {Array.from({ length: prongCount }).map((_, i) => {
        const angle = (i / prongCount) * Math.PI * 2;
        return (
          <mesh 
            key={i} 
            position={[
              Math.cos(angle) * 0.12,
              0.05,
              Math.sin(angle) * 0.12
            ]}
          >
            <cylinderGeometry args={[0.025, 0.02, 0.35, 8]} />
            <meshStandardMaterial {...materialProps} envMapIntensity={2} />
          </mesh>
        );
      })}

      {/* Halo setting - small diamonds around center */}
      {config.setting === 'halo' && (
        Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const radius = 0.25;
          return (
            <mesh 
              key={`halo-${i}`} 
              position={[
                Math.cos(angle) * radius,
                0.3,
                Math.sin(angle) * radius
              ]}
              scale={0.3}
            >
              <octahedronGeometry args={[0.05, 0]} />
              <MeshTransmissionMaterial
                transmission={0.95}
                roughness={0}
                thickness={0.1}
                ior={2.4}
                color="#ffffff"
              />
            </mesh>
          );
        })
      )}

      {/* Pave setting - diamonds on band */}
      {config.setting === 'pave' && (
        Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          return (
            <mesh 
              key={`pave-${i}`} 
              position={[
                Math.cos(angle) * 0.65,
                -0.35,
                Math.sin(angle) * 0.65
              ]}
              scale={0.4}
            >
              <octahedronGeometry args={[0.04, 0]} />
              <MeshTransmissionMaterial
                transmission={0.95}
                roughness={0}
                thickness={0.1}
                ior={2.4}
                color="#ffffff"
              />
            </mesh>
          );
        })
      )}

      {/* Three stone setting - side stones */}
      {config.setting === 'threestone' && (
        <>
          <mesh position={[-0.35, 0.25, 0]} scale={0.6}>
            <octahedronGeometry args={[0.15, 0]} />
            <MeshTransmissionMaterial
              transmission={0.95}
              roughness={0}
              thickness={0.2}
              ior={2.4}
              color="#ffffff"
            />
          </mesh>
          <mesh position={[0.35, 0.25, 0]} scale={0.6}>
            <octahedronGeometry args={[0.15, 0]} />
            <MeshTransmissionMaterial
              transmission={0.95}
              roughness={0}
              thickness={0.2}
              ior={2.4}
              color="#ffffff"
            />
          </mesh>
        </>
      )}
    </group>
  );
}

// Complete ring
function Ring({ config }: { config: ConfigProps }) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.3}
    >
      <group ref={groupRef}>
        <Diamond config={config} />
        <RingBand config={config} />
      </group>
    </Float>
  );
}

// Lighting
function Lighting() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight
        position={[5, 8, 5]}
        angle={0.4}
        penumbra={0.5}
        intensity={2}
        castShadow
      />
      <spotLight
        position={[-5, 5, -5]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        color="#ffeedd"
      />
      <pointLight position={[0, -3, 3]} intensity={0.5} color="#D4AF37" />
      <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />
    </>
  );
}

// Main component
export default function CustomRingViewer({ config }: { config: ConfigProps }) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#0a0a0a']} />
        
        <Suspense fallback={null}>
          <Lighting />
          <Ring config={config} />
          
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.5}
            scale={10}
            blur={2}
            far={4}
          />
          
          <Sparkles
            count={30}
            scale={4}
            size={1.5}
            speed={0.3}
            color="#D4AF37"
          />
          
          <Environment preset="studio" />
        </Suspense>
        
        <OrbitControls
          autoRotate
          autoRotateSpeed={1}
          enablePan={false}
          minDistance={2}
          maxDistance={6}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}


