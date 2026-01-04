'use client';

import { useRef, Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  OrbitControls,
  PerspectiveCamera,
  Html,
  ContactShadows,
  Lightformer,
  useGLTF,
  Center,
} from '@react-three/drei';
import * as THREE from 'three';

// Model configurations
const MODEL_CONFIGS: Record<string, {
  path: string;
  title: string;
  author: string;
  license: string;
  metalColor: string;
  scale: number;
  cameraDistance: number;
}> = {
  'jewel': {
    path: '/models/jewel-optimized.glb',
    title: 'Golden Jewel',
    author: 'Virginia Vidonis',
    license: 'CC-BY-4.0',
    metalColor: '#B8860B', // Dark Gold
    scale: 1.5,
    cameraDistance: 2,
  },
  'nenya': {
    path: '/models/nenya-optimized.glb',
    title: "Nenya, Galadriel's Ring",
    author: 'taigo',
    license: 'CC-BY-4.0',
    metalColor: '#E8E8E8', // White Gold / Silver
    scale: 0.002, // Very small scale due to large model coordinates
    cameraDistance: 2,
  },
};

// GLTF Model Component
function GLTFModel({ 
  modelPath, 
  metalColor, 
  scale, 
  autoRotate = true 
}: { 
  modelPath: string;
  metalColor: string;
  scale: number;
  autoRotate: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(modelPath);
  
  // Clone the scene to avoid issues with reusing
  const clonedScene = scene.clone();
  
  // Apply materials to all meshes
  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Check if it's a gem/transparent material
        const material = child.material as THREE.MeshStandardMaterial & { alphaMode?: string };
        if (material.alphaMode === 'BLEND' || material.transparent || 
            (material.name && material.name.toLowerCase().includes('gem'))) {
          // Keep gem material but enhance it
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#FFB6C1'), // Light pink for gems
            metalness: 0.1,
            roughness: 0.05,
            transmission: 0.9,
            thickness: 1.5,
            ior: 2.4,
            envMapIntensity: 3,
            clearcoat: 1,
            clearcoatRoughness: 0,
          });
        } else {
          // Metal material
          child.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(metalColor),
            metalness: 1,
            roughness: 0.15,
            envMapIntensity: 2.5,
          });
        }
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [clonedScene, metalColor]);

  useFrame(() => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={clonedScene} scale={scale} />
      </Center>
    </group>
  );
}

// Loading fallback
function LoadingFallback() {
  return (
    <Html center>
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-3 border-2 border-[var(--gold-primary)] border-t-transparent rounded-full animate-spin" />
        <p className="text-[var(--gold-primary)] text-sm tracking-wider">Loading 3D Model...</p>
      </div>
    </Html>
  );
}

// Lighting presets
type LightingMode = 'studio' | 'natural' | 'warm' | 'spotlight';

function LightingSetup({ mode }: { mode: LightingMode }) {
  switch (mode) {
    case 'studio':
      return (
        <>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} color="#fffef8" />
          <directionalLight position={[-4, 5, -4]} intensity={0.6} color="#f5f8ff" />
          <pointLight position={[0, -3, 0]} intensity={0.3} color="#fff5f0" />
        </>
      );
    case 'natural':
      return (
        <>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} color="#fffef5" />
          <hemisphereLight args={['#87CEEB', '#8B4513', 0.5]} />
        </>
      );
    case 'warm':
      return (
        <>
          <ambientLight intensity={0.2} />
          <pointLight position={[3, 5, 3]} intensity={2} color="#FFD700" />
          <pointLight position={[-3, 5, -3]} intensity={1} color="#FFA500" />
          <pointLight position={[0, -2, 5]} intensity={0.5} color="#FFE4B5" />
        </>
      );
    case 'spotlight':
      return (
        <>
          <ambientLight intensity={0.1} />
          <spotLight position={[0, 8, 0]} angle={0.3} penumbra={0.5} intensity={3} color="#ffffff" />
          <spotLight position={[3, 5, 3]} angle={0.4} penumbra={0.7} intensity={1} color="#f5f5ff" />
        </>
      );
    default:
      return null;
  }
}

interface SketchfabJewelViewerProps {
  modelId?: 'jewel' | 'nenya';
  onClose: () => void;
}

export default function SketchfabJewelViewer({ modelId = 'jewel', onClose }: SketchfabJewelViewerProps) {
  const [lightingMode, setLightingMode] = useState<LightingMode>('studio');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

  const config = MODEL_CONFIGS[modelId] || MODEL_CONFIGS['jewel'];

  // Preload model
  useEffect(() => {
    useGLTF.preload(config.path);
  }, [config.path]);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const lightingOptions: { mode: LightingMode; label: string; icon: string }[] = [
    { mode: 'studio', label: '스튜디오', icon: '◐' },
    { mode: 'natural', label: '자연광', icon: '☀' },
    { mode: 'warm', label: '따뜻한 조명', icon: '🕯' },
    { mode: 'spotlight', label: '스포트라이트', icon: '💡' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl">
      {/* Close button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full border border-[var(--gold-primary)]/30 flex items-center justify-center text-[var(--foreground-muted)] hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)] transition-all bg-black/50"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Product info header */}
      <div className="absolute top-6 left-6 z-40">
        <p className="text-[var(--gold-primary)] text-[10px] tracking-[0.2em] uppercase mb-1">
          Sketchfab Collection
        </p>
        <h2 className="font-display text-3xl tracking-wider text-white mb-2">
          {config.title}
        </h2>
        <p className="text-[10px] text-[var(--foreground-muted)] mt-2 max-w-xs">
          {config.author}의 작품 ({config.license})
        </p>
      </div>

      {/* 3D Viewer */}
      <div className="w-full h-full">
        <Canvas
          gl={{ 
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          dpr={[1, 2]}
        >
          <color attach="background" args={['#050505']} />
          
          <PerspectiveCamera makeDefault position={[0, 0.5, config.cameraDistance / zoom]} fov={45} />
          
          <Suspense fallback={<LoadingFallback />}>
            <LightingSetup mode={lightingMode} />
            
            <GLTFModel 
              modelPath={config.path}
              metalColor={config.metalColor}
              scale={config.scale}
              autoRotate={autoRotate}
            />
            
            <ContactShadows 
              position={[0, -0.5, 0]} 
              opacity={0.5} 
              scale={3} 
              blur={2} 
              far={1} 
            />
            
            {/* Custom environment for jewelry */}
            <Environment resolution={512}>
              <Lightformer position={[0, 5, -5]} scale={[10, 5, 1]} intensity={2.5} color="#ffffff" />
              <Lightformer position={[5, 2, 0]} scale={[5, 10, 1]} intensity={1.5} color="#fff8f0" />
              <Lightformer position={[-5, 2, 0]} scale={[5, 10, 1]} intensity={1.5} color="#f0f8ff" />
              <Lightformer position={[0, -2, 5]} scale={[10, 3, 1]} intensity={0.8} color="#fffaf5" />
              <Lightformer position={[0, 0, -8]} scale={[20, 20, 1]} intensity={0.5} color="#ffffff" />
            </Environment>
          </Suspense>
          
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={0.5}
            maxDistance={5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.5}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </div>

      {/* Controls panel */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-black/80 backdrop-blur-md rounded-lg border border-[var(--gold-primary)]/20 p-4">
          {/* Lighting options */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] text-[var(--foreground-muted)] tracking-wider uppercase mr-2">조명</span>
            {lightingOptions.map(({ mode, label, icon }) => (
              <button
                key={mode}
                onClick={() => setLightingMode(mode)}
                className={`px-3 py-2 rounded text-xs transition-all ${
                  lightingMode === mode 
                    ? 'bg-[var(--gold-primary)] text-black' 
                    : 'border border-[var(--gold-primary)]/30 text-[var(--foreground-muted)] hover:border-[var(--gold-primary)]'
                }`}
              >
                <span className="mr-1">{icon}</span>
                {label}
              </button>
            ))}
          </div>

          {/* Other controls */}
          <div className="flex items-center gap-4 justify-center">
            {/* Auto rotate toggle */}
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`flex items-center gap-2 px-4 py-2 rounded text-xs transition-all ${
                autoRotate 
                  ? 'bg-[var(--gold-primary)]/20 text-[var(--gold-primary)] border border-[var(--gold-primary)]' 
                  : 'border border-[var(--gold-primary)]/30 text-[var(--foreground-muted)]'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8V3" />
              </svg>
              자동 회전
            </button>

            {/* Zoom controls */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[var(--foreground-muted)] tracking-wider uppercase">확대</span>
              <button
                onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                className="w-8 h-8 rounded border border-[var(--gold-primary)]/30 text-[var(--foreground-muted)] hover:border-[var(--gold-primary)] hover:text-[var(--gold-primary)] transition-all"
              >
                −
              </button>
              <span className="text-xs text-[var(--gold-primary)] w-12 text-center">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom(Math.min(3, zoom + 0.25))}
                className="w-8 h-8 rounded border border-[var(--gold-primary)]/30 text-[var(--foreground-muted)] hover:border-[var(--gold-primary)] hover:text-[var(--gold-primary)] transition-all"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Interaction hint */}
        <p className="text-center text-[10px] text-[var(--foreground-muted)] mt-3 tracking-wider">
          드래그하여 회전 · 스크롤로 줌 · ESC로 닫기
        </p>
      </div>

      {/* Credit */}
      <div className="absolute bottom-8 right-6 z-40">
        <div className="bg-black/80 backdrop-blur-md rounded-lg border border-[var(--gold-primary)]/20 p-4">
          <p className="text-[10px] text-[var(--foreground-muted)] tracking-wider">
            Model by <span className="text-[var(--gold-primary)]">{config.author}</span>
          </p>
          <p className="text-[8px] text-[var(--foreground-muted)] mt-1">
            Licensed under {config.license}
          </p>
        </div>
      </div>
    </div>
  );
}
