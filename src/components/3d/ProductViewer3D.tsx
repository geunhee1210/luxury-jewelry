'use client';

import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Environment, 
  OrbitControls, 
  MeshTransmissionMaterial,
  ContactShadows,
  Float,
  Sparkles
} from '@react-three/drei';
import * as THREE from 'three';

// Diamond component with realistic refraction
function Diamond({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // Create more complex diamond geometry
  const geometry = new THREE.ConeGeometry(0.6 * scale, 0.9 * scale, 8);
  geometry.rotateX(Math.PI);

  return (
    <mesh ref={meshRef} position={position} geometry={geometry}>
      <MeshTransmissionMaterial
        backside
        samples={16}
        resolution={512}
        transmission={0.98}
        roughness={0.0}
        thickness={0.3}
        ior={2.42}
        chromaticAberration={0.08}
        anisotropy={0.2}
        distortion={0.0}
        distortionScale={0.2}
        color="#ffffff"
        attenuationColor="#ffffff"
        attenuationDistance={0.2}
      />
    </mesh>
  );
}

// Ring band with detailed metalwork
function RingBand({ metalType = 'gold' }: { metalType?: 'gold' | 'platinum' | 'rosegold' | 'whitegold' }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const materialProps = {
    gold: { color: '#D4AF37', metalness: 0.9, roughness: 0.1 },
    platinum: { color: '#E5E4E2', metalness: 0.95, roughness: 0.05 },
    rosegold: { color: '#B76E79', metalness: 0.85, roughness: 0.15 },
    whitegold: { color: '#F5F5F5', metalness: 0.9, roughness: 0.1 },
  }[metalType];

  return (
    <group>
      {/* Main band */}
      <mesh ref={meshRef} position={[0, -0.35, 0]}>
        <torusGeometry args={[0.7, 0.1, 32, 100]} />
        <meshStandardMaterial 
          {...materialProps}
          envMapIntensity={2}
        />
      </mesh>
      
      {/* Prong settings */}
      {[0, 90, 180, 270].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <mesh 
            key={i} 
            position={[
              Math.cos(rad) * 0.12,
              0.05,
              Math.sin(rad) * 0.12
            ]}
          >
            <cylinderGeometry args={[0.025, 0.02, 0.35, 8]} />
            <meshStandardMaterial {...materialProps} envMapIntensity={2} />
          </mesh>
        );
      })}

      {/* Accent diamonds on band */}
      {[-0.4, -0.5, -0.6, 0.4, 0.5, 0.6].map((angle, i) => (
        <mesh 
          key={`accent-${i}`} 
          position={[
            Math.sin(angle * Math.PI) * 0.62,
            -0.35,
            Math.cos(angle * Math.PI) * 0.62
          ]}
          scale={0.4}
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
      ))}
    </group>
  );
}

// Complete ring assembly
function JewelryRing({ metalType = 'gold' }: { metalType?: 'gold' | 'platinum' | 'rosegold' | 'whitegold' }) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.3}
    >
      <group ref={groupRef}>
        <Diamond position={[0, 0.4, 0]} scale={0.9} />
        <RingBand metalType={metalType} />
      </group>
    </Float>
  );
}

// Lighting setup for jewelry
function JewelryLighting() {
  return (
    <>
      <ambientLight intensity={0.3} />
      
      {/* Key light */}
      <spotLight
        position={[5, 8, 5]}
        angle={0.4}
        penumbra={0.5}
        intensity={2}
        castShadow
        color="#ffffff"
      />
      
      {/* Fill light */}
      <spotLight
        position={[-5, 5, -5]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        color="#ffeedd"
      />
      
      {/* Rim light */}
      <pointLight
        position={[0, -3, 3]}
        intensity={0.5}
        color="#D4AF37"
      />
      
      {/* Top accent */}
      <pointLight
        position={[0, 5, 0]}
        intensity={1}
        color="#ffffff"
      />
    </>
  );
}

// Lighting presets
type LightingPreset = 'daylight' | 'studio' | 'evening' | 'candlelight';

function LightingEnvironment({ preset }: { preset: LightingPreset }) {
  const environments: Record<LightingPreset, string> = {
    daylight: 'dawn',
    studio: 'studio',
    evening: 'sunset',
    candlelight: 'night',
  };

  return <Environment preset={environments[preset] as "dawn" | "studio" | "sunset" | "night"} />;
}

// Main component
export default function ProductViewer3D() {
  const [metalType, setMetalType] = useState<'gold' | 'platinum' | 'rosegold' | 'whitegold'>('gold');
  const [lighting, setLighting] = useState<LightingPreset>('studio');
  const [isRotating, setIsRotating] = useState(true);

  const metalOptions = [
    { id: 'gold', name: '옐로우 골드', color: '#D4AF37' },
    { id: 'whitegold', name: '화이트 골드', color: '#F5F5F5' },
    { id: 'rosegold', name: '로즈 골드', color: '#B76E79' },
    { id: 'platinum', name: '플래티넘', color: '#E5E4E2' },
  ];

  const lightingOptions = [
    { id: 'daylight', name: '자연광', icon: '☀️' },
    { id: 'studio', name: '스튜디오', icon: '💡' },
    { id: 'evening', name: '석양', icon: '🌅' },
    { id: 'candlelight', name: '촛불', icon: '🕯️' },
  ];

  return (
    <div className="relative w-full h-full">
      {/* Canvas */}
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#0a0a0a']} />
        
        <Suspense fallback={null}>
          <JewelryLighting />
          <JewelryRing metalType={metalType} />
          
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
          
          <LightingEnvironment preset={lighting} />
        </Suspense>
        
        <OrbitControls
          autoRotate={isRotating}
          autoRotateSpeed={1}
          enablePan={false}
          minDistance={2}
          maxDistance={6}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>

      {/* Controls overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-4">
        {/* Metal selection */}
        <div className="glass p-4 rounded-sm">
          <p className="text-xs font-display tracking-[0.2em] text-[var(--gold-primary)] uppercase mb-3">
            금속 선택
          </p>
          <div className="flex gap-2">
            {metalOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setMetalType(option.id as typeof metalType)}
                className={`flex-1 flex flex-col items-center gap-2 p-3 border transition-all ${
                  metalType === option.id
                    ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                    : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                }`}
              >
                <div
                  className="w-6 h-6 rounded-full border border-white/20"
                  style={{ backgroundColor: option.color }}
                />
                <span className="text-[10px] tracking-wider">{option.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Lighting selection */}
        <div className="glass p-4 rounded-sm">
          <p className="text-xs font-display tracking-[0.2em] text-[var(--gold-primary)] uppercase mb-3">
            조명 환경
          </p>
          <div className="flex gap-2">
            {lightingOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setLighting(option.id as LightingPreset)}
                className={`flex-1 flex flex-col items-center gap-2 p-3 border transition-all ${
                  lighting === option.id
                    ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                    : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                }`}
              >
                <span className="text-lg">{option.icon}</span>
                <span className="text-[10px] tracking-wider">{option.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Rotation toggle */}
        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`glass p-3 rounded-sm flex items-center justify-center gap-2 transition-all ${
            isRotating ? 'border-[var(--gold-primary)]' : ''
          }`}
        >
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
            className={isRotating ? 'animate-spin' : ''}
            style={{ animationDuration: '3s' }}
          >
            <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
          </svg>
          <span className="text-xs tracking-wider">
            {isRotating ? '자동 회전 중' : '자동 회전 시작'}
          </span>
        </button>
      </div>

      {/* Zoom hint */}
      <div className="absolute top-4 right-4 glass px-3 py-2 rounded-sm">
        <p className="text-[10px] text-[var(--foreground-muted)] tracking-wider">
          드래그하여 회전 · 스크롤로 확대
        </p>
      </div>
    </div>
  );
}


