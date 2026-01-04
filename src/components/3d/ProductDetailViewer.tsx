'use client';

import { useRef, useState, Suspense, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  OrbitControls,
  MeshTransmissionMaterial,
  PerspectiveCamera,
  Html,
  ContactShadows,
  Lightformer,
  Stage,
} from '@react-three/drei';
import * as THREE from 'three';

interface ModelConfig {
  metalColor: 'platinum' | 'white-gold' | 'yellow-gold' | 'rose-gold';
  gemType: 'diamond' | 'sapphire' | 'emerald' | 'ruby' | 'aquamarine' | 'amethyst' | 'pearl';
  gemColor?: string;
  chainStyle?: 'delicate' | 'cable' | 'box' | 'rope' | 'snake';
  settingStyle?: 'solitaire' | 'halo' | 'pave' | 'cluster' | 'bezel';
}

interface ProductDetailViewerProps {
  product: {
    id: number;
    name: string;
    collection: string;
    category: string;
    price: string;
    description: string;
    specs: {
      carat?: string;
      cut?: string;
      metal?: string;
      stones?: string;
      color?: string;
      clarity?: string;
    };
    image: string;
    modelConfig?: ModelConfig;
  };
  onClose: () => void;
}

type LightingMode = 'studio' | 'natural' | 'warm' | 'spotlight';

// Metal colors based on modelConfig
function getMetalColorFromConfig(config?: ModelConfig): { color: string; roughness: number } {
  if (!config) return { color: '#E8E8E8', roughness: 0.1 };
  switch (config.metalColor) {
    case 'rose-gold': return { color: '#B76E79', roughness: 0.12 };
    case 'yellow-gold': return { color: '#FFD700', roughness: 0.15 };
    case 'platinum': return { color: '#E5E4E2', roughness: 0.06 };
    case 'white-gold': return { color: '#F0F0F0', roughness: 0.08 };
    default: return { color: '#F5F5F5', roughness: 0.1 };
  }
}

// Gem colors based on modelConfig
function getGemColor(config?: ModelConfig): string {
  if (config?.gemColor) return config.gemColor;
  if (!config) return '#FFFFFF';
  switch (config.gemType) {
    case 'diamond': return '#FFFFFF';
    case 'sapphire': return '#0F52BA';
    case 'emerald': return '#50C878';
    case 'ruby': return '#E0115F';
    case 'aquamarine': return '#7FFFD4';
    case 'amethyst': return '#9966CC';
    case 'pearl': return '#FDEEF4';
    default: return '#FFFFFF';
  }
}

// Gem IOR (굴절률) based on type
function getGemIOR(config?: ModelConfig): number {
  if (!config) return 2.417; // Diamond default
  switch (config.gemType) {
    case 'diamond': return 2.417;
    case 'sapphire': return 1.77;
    case 'emerald': return 1.58;
    case 'ruby': return 1.77;
    case 'aquamarine': return 1.57;
    case 'amethyst': return 1.54;
    case 'pearl': return 1.53;
    default: return 2.417;
  }
}

// Legacy function for backward compatibility
function getMetalColor(metal?: string): { color: string; roughness: number } {
  if (!metal) return { color: '#E8E8E8', roughness: 0.1 };
  if (metal.includes('Rose')) return { color: '#B76E79', roughness: 0.12 };
  if (metal.includes('Yellow')) return { color: '#FFD700', roughness: 0.15 };
  if (metal.includes('Platinum')) return { color: '#E5E4E2', roughness: 0.06 };
  return { color: '#F5F5F5', roughness: 0.1 };
}

// ============================================
// HIGH QUALITY DIAMOND (색상 및 보석 종류에 따라 커스터마이징)
// ============================================
function HighQualityDiamond({ 
  scale = 1, 
  position = [0, 0, 0] as [number, number, number],
  color = '#ffffff',
  ior = 2.417, // 다이아몬드 기본값
  isColoredGem = false
}: { 
  scale?: number;
  position?: [number, number, number];
  color?: string;
  ior?: number;
  isColoredGem?: boolean; // 컬러 보석 여부 (사파이어, 루비 등)
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Brilliant cut diamond geometry
  const diamondGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    
    const tableRadius = 0.53;
    const crownHeight = 0.16;
    const pavilionDepth = 0.43;
    const girdleRadius = 1.0;
    
    const vertices: number[] = [];
    
    // Table vertices
    const tableVerts: [number, number, number][] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      tableVerts.push([
        Math.cos(angle) * tableRadius,
        crownHeight,
        Math.sin(angle) * tableRadius
      ]);
    }
    
    // Crown girdle
    const crownGirdle: [number, number, number][] = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      crownGirdle.push([
        Math.cos(angle) * girdleRadius,
        0,
        Math.sin(angle) * girdleRadius
      ]);
    }
    
    // Table facets
    const tableCenter: [number, number, number] = [0, crownHeight, 0];
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      vertices.push(...tableCenter);
      vertices.push(...tableVerts[i]);
      vertices.push(...tableVerts[next]);
    }
    
    // Crown bezel facets
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      const girdleIdx = i * 2;
      const girdleNext = (girdleIdx + 2) % 16;
      
      vertices.push(...tableVerts[i]);
      vertices.push(...crownGirdle[girdleIdx]);
      vertices.push(...tableVerts[next]);
      
      vertices.push(...tableVerts[next]);
      vertices.push(...crownGirdle[girdleIdx]);
      vertices.push(...crownGirdle[girdleNext]);
    }
    
    // Crown star facets
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      const girdleIdx = i * 2 + 1;
      
      vertices.push(...tableVerts[next]);
      vertices.push(...crownGirdle[girdleIdx]);
      vertices.push(...crownGirdle[(girdleIdx + 1) % 16]);
    }
    
    // Pavilion main facets
    const culet: [number, number, number] = [0, -pavilionDepth, 0];
    for (let i = 0; i < 16; i += 2) {
      const next = (i + 2) % 16;
      vertices.push(...crownGirdle[i]);
      vertices.push(...culet);
      vertices.push(...crownGirdle[next]);
    }
    
    // Pavilion lower halves
    for (let i = 1; i < 16; i += 2) {
      const prev = (i - 1 + 16) % 16;
      const next = (i + 1) % 16;
      const lowerPoint: [number, number, number] = [
        Math.cos((i / 16) * Math.PI * 2) * 0.5,
        -pavilionDepth * 0.7,
        Math.sin((i / 16) * Math.PI * 2) * 0.5
      ];
      
      vertices.push(...crownGirdle[prev]);
      vertices.push(...lowerPoint);
      vertices.push(...crownGirdle[i]);
      
      vertices.push(...crownGirdle[i]);
      vertices.push(...lowerPoint);
      vertices.push(...crownGirdle[next]);
    }
    
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh ref={meshRef} geometry={diamondGeometry}>
        <MeshTransmissionMaterial
          samples={12}
          transmission={isColoredGem ? 0.85 : 0.98}
          roughness={isColoredGem ? 0.02 : 0.0}
          thickness={1.5}
          ior={ior}
          chromaticAberration={isColoredGem ? 0.05 : 0.1}
          anisotropy={0.4}
          distortion={0.2}
          distortionScale={0.4}
          temporalDistortion={0.1}
          color={color}
          attenuationColor={isColoredGem ? color : "#ffffff"}
          attenuationDistance={isColoredGem ? 0.5 : 0.2}
          clearcoat={1}
          clearcoatRoughness={0}
          envMapIntensity={isColoredGem ? 3 : 4}
        />
      </mesh>
    </group>
  );
}

// ============================================
// DETAILED SOLITAIRE RING
// ============================================
function DetailedRing({ 
  metalColor,
  metalRoughness,
  autoRotate = true,
  gemColor = '#ffffff',
  gemIor = 2.417,
  isColoredGem = false
}: { 
  metalColor: string;
  metalRoughness: number;
  autoRotate?: boolean;
  gemColor?: string;
  gemIor?: number;
  isColoredGem?: boolean;
}) {
  const ringRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (ringRef.current && autoRotate) {
      ringRef.current.rotation.y += 0.003;
    }
  });

  // Comfort fit band
  const bandGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.012);
    shape.bezierCurveTo(0.018, -0.012, 0.022, -0.006, 0.022, 0);
    shape.bezierCurveTo(0.022, 0.006, 0.018, 0.012, 0, 0.012);
    shape.bezierCurveTo(-0.004, 0.012, -0.004, -0.012, 0, -0.012);
    
    const path = new THREE.CatmullRomCurve3(
      Array.from({ length: 64 }, (_, i) => {
        const angle = (i / 64) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(angle) * 0.12, Math.sin(angle) * 0.12, 0);
      }),
      true
    );
    
    return new THREE.ExtrudeGeometry(shape, { steps: 80, extrudePath: path, bevelEnabled: false });
  }, []);

  return (
    <group ref={ringRef}>
      {/* Band */}
      <mesh geometry={bandGeometry} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          color={metalColor}
          metalness={1}
          roughness={metalRoughness}
          envMapIntensity={2.5}
        />
      </mesh>

      {/* Cathedral setting */}
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.028, 0.038, 0.025, 32]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2.5} />
      </mesh>

      {/* Prong basket */}
      <mesh position={[0, 0.032, 0]}>
        <cylinderGeometry args={[0.032, 0.028, 0.018, 32]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2.5} />
      </mesh>

      {/* 6 Prongs with tips */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <group key={i} position={[Math.cos(angle) * 0.042, 0.048, Math.sin(angle) * 0.042]}>
            <mesh rotation={[0.12 * Math.cos(angle), 0, 0.12 * Math.sin(angle)]}>
              <cylinderGeometry args={[0.005, 0.006, 0.04, 12]} />
              <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
            </mesh>
            <mesh position={[0, 0.022, 0]}>
              <sphereGeometry args={[0.006, 12, 12]} />
              <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
            </mesh>
          </group>
        );
      })}

      {/* Main diamond - uses gem configuration */}
      <HighQualityDiamond 
        scale={0.15} 
        position={[0, 0.1, 0]} 
        color={gemColor}
        ior={gemIor}
        isColoredGem={isColoredGem}
      />

      {/* Side diamonds - always clear diamonds */}
      <HighQualityDiamond scale={0.05} position={[-0.07, 0.015, 0]} color="#ffffff" />
      <HighQualityDiamond scale={0.05} position={[0.07, 0.015, 0]} color="#ffffff" />
      <HighQualityDiamond scale={0.035} position={[-0.09, 0.012, 0]} color="#ffffff" />
      <HighQualityDiamond scale={0.035} position={[0.09, 0.012, 0]} color="#ffffff" />
    </group>
  );
}

// ============================================
// DETAILED NECKLACE
// ============================================
function DetailedNecklace({ 
  metalColor,
  metalRoughness,
  autoRotate = true,
  gemColor = '#ffffff',
  gemIor = 2.417,
  isColoredGem = false,
  chainStyle = 'delicate'
}: { 
  metalColor: string;
  metalRoughness: number;
  autoRotate?: boolean;
  gemColor?: string;
  gemIor?: number;
  isColoredGem?: boolean;
  chainStyle?: string;
}) {
  const necklaceRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (necklaceRef.current && autoRotate) {
      necklaceRef.current.rotation.y += 0.003;
    }
  });

  // Cable chain curve
  const chainCurve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const angle = t * Math.PI + Math.PI / 2;
      const x = Math.cos(angle) * 0.18;
      const y = Math.sin(angle) * 0.08 - Math.sin(t * Math.PI) * 0.02 - 0.02;
      points.push(new THREE.Vector3(x, y, 0));
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  return (
    <group ref={necklaceRef}>
      {/* Chain */}
      <mesh>
        <tubeGeometry args={[chainCurve, 64, 0.004, 12, false]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2.5} />
      </mesh>

      {/* Pendant */}
      <group position={[0, -0.1, 0]}>
        {/* Bail */}
        <mesh>
          <torusGeometry args={[0.01, 0.0025, 12, 20]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
        </mesh>
        
        {/* Halo setting */}
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.045, 0.04, 0.012, 32]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2.5} />
        </mesh>
        
        {/* Main diamond - uses gem configuration */}
        <HighQualityDiamond 
          scale={0.18} 
          position={[0, 0.015, 0]} 
          color={gemColor}
          ior={gemIor}
          isColoredGem={isColoredGem}
        />
        
        {/* Halo diamonds - always clear */}
        {Array.from({ length: 14 }, (_, i) => {
          const angle = (i / 14) * Math.PI * 2;
          return (
            <HighQualityDiamond 
              key={i}
              scale={0.025}
              position={[Math.cos(angle) * 0.035, -0.015, Math.sin(angle) * 0.035]}
              color="#ffffff"
            />
          );
        })}
        
        {/* Drop diamond - uses gem configuration */}
        <group position={[0, -0.055, 0]} scale={[0.8, 1.2, 0.8]}>
          <HighQualityDiamond 
            scale={0.06} 
            color={gemColor}
            ior={gemIor}
            isColoredGem={isColoredGem}
          />
        </group>
      </group>
    </group>
  );
}

// ============================================
// DETAILED EARRINGS
// ============================================
function DetailedEarrings({ 
  metalColor,
  metalRoughness,
  autoRotate = true,
  gemColor = '#ffffff',
  gemIor = 2.417,
  isColoredGem = false
}: { 
  metalColor: string;
  metalRoughness: number;
  autoRotate?: boolean;
  gemColor?: string;
  gemIor?: number;
  isColoredGem?: boolean;
}) {
  const earringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (earringsRef.current && autoRotate) {
      earringsRef.current.rotation.y += 0.003;
      const swing = Math.sin(state.clock.elapsedTime * 0.5) * 0.015;
      earringsRef.current.children.forEach((child, i) => {
        child.rotation.z = swing * (i === 0 ? 1 : -1);
      });
    }
  });

  const SingleEarring = ({ xOffset }: { xOffset: number }) => (
    <group position={[xOffset, 0, 0]}>
      {/* Lever back */}
      <mesh position={[0, 0.07, 0]} rotation={[0, 0, xOffset > 0 ? -0.15 : 0.15]}>
        <torusGeometry args={[0.015, 0.002, 12, 20, Math.PI * 1.3]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Top setting */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.012, 0.015, 0.012, 20]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Top diamond - uses gem configuration */}
      <HighQualityDiamond 
        scale={0.06} 
        position={[0, 0.06, 0]} 
        color={gemColor}
        ior={gemIor}
        isColoredGem={isColoredGem}
      />
      
      {/* Connector */}
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.002, 0.002, 0.035, 8]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Drop setting */}
      <mesh position={[0, -0.01, 0]}>
        <cylinderGeometry args={[0.018, 0.015, 0.012, 20]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Pear drop - uses gem configuration */}
      <group position={[0, -0.025, 0]} scale={[0.8, 1.3, 0.8]}>
        <HighQualityDiamond 
          scale={0.1} 
          color={gemColor}
          ior={gemIor}
          isColoredGem={isColoredGem}
        />
      </group>
      
      {/* Small accent diamonds - always clear */}
      <HighQualityDiamond scale={0.02} position={[0.015, 0.005, 0]} color="#ffffff" />
      <HighQualityDiamond scale={0.02} position={[-0.015, 0.005, 0]} color="#ffffff" />
    </group>
  );

  return (
    <group ref={earringsRef}>
      <SingleEarring xOffset={-0.08} />
      <SingleEarring xOffset={0.08} />
    </group>
  );
}

// ============================================
// DETAILED BRACELET
// ============================================
function DetailedBracelet({ 
  metalColor,
  metalRoughness,
  autoRotate = true,
  gemColor = '#ffffff',
  gemIor = 2.417,
  isColoredGem = false
}: { 
  metalColor: string;
  metalRoughness: number;
  autoRotate?: boolean;
  gemColor?: string;
  gemIor?: number;
  isColoredGem?: boolean;
}) {
  const braceletRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (braceletRef.current && autoRotate) {
      braceletRef.current.rotation.y += 0.003;
    }
  });

  const numLinks = 28;

  return (
    <group ref={braceletRef} rotation={[Math.PI / 5, 0, 0]}>
      {/* Main band */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.12, 0.012, 20, 64]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2.5} />
      </mesh>

      {/* Diamond links */}
      {Array.from({ length: numLinks }, (_, i) => {
        const angle = (i / numLinks) * Math.PI * 2;
        return (
          <group 
            key={i} 
            position={[Math.cos(angle) * 0.12, 0, Math.sin(angle) * 0.12]}
            rotation={[0, -angle, 0]}
          >
            <mesh>
              <boxGeometry args={[0.016, 0.008, 0.014]} />
              <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
            </mesh>
            <HighQualityDiamond 
              scale={0.04} 
              position={[0, 0.012, 0]} 
              color={gemColor}
              ior={gemIor}
              isColoredGem={isColoredGem}
            />
          </group>
        );
      })}
      
      {/* Clasp */}
      <group position={[0.12, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.025, 0.012, 0.018]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
        </mesh>
        <mesh position={[0.015, 0, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.012, 12]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
        </mesh>
      </group>
    </group>
  );
}

// Get model by category with custom gem configuration
function JewelryModel({ product, autoRotate }: { product: ProductDetailViewerProps['product']; autoRotate: boolean }) {
  // Use modelConfig if available, otherwise fall back to legacy behavior
  const modelConfig = product.modelConfig;
  
  // Get metal color from modelConfig or legacy specs
  const { color: metalColor, roughness: metalRoughness } = modelConfig 
    ? getMetalColorFromConfig(modelConfig)
    : getMetalColor(product.specs.metal);
  
  // Get gem color and properties
  const gemColor = getGemColor(modelConfig);
  const gemIor = getGemIOR(modelConfig);
  const isColoredGem = modelConfig?.gemType !== 'diamond' && modelConfig?.gemType !== undefined;

  const commonProps = {
    metalColor,
    metalRoughness,
    autoRotate,
    gemColor,
    gemIor,
    isColoredGem,
  };

  switch (product.category) {
    case 'Ring':
      return <DetailedRing {...commonProps} />;
    case 'Necklace':
      return <DetailedNecklace {...commonProps} chainStyle={modelConfig?.chainStyle} />;
    case 'Earrings':
      return <DetailedEarrings {...commonProps} />;
    case 'Bracelet':
      return <DetailedBracelet {...commonProps} />;
    default:
      return <DetailedRing {...commonProps} />;
  }
}

// Lighting presets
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

// ============================================
// MAIN COMPONENT
// ============================================
export default function ProductDetailViewer({ product, onClose }: ProductDetailViewerProps) {
  const [lightingMode, setLightingMode] = useState<LightingMode>('studio');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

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

      {/* Product info header with real image */}
      <div className="absolute top-6 left-6 z-40 flex gap-4">
        {/* Real product image */}
        <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-[var(--gold-primary)]/30 bg-black/50 backdrop-blur-sm">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-2 left-2 text-[8px] text-[var(--gold-primary)] tracking-[0.15em] uppercase">
            실제 이미지
          </span>
        </div>
        
        {/* Product info */}
        <div>
          <p className="text-[var(--gold-primary)] text-[10px] tracking-[0.2em] uppercase mb-1">
            {product.collection}
          </p>
          <h2 className="font-display text-3xl tracking-wider text-white mb-2">
            {product.name}
          </h2>
          <p className="text-[var(--gold-primary)] text-xl font-display">
            {product.price}
          </p>
          <p className="text-[10px] text-[var(--foreground-muted)] mt-2 max-w-xs">
            {product.description}
          </p>
        </div>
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
          
          <PerspectiveCamera makeDefault position={[0, 0.1, 0.5 / zoom]} fov={45} />
          
          <Suspense fallback={<LoadingFallback />}>
            <LightingSetup mode={lightingMode} />
            
            <group scale={1.5}>
              <JewelryModel product={product} autoRotate={autoRotate} />
            </group>
            
            <ContactShadows 
              position={[0, -0.15, 0]} 
              opacity={0.5} 
              scale={1} 
              blur={2} 
              far={0.5} 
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
            minDistance={0.2}
            maxDistance={1.5}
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

      {/* Product specs panel */}
      <div className="absolute bottom-8 right-6 z-40 w-72">
        <div className="bg-black/80 backdrop-blur-md rounded-lg border border-[var(--gold-primary)]/20 p-5">
          <h3 className="text-[var(--gold-primary)] text-[10px] tracking-[0.2em] uppercase mb-4">
            Specifications
          </h3>
          
          <div className="space-y-3">
            {product.specs.carat && (
              <div className="flex justify-between">
                <span className="text-[var(--foreground-muted)] text-xs">Carat</span>
                <span className="text-white text-xs">{product.specs.carat}</span>
              </div>
            )}
            {product.specs.cut && (
              <div className="flex justify-between">
                <span className="text-[var(--foreground-muted)] text-xs">Cut</span>
                <span className="text-white text-xs">{product.specs.cut}</span>
              </div>
            )}
            {product.specs.color && (
              <div className="flex justify-between">
                <span className="text-[var(--foreground-muted)] text-xs">Color</span>
                <span className="text-white text-xs">{product.specs.color}</span>
              </div>
            )}
            {product.specs.clarity && (
              <div className="flex justify-between">
                <span className="text-[var(--foreground-muted)] text-xs">Clarity</span>
                <span className="text-white text-xs">{product.specs.clarity}</span>
              </div>
            )}
            {product.specs.metal && (
              <div className="flex justify-between">
                <span className="text-[var(--foreground-muted)] text-xs">Metal</span>
                <span className="text-white text-xs">{product.specs.metal}</span>
              </div>
            )}
            {product.specs.stones && (
              <div className="flex justify-between">
                <span className="text-[var(--foreground-muted)] text-xs">Stones</span>
                <span className="text-white text-xs">{product.specs.stones}</span>
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--gold-primary)]/10">
            <div className="flex items-center gap-2 text-[10px] text-[var(--foreground-muted)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>GIA Certified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

