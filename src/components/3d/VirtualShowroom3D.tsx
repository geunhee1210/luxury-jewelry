'use client';

import { useRef, useState, Suspense, useMemo, memo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  OrbitControls,
  MeshTransmissionMaterial,
  Float,
  Sparkles,
  ContactShadows,
  PerspectiveCamera,
  Html,
  Lightformer,
  AdaptiveDpr,
  BakeShadows,
  useGLTF,
  Center,
} from '@react-three/drei';
import * as THREE from 'three';

interface ShowcaseItem {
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
  };
  image: string;
  isSketchfabModel?: boolean;
  sketchfabModelId?: 'jewel' | 'nenya';
}

// Sketchfab model configurations
const SKETCHFAB_MODELS: Record<string, { path: string; scale: number; metalColor: string }> = {
  'jewel': {
    path: '/models/jewel-optimized.glb',
    scale: 0.15,
    metalColor: '#B8860B',
  },
  'nenya': {
    path: '/models/nenya-optimized.glb',
    scale: 0.0002,
    metalColor: '#E8E8E8',
  },
};

// Preload Sketchfab models
useGLTF.preload('/models/jewel-optimized.glb');
useGLTF.preload('/models/nenya-optimized.glb');

// Sketchfab GLTF Model Component for showroom
const SketchfabModel = memo(function SketchfabModel({ 
  modelId 
}: { 
  modelId: 'jewel' | 'nenya';
}) {
  const config = SKETCHFAB_MODELS[modelId];
  const { scene } = useGLTF(config.path);
  const groupRef = useRef<THREE.Group>(null);
  
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  
  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const material = child.material as THREE.MeshStandardMaterial & { alphaMode?: string };
        if (material.alphaMode === 'BLEND' || material.transparent || 
            (material.name && material.name.toLowerCase().includes('gem'))) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#FFB6C1'),
            metalness: 0.1,
            roughness: 0.05,
            transmission: 0.9,
            thickness: 1.5,
            ior: 2.4,
            envMapIntensity: 3,
          });
        } else {
          child.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(config.metalColor),
            metalness: 1,
            roughness: 0.15,
            envMapIntensity: 2.5,
          });
        }
      }
    });
  }, [clonedScene, config.metalColor]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={clonedScene} scale={config.scale} />
      </Center>
    </group>
  );
});

interface ShowroomProps {
  onSelectItem: (item: ShowcaseItem) => void;
  showcaseItems: ShowcaseItem[];
}

// Metal colors with realistic values
function getMetalColor(metal?: string): { color: string; roughness: number } {
  if (!metal) return { color: '#E8E8E8', roughness: 0.1 };
  if (metal.includes('Rose')) return { color: '#E8B4B8', roughness: 0.15 };
  if (metal.includes('Yellow')) return { color: '#FFD700', roughness: 0.2 };
  if (metal.includes('Platinum')) return { color: '#E5E4E2', roughness: 0.08 };
  return { color: '#F0F0F0', roughness: 0.12 }; // White Gold
}

// ============================================
// REALISTIC BRILLIANT CUT DIAMOND
// Optimized but visually accurate
// ============================================
const RealisticDiamond = memo(function RealisticDiamond({ 
  scale = 1, 
  position = [0, 0, 0] as [number, number, number],
  color = '#ffffff'
}: { 
  scale?: number;
  position?: [number, number, number];
  color?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create brilliant cut geometry (simplified but accurate proportions)
  const diamondGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    
    // Ideal brilliant cut proportions
    const tableRadius = 0.53;
    const crownHeight = 0.16;
    const pavilionDepth = 0.43;
    const girdleRadius = 1.0;
    
    const vertices: number[] = [];
    
    // Table (top octagon)
    const tableVerts: [number, number, number][] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      tableVerts.push([
        Math.cos(angle) * tableRadius,
        crownHeight,
        Math.sin(angle) * tableRadius
      ]);
    }
    
    // Crown girdle points
    const crownGirdle: [number, number, number][] = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      crownGirdle.push([
        Math.cos(angle) * girdleRadius,
        0,
        Math.sin(angle) * girdleRadius
      ]);
    }
    
    // Build table (8 triangles)
    const tableCenter: [number, number, number] = [0, crownHeight, 0];
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      vertices.push(...tableCenter);
      vertices.push(...tableVerts[i]);
      vertices.push(...tableVerts[next]);
    }
    
    // Build crown bezel facets (8 kites from table to girdle)
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      const girdleIdx = i * 2;
      const girdleNext = (girdleIdx + 2) % 16;
      
      // Upper triangle
      vertices.push(...tableVerts[i]);
      vertices.push(...crownGirdle[girdleIdx]);
      vertices.push(...tableVerts[next]);
      
      // Lower triangle
      vertices.push(...tableVerts[next]);
      vertices.push(...crownGirdle[girdleIdx]);
      vertices.push(...crownGirdle[girdleNext]);
    }
    
    // Build crown star facets (8 triangles)
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      const girdleIdx = i * 2 + 1;
      
      vertices.push(...tableVerts[next]);
      vertices.push(...crownGirdle[girdleIdx]);
      vertices.push(...crownGirdle[(girdleIdx + 1) % 16]);
    }
    
    // Build pavilion main facets (8 triangles to culet)
    const culet: [number, number, number] = [0, -pavilionDepth, 0];
    for (let i = 0; i < 16; i += 2) {
      const next = (i + 2) % 16;
      vertices.push(...crownGirdle[i]);
      vertices.push(...culet);
      vertices.push(...crownGirdle[next]);
    }
    
    // Build pavilion lower halves (8 triangles)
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
      // Subtle sparkle rotation
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group position={position} scale={scale * 0.08}>
      <mesh ref={meshRef} geometry={diamondGeometry}>
        <MeshTransmissionMaterial
          samples={8}
          transmission={0.98}
          roughness={0.0}
          thickness={1.2}
          ior={2.417}
          chromaticAberration={0.08}
          anisotropy={0.3}
          distortion={0.15}
          distortionScale={0.3}
          temporalDistortion={0.08}
          color={color}
          attenuationColor="#ffffff"
          attenuationDistance={0.3}
          clearcoat={1}
          clearcoatRoughness={0}
          envMapIntensity={3}
        />
      </mesh>
    </group>
  );
});

// ============================================
// REALISTIC SOLITAIRE RING
// ============================================
const RealisticRing = memo(function RealisticRing({ 
  metalColor,
  metalRoughness
}: { 
  metalColor: string;
  metalRoughness: number;
}) {
  const ringRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (ringRef.current) {
      ringRef.current.rotation.y += 0.003;
    }
  });

  // Create realistic band profile (comfort fit)
  const bandGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    // Comfort fit profile
    shape.moveTo(0, -0.008);
    shape.bezierCurveTo(0.012, -0.008, 0.015, -0.004, 0.015, 0);
    shape.bezierCurveTo(0.015, 0.004, 0.012, 0.008, 0, 0.008);
    shape.bezierCurveTo(-0.003, 0.008, -0.003, -0.008, 0, -0.008);
    
    const path = new THREE.CatmullRomCurve3(
      Array.from({ length: 48 }, (_, i) => {
        const angle = (i / 48) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(angle) * 0.075, Math.sin(angle) * 0.075, 0);
      }),
      true
    );
    
    return new THREE.ExtrudeGeometry(shape, { steps: 64, extrudePath: path, bevelEnabled: false });
  }, []);

  return (
    <group ref={ringRef}>
      {/* Band with comfort fit */}
      <mesh geometry={bandGeometry} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          color={metalColor}
          metalness={1}
          roughness={metalRoughness}
          envMapIntensity={2}
        />
      </mesh>

      {/* Cathedral setting */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.018, 0.025, 0.015, 24]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2} />
      </mesh>

      {/* Prong basket */}
      <mesh position={[0, 0.022, 0]}>
        <cylinderGeometry args={[0.022, 0.018, 0.012, 24]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2} />
      </mesh>

      {/* 6 Prongs */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <group key={i} position={[Math.cos(angle) * 0.028, 0.032, Math.sin(angle) * 0.028]}>
            <mesh rotation={[0.15 * Math.cos(angle), 0, 0.15 * Math.sin(angle)]}>
              <cylinderGeometry args={[0.003, 0.004, 0.025, 8]} />
              <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
            </mesh>
            {/* Prong tip */}
            <mesh position={[0, 0.014, 0]}>
              <sphereGeometry args={[0.004, 8, 8]} />
              <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
            </mesh>
          </group>
        );
      })}

      {/* Main diamond */}
      <RealisticDiamond scale={1.2} position={[0, 0.06, 0]} />

      {/* Side diamonds */}
      <RealisticDiamond scale={0.35} position={[-0.045, 0.01, 0]} />
      <RealisticDiamond scale={0.35} position={[0.045, 0.01, 0]} />
    </group>
  );
});

// ============================================
// REALISTIC PENDANT NECKLACE
// ============================================
const RealisticNecklace = memo(function RealisticNecklace({ 
  metalColor,
  metalRoughness
}: { 
  metalColor: string;
  metalRoughness: number;
}) {
  const necklaceRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (necklaceRef.current) {
      necklaceRef.current.rotation.y += 0.003;
    }
  });

  // Create realistic cable chain
  const chainCurve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const angle = t * Math.PI + Math.PI / 2;
      const x = Math.cos(angle) * 0.11;
      const y = Math.sin(angle) * 0.055 - Math.sin(t * Math.PI) * 0.015 - 0.01;
      points.push(new THREE.Vector3(x, y, 0));
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  return (
    <group ref={necklaceRef}>
      {/* Chain */}
      <mesh>
        <tubeGeometry args={[chainCurve, 48, 0.0025, 8, false]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2} />
      </mesh>

      {/* Pendant */}
      <group position={[0, -0.065, 0]}>
        {/* Bail */}
        <mesh>
          <torusGeometry args={[0.006, 0.0015, 8, 16]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
        </mesh>
        
        {/* Halo setting */}
        <mesh position={[0, -0.012, 0]}>
          <cylinderGeometry args={[0.028, 0.025, 0.008, 24]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2} />
        </mesh>
        
        {/* Main diamond */}
        <RealisticDiamond scale={1.3} position={[0, 0.008, 0]} />
        
        {/* Halo diamonds */}
        {Array.from({ length: 10 }, (_, i) => {
          const angle = (i / 10) * Math.PI * 2;
          return (
            <RealisticDiamond 
              key={i}
              scale={0.2}
              position={[Math.cos(angle) * 0.022, -0.008, Math.sin(angle) * 0.022]}
            />
          );
        })}
        
        {/* Drop diamond */}
        <RealisticDiamond scale={0.35} position={[0, -0.032, 0]} />
      </group>
    </group>
  );
});

// ============================================
// REALISTIC DROP EARRINGS
// ============================================
const RealisticEarrings = memo(function RealisticEarrings({ 
  metalColor,
  metalRoughness
}: { 
  metalColor: string;
  metalRoughness: number;
}) {
  const earringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (earringsRef.current) {
      earringsRef.current.rotation.y += 0.003;
      // Subtle swing
      const swing = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
      earringsRef.current.children.forEach((child, i) => {
        child.rotation.z = swing * (i === 0 ? 1 : -1);
      });
    }
  });

  const SingleEarring = ({ xOffset }: { xOffset: number }) => (
    <group position={[xOffset, 0, 0]}>
      {/* Lever back */}
      <mesh position={[0, 0.045, 0]} rotation={[0, 0, xOffset > 0 ? -0.2 : 0.2]}>
        <torusGeometry args={[0.01, 0.0015, 8, 16, Math.PI * 1.2]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Top setting */}
      <mesh position={[0, 0.032, 0]}>
        <cylinderGeometry args={[0.008, 0.01, 0.008, 16]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Top diamond */}
      <RealisticDiamond scale={0.5} position={[0, 0.038, 0]} />
      
      {/* Connector */}
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.0015, 0.0015, 0.025, 6]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Drop setting */}
      <mesh position={[0, -0.005, 0]}>
        <cylinderGeometry args={[0.012, 0.01, 0.008, 16]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
      </mesh>
      
      {/* Pear drop diamond */}
      <group position={[0, -0.015, 0]} scale={[0.8, 1.2, 0.8]}>
        <RealisticDiamond scale={0.9} />
      </group>
    </group>
  );

  return (
    <group ref={earringsRef}>
      <SingleEarring xOffset={-0.045} />
      <SingleEarring xOffset={0.045} />
    </group>
  );
});

// ============================================
// REALISTIC TENNIS BRACELET
// ============================================
const RealisticBracelet = memo(function RealisticBracelet({ 
  metalColor,
  metalRoughness
}: { 
  metalColor: string;
  metalRoughness: number;
}) {
  const braceletRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (braceletRef.current) {
      braceletRef.current.rotation.y += 0.003;
      braceletRef.current.rotation.x = Math.PI / 5;
    }
  });

  const numLinks = 20;

  return (
    <group ref={braceletRef}>
      {/* Band */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.075, 0.008, 16, 48]} />
        <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} envMapIntensity={2} />
      </mesh>

      {/* Diamond links */}
      {Array.from({ length: numLinks }, (_, i) => {
        const angle = (i / numLinks) * Math.PI * 2;
        return (
          <group 
            key={i} 
            position={[Math.cos(angle) * 0.075, 0, Math.sin(angle) * 0.075]}
            rotation={[0, -angle, 0]}
          >
            {/* Setting */}
            <mesh>
              <boxGeometry args={[0.012, 0.006, 0.01]} />
              <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
            </mesh>
            {/* Diamond */}
            <RealisticDiamond scale={0.32} position={[0, 0.008, 0]} />
          </group>
        );
      })}
      
      {/* Clasp */}
      <group position={[0.075, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.018, 0.008, 0.012]} />
          <meshStandardMaterial color={metalColor} metalness={1} roughness={metalRoughness} />
        </mesh>
      </group>
    </group>
  );
});

// Get model by category
const Jewelry3DModel = memo(function Jewelry3DModel({ item }: { item: ShowcaseItem }) {
  // Use Sketchfab model if available
  if (item.isSketchfabModel && item.sketchfabModelId) {
    return <SketchfabModel modelId={item.sketchfabModelId} />;
  }

  const { color, roughness } = getMetalColor(item.specs.metal);

  switch (item.category) {
    case 'Ring':
      return <RealisticRing metalColor={color} metalRoughness={roughness} />;
    case 'Necklace':
      return <RealisticNecklace metalColor={color} metalRoughness={roughness} />;
    case 'Earrings':
      return <RealisticEarrings metalColor={color} metalRoughness={roughness} />;
    case 'Bracelet':
      return <RealisticBracelet metalColor={color} metalRoughness={roughness} />;
    default:
      return <RealisticRing metalColor={color} metalRoughness={roughness} />;
  }
});

// ============================================
// DISPLAY CASE
// ============================================
const DisplayCase = memo(function DisplayCase({ 
  position, 
  item, 
  onClick,
  rotation = 0
}: {
  position: [number, number, number];
  item: ShowcaseItem;
  onClick: () => void;
  rotation?: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Pedestal */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.38, 0.1, 32]} />
        <meshStandardMaterial color="#080808" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Gold ring */}
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.012, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} envMapIntensity={2} />
      </mesh>

      {/* Velvet */}
      <mesh position={[0, 0.065, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.025, 32]} />
        <meshStandardMaterial color="#1a0812" roughness={0.95} />
      </mesh>

      {/* Glass dome */}
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.32, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          transparent
          opacity={hovered ? 0.02 : 0.05}
          roughness={0}
          metalness={0}
          transmission={0.98}
          thickness={0.005}
        />
      </mesh>

      {/* Jewelry */}
      <Float speed={1.5} rotationIntensity={0} floatIntensity={0.02}>
        <group position={[0, 0.22, 0]} scale={hovered ? 3.2 : 2.8}>
          <Jewelry3DModel item={item} />
        </group>
      </Float>

      {/* Key light - Main highlight */}
      <spotLight
        position={[0.4, 1.2, 0.4]}
        angle={0.35}
        penumbra={0.6}
        intensity={hovered ? 6 : 3}
        color="#fffef8"
        castShadow={false}
      />
      
      {/* Fill light */}
      <pointLight
        position={[-0.3, 0.6, -0.3]}
        intensity={hovered ? 2 : 1}
        color="#f5f8ff"
        distance={2.5}
      />
      
      {/* Back light - Rim highlight */}
      <pointLight
        position={[0, 0.5, -0.3]}
        intensity={hovered ? 1.5 : 0.8}
        color="#fff5f0"
        distance={2}
      />

      {/* Label */}
      {hovered && (
        <Html position={[0, -0.12, 0]} center>
          <div className="bg-black/90 backdrop-blur-md px-4 py-2 rounded-sm border border-[var(--gold-primary)]/40 whitespace-nowrap pointer-events-none">
            <p className="text-[var(--gold-primary)] text-[9px] tracking-[0.2em] uppercase">{item.collection}</p>
            <p className="text-white text-xs font-medium mt-1">{item.name}</p>
            <p className="text-[var(--gold-primary)] text-xs mt-1">{item.price}</p>
          </div>
        </Html>
      )}
    </group>
  );
});

// ============================================
// CHANDELIER
// ============================================
const Chandelier = memo(function Chandelier({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <torusGeometry args={[0.6, 0.015, 12, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <torusGeometry args={[0.35, 0.01, 12, 24]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} />
      </mesh>
      
      {/* Crystal drops */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.45, -0.25, Math.sin(angle) * 0.45]} scale={0.025}>
            <octahedronGeometry args={[1, 0]} />
            <MeshTransmissionMaterial
              samples={4}
              transmission={0.95}
              roughness={0}
              thickness={0.1}
              ior={1.5}
              color="#ffffff"
            />
          </mesh>
        );
      })}
      
      <pointLight intensity={2.5} color="#fffaf0" distance={15} decay={2} />
    </group>
  );
});

// ============================================
// JEWELRY BOX
// ============================================
const JewelryBox = memo(function JewelryBox({ 
  position, 
  isOpen, 
  onToggle,
  items,
  onSelectItem
}: {
  position: [number, number, number];
  isOpen: boolean;
  onToggle: () => void;
  items: ShowcaseItem[];
  onSelectItem: (item: ShowcaseItem) => void;
}) {
  const lidRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (lidRef.current) {
      const target = isOpen ? -Math.PI * 0.55 : 0;
      lidRef.current.rotation.x += (target - lidRef.current.rotation.x) * 0.08;
    }
  });

  return (
    <group position={position}>
      {/* Box */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1.1, 0.22, 0.7]} />
        <meshStandardMaterial color="#100608" metalness={0.2} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.12, 0.012, 0.72]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Lid */}
      <group ref={lidRef} position={[0, 0.23, -0.35]}>
        <mesh position={[0, 0.07, 0.35]}>
          <boxGeometry args={[1.1, 0.14, 0.7]} />
          <meshStandardMaterial color="#100608" metalness={0.2} roughness={0.7} />
        </mesh>
      </group>

      {/* Contents */}
      {isOpen && items.slice(0, 3).map((item, i) => (
        <group key={item.id} position={[(i - 1) * 0.32, 0.32, 0]} scale={0.65} onClick={() => onSelectItem(item)}>
          <Jewelry3DModel item={item} />
        </group>
      ))}

      <Html position={[0, -0.12, 0.45]} center>
        <button 
          onClick={onToggle}
          className="bg-[var(--gold-primary)]/20 backdrop-blur-sm px-4 py-2 rounded-sm border border-[var(--gold-primary)]/50 text-[var(--gold-primary)] text-[10px] tracking-[0.1em] uppercase hover:bg-[var(--gold-primary)]/30 transition-colors"
        >
          {isOpen ? '닫기' : '보석함 열기'}
        </button>
      </Html>
    </group>
  );
});

// ============================================
// WALL DISPLAY
// ============================================
const WallDisplay = memo(function WallDisplay({ 
  position, 
  items, 
  onSelectItem,
  title 
}: { 
  position: [number, number, number];
  items: ShowcaseItem[];
  onSelectItem: (item: ShowcaseItem) => void;
  title: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2.8, 2, 0.05]} />
        <meshStandardMaterial color="#060606" />
      </mesh>
      <mesh position={[0, 1, 0.03]}>
        <boxGeometry args={[2.9, 2.1, 0.01]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
      </mesh>

      <Html position={[0, 1.9, 0.08]} center>
        <p className="text-[var(--gold-primary)] text-[10px] tracking-[0.2em] uppercase">{title}</p>
      </Html>

      {items.slice(0, 3).map((item, i) => (
        <WallDisplayItem 
          key={item.id}
          item={item}
          position={[(i - 1) * 0.85, 0.9, 0.12]}
          onClick={() => onSelectItem(item)}
        />
      ))}
    </group>
  );
});

const WallDisplayItem = memo(function WallDisplayItem({ 
  item, 
  position,
  onClick 
}: { 
  item: ShowcaseItem;
  position: [number, number, number];
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group 
      position={position}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[0.55, 0.02, 0.18]} />
        <meshStandardMaterial color="#151515" metalness={0.5} roughness={0.3} />
      </mesh>

      <group scale={hovered ? 2.4 : 2.0}>
        <Jewelry3DModel item={item} />
      </group>

      <spotLight position={[0, 0.5, 0.25]} angle={0.5} penumbra={0.5} intensity={hovered ? 2 : 1} color="#fffef5" />

      {hovered && (
        <Html position={[0, -0.32, 0]} center>
          <div className="bg-black/90 px-2 py-1 rounded-sm text-center whitespace-nowrap">
            <p className="text-[var(--gold-primary)] text-[8px]">{item.name}</p>
          </div>
        </Html>
      )}
    </group>
  );
});

// ============================================
// ENVIRONMENT
// ============================================
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[28, 28]} />
      <meshStandardMaterial color="#040404" metalness={0.7} roughness={0.3} />
    </mesh>
  );
}

function Walls() {
  return (
    <>
      <mesh position={[0, 1.8, -6.5]}>
        <planeGeometry args={[18, 5.5]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      {[-2.5, 0, 2.5].map((x, i) => (
        <mesh key={i} position={[x, 1.8, -6.45]}>
          <boxGeometry args={[0.008, 4, 0.008]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} emissive="#D4AF37" emissiveIntensity={0.15} />
        </mesh>
      ))}
    </>
  );
}

// ============================================
// MAIN SCENE
// ============================================
function ShowroomScene({ onSelectItem, showcaseItems }: ShowroomProps) {
  const [jewelryBoxOpen, setJewelryBoxOpen] = useState(false);

  const rings = showcaseItems.filter(item => item.category === 'Ring');
  const others = showcaseItems.filter(item => item.category !== 'Ring');

  return (
    <>
      {/* Studio lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fffef5" />
      <directionalLight position={[-4, 5, -4]} intensity={0.4} color="#f5f8ff" />
      <directionalLight position={[0, 3, -6]} intensity={0.2} color="#fff5f0" />

      <Chandelier position={[0, 4.2, 0]} />
      <Walls />
      <Floor />

      {/* Center displays */}
      <group position={[0, 0, 0]}>
        {showcaseItems.slice(0, 4).map((item, index) => {
          const angle = (index / 4) * Math.PI * 2 + Math.PI / 4;
          const radius = 2;
          return (
            <DisplayCase
              key={item.id}
              item={item}
              position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
              onClick={() => onSelectItem(item)}
              rotation={-angle + Math.PI}
            />
          );
        })}
        
        {/* Platform */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[2.8, 3.1, 0.25, 48]} />
          <meshStandardMaterial color="#080808" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <cylinderGeometry args={[2.9, 2.9, 0.025, 48]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>

      {/* Wall displays */}
      <WallDisplay position={[-4, 0, -5.5]} items={rings.slice(0, 3)} onSelectItem={onSelectItem} title="RINGS" />
      <WallDisplay position={[4, 0, -5.5]} items={others.slice(0, 3)} onSelectItem={onSelectItem} title="COLLECTION" />

      {/* Jewelry box */}
      <JewelryBox
        position={[0, 0.5, 2.3]}
        isOpen={jewelryBoxOpen}
        onToggle={() => setJewelryBoxOpen(!jewelryBoxOpen)}
        items={showcaseItems}
        onSelectItem={onSelectItem}
      />

      <Sparkles count={30} scale={14} size={1} speed={0.15} color="#D4AF37" opacity={0.25} />
      <ContactShadows position={[0, -0.49, 0]} opacity={0.35} scale={18} blur={2} far={3} />
    </>
  );
}

function LoadingFallback() {
  return (
    <Html center>
      <div className="text-center">
        <div className="w-10 h-10 mx-auto mb-2 border-2 border-[var(--gold-primary)] border-t-transparent rounded-full animate-spin" />
        <p className="text-[var(--gold-primary)] text-xs">LOADING...</p>
      </div>
    </Html>
  );
}

// ============================================
// KEYBOARD CONTROLS - 게임처럼 카메라 방향 기준 이동
// ============================================
function KeyboardMovement({ 
  controlsRef,
  enabled = true 
}: { 
  controlsRef: React.RefObject<any>;
  enabled?: boolean;
}) {
  const { camera } = useThree();
  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 텍스트 입력 중이면 무시
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = true;
          e.preventDefault();
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = true;
          e.preventDefault();
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = true;
          e.preventDefault();
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = true;
          e.preventDefault();
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = false;
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame(() => {
    if (!enabled) return;

    // 이동 속도 설정
    const moveSpeed = 0.12;
    const dampingFactor = 0.85;

    // 카메라가 바라보는 방향 가져오기 (Y축 회전만, 수평 이동)
    camera.getWorldDirection(direction.current);
    direction.current.y = 0; // 수평으로만 이동
    direction.current.normalize();

    // 카메라 오른쪽 방향 계산
    const right = new THREE.Vector3();
    right.crossVectors(direction.current, new THREE.Vector3(0, 1, 0)).normalize();

    // 입력에 따른 이동 방향 계산
    const moveDirection = new THREE.Vector3(0, 0, 0);

    if (keys.current.forward) {
      moveDirection.add(direction.current);
    }
    if (keys.current.backward) {
      moveDirection.sub(direction.current);
    }
    if (keys.current.left) {
      moveDirection.sub(right);
    }
    if (keys.current.right) {
      moveDirection.add(right);
    }

    // 이동 방향이 있으면 정규화
    if (moveDirection.length() > 0) {
      moveDirection.normalize();
      
      // 목표 속도 설정
      velocity.current.x += (moveDirection.x * moveSpeed - velocity.current.x) * 0.2;
      velocity.current.z += (moveDirection.z * moveSpeed - velocity.current.z) * 0.2;
    } else {
      // 입력이 없으면 감속
      velocity.current.multiplyScalar(dampingFactor);
    }

    // 매우 작은 속도는 0으로
    if (Math.abs(velocity.current.x) < 0.0001) velocity.current.x = 0;
    if (Math.abs(velocity.current.z) < 0.0001) velocity.current.z = 0;

    // 실제 이동
    const movement = new THREE.Vector3(velocity.current.x, 0, velocity.current.z);
    
    if (movement.length() > 0.0001) {
      // 카메라 이동
      camera.position.add(movement);

      // OrbitControls 타겟도 함께 이동 (중앙 고정 해제)
      if (controlsRef.current) {
        const target = controlsRef.current.target as THREE.Vector3;
        target.add(movement);
      }
    }

    // 쇼룸 범위 제한
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -8, 8);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -5, 14);
    
    // 타겟도 범위 제한
    if (controlsRef.current) {
      const target = controlsRef.current.target as THREE.Vector3;
      target.x = THREE.MathUtils.clamp(target.x, -8, 8);
      target.z = THREE.MathUtils.clamp(target.z, -5, 14);
    }
  });

  return null;
}

// ============================================
// CURSOR ZOOM - 마우스 커서 위치로 줌인/줌아웃
// ============================================
function CursorZoom({ 
  controlsRef 
}: { 
  controlsRef: React.RefObject<any>;
}) {
  const { camera, gl, scene, raycaster, pointer } = useThree();
  const targetPosition = useRef(new THREE.Vector3());
  const isZooming = useRef(false);
  const zoomVelocity = useRef(0);

  useEffect(() => {
    const canvas = gl.domElement;
    
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      
      // 마우스 위치를 NDC로 변환
      const rect = canvas.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      
      // 레이캐스팅으로 3D 공간의 교차점 찾기
      raycaster.setFromCamera(new THREE.Vector2(mouseX, mouseY), camera);
      
      // 모든 오브젝트와 교차 검사
      const intersects = raycaster.intersectObjects(scene.children, true);
      
      // 줌 방향 (위로 스크롤 = 줌인, 아래로 스크롤 = 줌아웃)
      const zoomIn = e.deltaY < 0;
      const zoomSpeed = 0.8; // 줌 속도
      
      if (intersects.length > 0) {
        // 교차점이 있으면 그 방향으로 줌
        const hitPoint = intersects[0].point;
        targetPosition.current.copy(hitPoint);
        
        // 카메라에서 교차점까지의 방향
        const direction = new THREE.Vector3().subVectors(hitPoint, camera.position).normalize();
        
        if (zoomIn) {
          // 줌인: 교차점 방향으로 이동
          const distance = camera.position.distanceTo(hitPoint);
          // 최소 거리 제한 (너무 가까이 가지 않도록)
          if (distance > 1) {
            camera.position.addScaledVector(direction, Math.min(zoomSpeed, distance * 0.15));
          }
        } else {
          // 줌아웃: 반대 방향으로 이동
          camera.position.addScaledVector(direction, -zoomSpeed);
        }
      } else {
        // 교차점이 없으면 카메라 방향 기준 줌
        const direction = new THREE.Vector3();
        camera.getWorldDirection(direction);
        
        if (zoomIn) {
          camera.position.addScaledVector(direction, zoomSpeed);
        } else {
          camera.position.addScaledVector(direction, -zoomSpeed);
        }
      }
      
      // 쇼룸 범위 제한
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -8, 8);
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, 0.5, 6);
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -5, 14);
      
      // OrbitControls 타겟 부드럽게 업데이트 (선택적)
      if (controlsRef.current && intersects.length > 0) {
        const target = controlsRef.current.target as THREE.Vector3;
        // 타겟을 히트 포인트 방향으로 약간 이동
        const newTarget = new THREE.Vector3().lerpVectors(
          target, 
          targetPosition.current, 
          0.1
        );
        newTarget.y = Math.max(0, newTarget.y); // 타겟이 바닥 아래로 가지 않도록
        target.copy(newTarget);
      }
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      canvas.removeEventListener('wheel', handleWheel);
    };
  }, [camera, gl, scene, raycaster, controlsRef]);

  return null;
}

// ============================================
// CONTROLS WRAPPER - 게임식 이동 + 회전 + 커서 줌
// ============================================
function ControlsWrapper() {
  const controlsRef = useRef<any>(null);
  
  return (
    <>
      {/* Keyboard movement - 게임처럼 카메라 방향 기준 이동 */}
      <KeyboardMovement controlsRef={controlsRef} enabled={true} />
      
      {/* Cursor zoom - 마우스 커서 위치로 줌 */}
      <CursorZoom controlsRef={controlsRef} />
      
      {/* Orbit controls - 회전만 (줌은 CursorZoom, 이동은 키보드가 처리) */}
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 8}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 0.2, 0]}
        autoRotate={false}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================
export default function VirtualShowroom3D({ onSelectItem, showcaseItems }: ShowroomProps) {
  const [showControls, setShowControls] = useState(true);

  // Hide controls hint after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowControls(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-full">
      <Canvas
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
        }}
        dpr={[1, 1.5]}
        shadows={false}
      >
        <color attach="background" args={['#020202']} />
        <fog attach="fog" args={['#020202', 5, 22]} />
        
        <PerspectiveCamera makeDefault position={[0, 2.2, 8]} fov={50} />
        
        <Suspense fallback={<LoadingFallback />}>
          <ShowroomScene onSelectItem={onSelectItem} showcaseItems={showcaseItems} />
          
          {/* Jewelry-optimized environment */}
          <Environment resolution={256}>
            <Lightformer position={[0, 5, -5]} scale={[10, 5, 1]} intensity={2} color="#ffffff" />
            <Lightformer position={[5, 2, 0]} scale={[5, 10, 1]} intensity={1} color="#fff5f0" />
            <Lightformer position={[-5, 2, 0]} scale={[5, 10, 1]} intensity={1} color="#f0f5ff" />
            <Lightformer position={[0, -1, 3]} scale={[10, 2, 1]} intensity={0.5} color="#fffaf5" />
          </Environment>
        </Suspense>
        
        <AdaptiveDpr pixelated />
        <BakeShadows />
        
        {/* Controls - 키보드 이동 + 커서 줌 + 회전 */}
        <ControlsWrapper />
      </Canvas>
      
      {/* Controls hint - 간단한 안내 */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-center transition-opacity duration-500 pointer-events-none ${showControls ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}>
        <div className="bg-black/70 backdrop-blur-sm px-5 py-3 rounded-lg border border-[var(--gold-primary)]/10">
          <p className="text-xs text-[var(--foreground-muted)] tracking-wider">
            <span className="text-[var(--gold-primary)]">WASD / 화살표</span> 바라보는 방향으로 이동 · 
            <span className="text-[var(--gold-primary)]"> 드래그</span> 시점 회전 · 
            <span className="text-[var(--gold-primary)]"> 스크롤</span> 커서 위치로 줌
          </p>
          <p className="text-[10px] text-[var(--foreground-muted)]/60 mt-1">
            🎮 게임처럼 자유롭게 쇼룸을 탐험하세요
          </p>
        </div>
      </div>
    </div>
  );
}
