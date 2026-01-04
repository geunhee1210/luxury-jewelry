'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

const ARTryOn = dynamic(() => import('@/components/ar/ARTryOn'), {
  ssr: false,
});

const ProductDetailViewer = dynamic(() => import('@/components/3d/ProductDetailViewer'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      <div className="text-center">
        <div className="loading-diamond mx-auto mb-4" />
        <p className="text-[var(--gold-primary)] text-sm">3D 모델 로딩중...</p>
      </div>
    </div>
  ),
});

const SketchfabJewelViewer = dynamic(() => import('@/components/3d/SketchfabJewelViewer'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      <div className="text-center">
        <div className="loading-diamond mx-auto mb-4" />
        <p className="text-[var(--gold-primary)] text-sm">Sketchfab 모델 로딩중...</p>
      </div>
    </div>
  ),
});

const VirtualShowroom3D = dynamic(() => import('@/components/3d/VirtualShowroom3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[var(--background)]">
      <div className="text-center">
        <div className="loading-diamond mx-auto mb-4" />
        <p className="font-display text-sm tracking-[0.2em] text-[var(--gold-primary)]">
          LOADING SHOWROOM
        </p>
        <p className="text-xs text-[var(--foreground-muted)] mt-2">
          버츄얼 쇼룸을 준비중입니다...
        </p>
      </div>
    </div>
  ),
});

export interface ShowcaseItem {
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
  // 3D 모델 커스터마이징 정보
  modelConfig?: {
    metalColor: 'platinum' | 'white-gold' | 'yellow-gold' | 'rose-gold';
    gemType: 'diamond' | 'sapphire' | 'emerald' | 'ruby' | 'aquamarine' | 'amethyst' | 'pearl';
    gemColor?: string; // hex color override
    chainStyle?: 'delicate' | 'cable' | 'box' | 'rope' | 'snake';
    settingStyle?: 'solitaire' | 'halo' | 'pave' | 'cluster' | 'bezel';
  };
  isSketchfabModel?: boolean; // Sketchfab GLB 모델 사용 여부
  sketchfabModelId?: 'jewel' | 'nenya'; // Sketchfab 모델 ID
}

const showcaseItems: ShowcaseItem[] = [
  // ✨ Sketchfab Featured Models (맨 앞에 배치)
  {
    id: 17,
    name: 'Golden Jewel',
    collection: 'Sketchfab',
    category: 'Ring',
    price: '₩89,000,000',
    description: 'Virginia Vidonis의 예술 작품. 정교한 골드 세공과 독특한 디자인이 돋보이는 스페셜 에디션 주얼리입니다.',
    specs: {
      carat: 'Art Piece',
      cut: 'Custom Design',
      metal: '24K Gold',
    },
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    modelConfig: {
      metalColor: 'yellow-gold',
      gemType: 'diamond',
      settingStyle: 'solitaire',
    },
    isSketchfabModel: true,
    sketchfabModelId: 'jewel',
  },
  {
    id: 18,
    name: "Nenya - Galadriel's Ring",
    collection: 'Sketchfab',
    category: 'Ring',
    price: '₩125,000,000',
    description: '반지의 제왕에 등장하는 갈라드리엘의 반지 "네냐". 화이트 골드와 신비로운 핑크 다이아몬드가 어우러진 전설의 반지입니다.',
    specs: {
      carat: 'Legendary',
      cut: 'Elven Craft',
      metal: 'White Gold (Mithril)',
      stones: 'Adamant Diamond',
    },
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80',
    modelConfig: {
      metalColor: 'white-gold',
      gemType: 'diamond',
      settingStyle: 'solitaire',
    },
    isSketchfabModel: true,
    sketchfabModelId: 'nenya',
  },
  // 기존 아이템들
  {
    id: 1,
    name: 'Étoile Solitaire',
    collection: 'Éternité',
    category: 'Ring',
    price: '₩45,000,000',
    description: '완벽한 라운드 브릴리언트 컷 다이아몬드가 18K 화이트 골드에 세팅된 클래식 솔리테어 링. GIA 인증 다이아몬드로 최상의 품질을 보장합니다.',
    specs: {
      carat: '2.5ct',
      cut: 'Round Brilliant',
      metal: '18K White Gold',
    },
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    modelConfig: {
      metalColor: 'rose-gold',
      gemType: 'diamond',
      settingStyle: 'solitaire',
    },
  },
  {
    id: 2,
    name: 'Cascade de Lumière',
    collection: 'Lumière',
    category: 'Necklace',
    price: '₩78,000,000',
    description: '물처럼 흐르는 듯한 다이아몬드 네크리스. 총 128개의 다이아몬드가 빛의 폭포를 연출합니다.',
    specs: {
      carat: '15.8ct Total',
      cut: 'Mixed Cut',
      metal: 'Platinum',
      stones: '128 Diamonds',
    },
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    modelConfig: {
      metalColor: 'yellow-gold',
      gemType: 'aquamarine',
      gemColor: '#40E0D0', // 터콰이즈 색상
      chainStyle: 'delicate',
      settingStyle: 'bezel',
    },
  },
  {
    id: 3,
    name: 'Royal Earrings',
    collection: 'Héritage',
    category: 'Earrings',
    price: '₩32,000,000',
    description: '우아한 드롭 다이아몬드 이어링. 움직일 때마다 빛을 발산하는 페어 컷 다이아몬드.',
    specs: {
      carat: '4.2ct Total',
      cut: 'Pear Cut',
      metal: '18K Rose Gold',
    },
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    modelConfig: {
      metalColor: 'rose-gold',
      gemType: 'sapphire',
      gemColor: '#0F52BA', // 사파이어 블루
      settingStyle: 'cluster',
    },
  },
  {
    id: 4,
    name: 'Éternelle Bracelet',
    collection: 'Éternité',
    category: 'Bracelet',
    price: '₩52,000,000',
    description: '영원한 사랑을 상징하는 테니스 브레이슬릿. 완벽하게 매칭된 다이아몬드들이 손목을 감싸줍니다.',
    specs: {
      carat: '8.5ct Total',
      cut: 'Round Brilliant',
      metal: 'Platinum',
      stones: '42 Diamonds',
    },
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    modelConfig: {
      metalColor: 'platinum',
      gemType: 'diamond',
      settingStyle: 'pave',
    },
  },
  {
    id: 5,
    name: 'Nuit Étoilée Ring',
    collection: 'Nuit Étoilée',
    category: 'Ring',
    price: '₩68,000,000',
    description: '밤하늘의 별빛을 담은 칵테일 링. 중앙의 사파이어를 다이아몬드가 둘러싸고 있습니다.',
    specs: {
      carat: '5.2ct Sapphire',
      cut: 'Cushion Cut',
      metal: '18K White Gold',
      stones: '2.8ct Diamonds',
    },
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80',
    modelConfig: {
      metalColor: 'white-gold',
      gemType: 'sapphire',
      gemColor: '#0F52BA', // 사파이어 블루
      settingStyle: 'halo',
    },
  },
  {
    id: 6,
    name: 'Belle Époque',
    collection: 'Héritage',
    category: 'Ring',
    price: '₩78,000,000',
    description: '아름다운 시대, 벨 에포크를 기념하는 4캐럿 에메랄드 컷 다이아몬드 링. FL(Flawless) 클래리티의 최상급 품질.',
    specs: {
      carat: '4.0ct',
      cut: 'Emerald',
      metal: 'Platinum',
    },
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&q=80',
    modelConfig: {
      metalColor: 'rose-gold',
      gemType: 'ruby',
      gemColor: '#E0115F', // 루비 레드
      settingStyle: 'halo',
    },
  },
  {
    id: 7,
    name: 'Rivière de Diamants',
    collection: 'Lumière',
    category: 'Necklace',
    price: '₩52,000,000',
    description: '다이아몬드 강물처럼 흐르는 우아한 네크리스. 섬세하게 연결된 다이아몬드가 목선을 따라 우아하게 흐릅니다.',
    specs: {
      carat: '3.5ct Total',
      cut: 'Round Brilliant',
      metal: '18K White Gold',
    },
    image: 'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=800&q=80',
    modelConfig: {
      metalColor: 'white-gold',
      gemType: 'diamond',
      chainStyle: 'cable',
      settingStyle: 'bezel',
    },
  },
  {
    id: 8,
    name: 'Éclat du Soir',
    collection: 'Nuit Étoilée',
    category: 'Earrings',
    price: '₩38,900,000',
    description: '저녁 노을의 찬란함을 담은 페어 컷 다이아몬드 이어링. 특별한 저녁을 위한 완벽한 선택.',
    specs: {
      carat: '2.2ct Total',
      cut: 'Pear Cut',
      metal: '18K Rose Gold',
    },
    image: 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=800&q=80',
    modelConfig: {
      metalColor: 'rose-gold',
      gemType: 'amethyst',
      gemColor: '#9966CC', // 자수정 퍼플
      settingStyle: 'cluster',
    },
  },
  // 컬렉션 추가 상품들
  {
    id: 9,
    name: 'Halo Impérial',
    collection: 'Héritage',
    category: 'Ring',
    price: '₩62,000,000',
    description: '제국의 영광을 담은 헤일로 세팅 링. 3.2캐럿 쿠션 컷 다이아몬드를 IF 클래리티로.',
    specs: {
      carat: '3.2ct',
      cut: 'Cushion Cut',
      metal: 'Platinum',
    },
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80',
    modelConfig: {
      metalColor: 'platinum',
      gemType: 'diamond',
      settingStyle: 'halo',
    },
  },
  {
    id: 10,
    name: 'Couronne Éternelle',
    collection: 'Éternité',
    category: 'Ring',
    price: '₩35,800,000',
    description: '영원한 왕관, 프린세스 컷 다이아몬드가 18K 옐로우 골드에 세팅된 클래식한 아름다움.',
    specs: {
      carat: '2.0ct',
      cut: 'Princess Cut',
      metal: '18K Yellow Gold',
    },
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    modelConfig: {
      metalColor: 'yellow-gold',
      gemType: 'diamond',
      settingStyle: 'solitaire',
    },
  },
  {
    id: 11,
    name: 'Nuit de Paris',
    collection: 'Nuit Étoilée',
    category: 'Ring',
    price: '₩48,500,000',
    description: '파리의 밤을 담은 오발 컷 다이아몬드 링. 로맨틱한 파리의 야경을 손끝에.',
    specs: {
      carat: '2.8ct',
      cut: 'Oval Cut',
      metal: '18K White Gold',
    },
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80',
    modelConfig: {
      metalColor: 'white-gold',
      gemType: 'sapphire',
      gemColor: '#0F52BA',
      settingStyle: 'halo',
    },
  },
  {
    id: 12,
    name: 'Lumière Céleste',
    collection: 'Lumière',
    category: 'Earrings',
    price: '₩42,000,000',
    description: '천상의 빛을 담은 드롭 이어링. 마르퀴즈 컷 다이아몬드가 우아하게 흔들립니다.',
    specs: {
      carat: '3.6ct Total',
      cut: 'Marquise Cut',
      metal: '18K Rose Gold',
    },
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    modelConfig: {
      metalColor: 'rose-gold',
      gemType: 'diamond',
      settingStyle: 'cluster',
    },
  },
  {
    id: 13,
    name: 'Éternité Infinie',
    collection: 'Éternité',
    category: 'Bracelet',
    price: '₩65,000,000',
    description: '무한한 영원을 상징하는 다이아몬드 방글. 하나의 연속된 다이아몬드 라인.',
    specs: {
      carat: '10.5ct Total',
      cut: 'Round Brilliant',
      metal: 'Platinum',
      stones: '56 Diamonds',
    },
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    modelConfig: {
      metalColor: 'platinum',
      gemType: 'diamond',
      settingStyle: 'pave',
    },
  },
  {
    id: 14,
    name: 'Héritage Royal',
    collection: 'Héritage',
    category: 'Necklace',
    price: '₩125,000,000',
    description: '왕실의 유산을 담은 그랜드 네크리스. 중앙의 10캐럿 다이아몬드가 압도적인 존재감.',
    specs: {
      carat: '10.0ct Center',
      cut: 'Pear Cut',
      metal: 'Platinum',
      stones: '156 Diamonds Total',
    },
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    modelConfig: {
      metalColor: 'platinum',
      gemType: 'diamond',
      chainStyle: 'rope',
      settingStyle: 'halo',
    },
  },
  {
    id: 15,
    name: 'Aurore Boréale',
    collection: 'Nuit Étoilée',
    category: 'Bracelet',
    price: '₩58,000,000',
    description: '오로라의 신비로움을 담은 멀티 컬러 사파이어 & 다이아몬드 브레이슬릿.',
    specs: {
      carat: '6.8ct Total',
      cut: 'Mixed Cut',
      metal: '18K White Gold',
      stones: '48 Gems',
    },
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    modelConfig: {
      metalColor: 'white-gold',
      gemType: 'sapphire',
      gemColor: '#7B68EE', // 멀티 컬러 (블루 바이올렛)
      settingStyle: 'pave',
    },
  },
  {
    id: 16,
    name: 'Soleil Levant',
    collection: 'Lumière',
    category: 'Ring',
    price: '₩55,000,000',
    description: '떠오르는 태양의 따스함을 담은 선라이즈 세팅 링. 옐로우 다이아몬드가 황금빛 광채를 발산합니다.',
    specs: {
      carat: '3.0ct',
      cut: 'Radiant Cut',
      metal: '18K Yellow Gold',
    },
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    modelConfig: {
      metalColor: 'yellow-gold',
      gemType: 'diamond',
      gemColor: '#FFEB3B', // 옐로우 다이아몬드
      settingStyle: 'solitaire',
    },
  },
];

export default function ShowroomPage() {
  const router = useRouter();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isEntered, setIsEntered] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'3d' | 'gallery'>('3d');
  const [isMuted, setIsMuted] = useState(true);
  const [showAR, setShowAR] = useState(false);
  const [arProduct, setArProduct] = useState<ShowcaseItem | null>(null);
  const [show3DViewer, setShow3DViewer] = useState(false);
  const [viewerProduct, setViewerProduct] = useState<ShowcaseItem | null>(null);
  const [showSketchfabViewer, setShowSketchfabViewer] = useState(false);
  const [sketchfabModelId, setSketchfabModelId] = useState<'jewel' | 'nenya'>('jewel');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const categories = ['All', 'Ring', 'Necklace', 'Earrings', 'Bracelet'];

  const filteredItems = activeCategory === 'All' 
    ? showcaseItems 
    : showcaseItems.filter(item => item.category === activeCategory);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleEnter = () => {
    setIsEntered(true);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleViewDetails = (item: ShowcaseItem) => {
    router.push(`/product/${item.id}`);
  };

  const handleARTryOn = (item: ShowcaseItem) => {
    setArProduct(item);
    setShowAR(true);
  };

  const handleView3D = (item: ShowcaseItem) => {
    if (item.isSketchfabModel && item.sketchfabModelId) {
      setSketchfabModelId(item.sketchfabModelId);
      setShowSketchfabViewer(true);
    } else {
      setViewerProduct(item);
      setShow3DViewer(true);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Navigation />

      {/* AR Modal */}
      {showAR && arProduct && (
        <ARTryOn 
          product={{
            id: arProduct.id,
            name: arProduct.name,
            collection: arProduct.collection,
            category: arProduct.category,
            price: arProduct.price,
            images: [arProduct.image],
          }}
          onClose={() => {
            setShowAR(false);
            setArProduct(null);
          }}
        />
      )}

      {/* 3D Detail Viewer Modal */}
      {show3DViewer && viewerProduct && (
        <ProductDetailViewer 
          product={viewerProduct}
          onClose={() => {
            setShow3DViewer(false);
            setViewerProduct(null);
          }}
        />
      )}

      {/* Sketchfab GLTF Viewer Modal */}
      {showSketchfabViewer && (
        <SketchfabJewelViewer 
          modelId={sketchfabModelId}
          onClose={() => setShowSketchfabViewer(false)}
        />
      )}
      
      {/* Entry Screen */}
      {!isEntered && (
        <section className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--background)]">
          {/* Video Background */}
          <div className="absolute inset-0 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute w-full h-full object-cover opacity-30"
            >
              <source src="/videos/grok-video-6fa89693-f2d8-4d49-be8c-dab41dcb33bd.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-transparent to-[var(--background)]" />
          </div>
          
          <div className={`relative z-10 text-center max-w-3xl px-6 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {/* Animated jewelry box icon */}
            <div className="w-28 h-28 mx-auto mb-10 relative">
              <div className="absolute inset-0 border border-[var(--gold-primary)]/30 rounded-sm transform rotate-45 animate-pulse" />
              <div className="absolute inset-3 border border-[var(--gold-primary)]/50 rounded-sm transform rotate-45 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="absolute inset-6 bg-gradient-to-br from-[var(--gold-primary)]/20 to-transparent rounded-sm transform rotate-45" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
                  <polyline points="7.5 19.79 7.5 14.6 3 12" />
                  <polyline points="21 12 16.5 14.6 16.5 19.79" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
            </div>
            
            <p className="font-display text-[var(--gold-primary)] text-xs tracking-[0.5em] uppercase mb-6">
              Maison Lumière Presents
            </p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wider mb-6">
              Virtual <span className="text-gold-gradient">Showroom</span>
            </h1>
            <p className="text-lg text-[var(--foreground-muted)] mb-10 leading-relaxed max-w-xl mx-auto">
              파리 방돔 광장의 프라이빗 부티크를 온라인에서 경험하세요.<br />
              3D 공간에서 하이 주얼리 컬렉션을 탐색하고, 보석함을 열어보세요.
            </p>
            
            <div className="space-y-8">
              {/* 메인 Enter 버튼 - 더 크고 명확하게 */}
              <button 
                onClick={handleEnter}
                className="group relative px-20 py-6 bg-[var(--gold-primary)] hover:bg-[var(--gold-light)] transition-all duration-300 transform hover:scale-105 shadow-lg shadow-[var(--gold-primary)]/20"
              >
                <span className="font-display text-base tracking-[0.3em] uppercase text-[var(--background)] font-medium">
                  Enter Showroom
                </span>
                <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--background)" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
              
              {/* 피처 아이콘들 */}
              <div className="flex items-center justify-center gap-8 text-xs text-[var(--foreground-muted)]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-[var(--gold-primary)]/30 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <span>360° View</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-[var(--gold-primary)]/30 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <span>Interactive</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-[var(--gold-primary)]/30 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                  </div>
                  <span>3D Experience</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3D Showroom */}
      {isEntered && (
        <section className="fixed inset-0 pt-16">
          {viewMode === '3d' ? (
            <VirtualShowroom3D 
              onSelectItem={(item) => {
                setSelectedItem(item as ShowcaseItem);
                handleView3D(item as ShowcaseItem);
              }}
              showcaseItems={showcaseItems}
            />
          ) : (
            <GalleryView 
              items={filteredItems}
              onSelectItem={(item) => {
                setSelectedItem(item);
                handleView3D(item);
              }}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              categories={categories}
            />
          )}
          
          {/* Top UI Overlay */}
          <div className="absolute top-20 left-4 right-4 flex justify-between items-start pointer-events-none z-10">
            {/* Left panel */}
            <div className="glass p-4 rounded-sm pointer-events-auto backdrop-blur-xl">
              <p className="font-display text-[10px] tracking-[0.3em] text-[var(--gold-primary)] uppercase mb-1">
                Virtual Showroom
              </p>
              <p className="text-xs text-[var(--foreground-muted)]">
                {viewMode === '3d' ? '드래그하여 둘러보기 · 클릭하여 선택' : '갤러리 모드'}
              </p>
            </div>

            {/* Right controls */}
            <div className="flex gap-2 pointer-events-auto">
              {/* View mode toggle */}
              <div className="glass rounded-sm overflow-hidden flex">
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-4 py-3 transition-all ${
                    viewMode === '3d' 
                      ? 'bg-[var(--gold-primary)]/20 text-[var(--gold-primary)]' 
                      : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
                  }`}
                  title="3D 뷰"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('gallery')}
                  className={`px-4 py-3 transition-all ${
                    viewMode === 'gallery' 
                      ? 'bg-[var(--gold-primary)]/20 text-[var(--gold-primary)]' 
                      : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
                  }`}
                  title="갤러리 뷰"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </button>
              </div>
              
              <button
                onClick={toggleMute}
                className="glass p-3 rounded-sm hover:bg-[var(--gold-primary)]/10 transition-colors"
                title={isMuted ? '사운드 켜기' : '사운드 끄기'}
              >
                {isMuted ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                )}
              </button>
              <button
                onClick={() => setIsEntered(false)}
                className="glass p-3 rounded-sm hover:bg-[var(--gold-primary)]/10 transition-colors"
                title="쇼룸 나가기"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom showcase items - 3D mode only */}
          {viewMode === '3d' && (
            <div className="absolute bottom-4 left-4 right-4 z-10">
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {showcaseItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`group flex-shrink-0 relative overflow-hidden rounded-sm transition-all duration-500 ${
                      selectedItem?.id === item.id
                        ? 'ring-1 ring-[var(--gold-primary)]'
                        : ''
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="w-48 h-28 relative block"
                    >
                      <img 
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/50 to-transparent" />
                      <div className="absolute inset-0 bg-[var(--gold-primary)]/0 group-hover:bg-[var(--gold-primary)]/10 transition-colors" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-3 pointer-events-none">
                      <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase">
                        {item.collection}
                      </p>
                      <p className="font-display text-xs tracking-wider truncate">
                        {item.name}
                      </p>
                    </div>
                    {/* 3D View Quick Button */}
                    <button
                      onClick={() => handleView3D(item)}
                      className="absolute top-2 right-2 w-8 h-8 bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--gold-primary)] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[var(--gold-primary)] hover:text-black"
                      title="3D로 상세보기"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                        <line x1="12" y1="22.08" x2="12" y2="12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Selected item detail panel - Luxury Design */}
          {selectedItem && (
            <div className="absolute top-20 right-4 w-96 z-20 animate-fadeInUp">
              {/* Main Panel */}
              <div className="relative overflow-hidden rounded-sm">
                {/* Background with blur */}
                <div className="absolute inset-0 bg-[var(--background)]/90 backdrop-blur-xl" />
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold-primary)]/5 to-transparent" />
                
                {/* Border accent */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-primary)]/30 to-transparent" />
                
                {/* Product Image Section */}
                <div className="relative h-52 overflow-hidden">
                  <img 
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/30 to-transparent" />
                  
                  {/* Close button on image */}
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-[var(--gold-primary)]/30 flex items-center justify-center text-white hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)] transition-all"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                  
                  {/* Category badge on image */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase bg-black/60 backdrop-blur-sm border border-[var(--gold-primary)]/40 text-[var(--gold-primary)] rounded-sm">
                      {selectedItem.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative p-6">
                  {/* Collection badge */}
                  <div className="mb-4">
                    <span className="px-3 py-1 text-[10px] tracking-[0.2em] uppercase border border-[var(--gold-primary)]/30 text-[var(--gold-primary)]">
                      {selectedItem.collection}
                    </span>
                  </div>
                  
                  {/* Name */}
                  <h3 className="font-display text-2xl tracking-wider mb-4">
                    {selectedItem.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-[var(--foreground-muted)] leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>
                  
                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {selectedItem.specs.carat && (
                      <div className="p-3 bg-[var(--background)]/50 rounded-sm">
                        <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">Carat</p>
                        <p className="text-sm">{selectedItem.specs.carat}</p>
                      </div>
                    )}
                    {selectedItem.specs.cut && (
                      <div className="p-3 bg-[var(--background)]/50 rounded-sm">
                        <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">Cut</p>
                        <p className="text-sm">{selectedItem.specs.cut}</p>
                      </div>
                    )}
                    {selectedItem.specs.metal && (
                      <div className="p-3 bg-[var(--background)]/50 rounded-sm">
                        <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">Metal</p>
                        <p className="text-sm">{selectedItem.specs.metal}</p>
                      </div>
                    )}
                    {selectedItem.specs.stones && (
                      <div className="p-3 bg-[var(--background)]/50 rounded-sm">
                        <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">Stones</p>
                        <p className="text-sm">{selectedItem.specs.stones}</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-[var(--gold-primary)]/10">
                    <span className="text-xs text-[var(--foreground-muted)]">Price</span>
                    <span className="font-display text-2xl text-gold-gradient">
                      {selectedItem.price}
                    </span>
                  </div>
                  
                  {/* Actions */}
                  <div className="space-y-3">
                    {/* 3D Detail View Button */}
                    <button 
                      onClick={() => handleView3D(selectedItem)}
                      className="w-full relative group overflow-hidden py-4 border border-[var(--gold-primary)]"
                    >
                      <span className="absolute inset-0 bg-[var(--gold-primary)]/10 group-hover:bg-[var(--gold-primary)]/20 transition-colors" />
                      <span className="relative font-display text-xs tracking-[0.2em] uppercase text-[var(--gold-primary)] flex items-center justify-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                          <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
                          <polyline points="7.5 19.79 7.5 14.6 3 12" />
                          <polyline points="21 12 16.5 14.6 16.5 19.79" />
                          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                          <line x1="12" y1="22.08" x2="12" y2="12" />
                        </svg>
                        3D로 상세보기
                      </span>
                    </button>

                    {/* View Details Button */}
                    <button 
                      onClick={() => handleViewDetails(selectedItem)}
                      className="w-full relative group overflow-hidden py-4"
                    >
                      <span className="absolute inset-0 bg-[var(--gold-primary)]" />
                      <span className="absolute inset-0 bg-gradient-to-r from-[var(--gold-light)] to-[var(--gold-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="relative font-display text-xs tracking-[0.2em] uppercase text-[var(--background)]">
                        상품 페이지로 이동
                      </span>
                    </button>
                    <button 
                      onClick={() => handleARTryOn(selectedItem)}
                      className="w-full py-4 border border-[var(--gold-primary)]/50 font-display text-xs tracking-[0.2em] uppercase text-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/10 transition-all flex items-center justify-center gap-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      AR로 착용해보기
                    </button>
                  </div>
                  
                  {/* Additional info */}
                  <div className="mt-6 pt-4 border-t border-[var(--gold-primary)]/10">
                    <div className="flex items-center gap-2 text-[10px] text-[var(--foreground-muted)]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      <span>GIA Certified Diamond</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-[var(--foreground-muted)] mt-2">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      <span>Blockchain Certificate Included</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {!isEntered && <Footer />}
    </main>
  );
}

// Gallery View Component
function GalleryView({ 
  items, 
  onSelectItem, 
  activeCategory, 
  onCategoryChange,
  categories 
}: { 
  items: ShowcaseItem[];
  onSelectItem: (item: ShowcaseItem) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
}) {
  return (
    <div className="h-full overflow-auto pt-20 pb-8 px-6">
      {/* Category Filter */}
      <div className="flex justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-2 font-display text-xs tracking-[0.2em] uppercase transition-all ${
              activeCategory === category
                ? 'text-[var(--gold-primary)] border-b border-[var(--gold-primary)]'
                : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      
      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onSelectItem(item)}
            className="group relative aspect-[3/4] overflow-hidden rounded-sm animate-fadeInUp"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <img 
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/30 to-transparent opacity-80" />
            <div className="absolute inset-0 border border-transparent group-hover:border-[var(--gold-primary)]/50 transition-colors" />
            
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">
                {item.collection}
              </p>
              <h3 className="font-display text-sm tracking-wider mb-2">
                {item.name}
              </h3>
              <p className="font-display text-sm text-gold-gradient">
                {item.price}
              </p>
            </div>
            
            {/* Hover overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--background)]/80 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="px-6 py-3 border border-[var(--gold-primary)] font-display text-xs tracking-[0.2em] uppercase text-[var(--gold-primary)]">
                View Details
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
