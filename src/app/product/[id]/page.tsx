'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

const ARTryOn = dynamic(() => import('@/components/ar/ARTryOn'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="loading-diamond" />
    </div>
  ),
});

interface Product {
  id: number;
  name: string;
  collection: string;
  category: string;
  price: string;
  priceValue: number;
  description: string;
  longDescription: string;
  specs: {
    carat?: string;
    cut?: string;
    metal?: string;
    stones?: string;
    color?: string;
    clarity?: string;
  };
  images: string[];
  features: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: 'Étoile Solitaire',
    collection: 'Éternité',
    category: 'Ring',
    price: '₩45,000,000',
    priceValue: 45000000,
    description: '완벽한 라운드 브릴리언트 컷 다이아몬드가 18K 화이트 골드에 세팅된 클래식 솔리테어 링.',
    longDescription: '메종 루미에르의 시그니처 솔리테어 링 "에뚜왈 솔리테어"는 별빛처럼 빛나는 2.5캐럿 다이아몬드를 중심으로, 5대에 걸쳐 전수된 장인정신이 담긴 작품입니다. GIA 인증을 받은 D 컬러, VVS1 클래리티의 다이아몬드는 최상급 품질을 자랑하며, 6프롱 세팅으로 최대한의 빛을 발산합니다.',
    specs: {
      carat: '2.5ct',
      cut: 'Round Brilliant',
      metal: '18K White Gold',
      color: 'D',
      clarity: 'VVS1',
    },
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80',
    ],
    features: [
      'GIA 인증 다이아몬드',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '2년 무상 사이즈 조정',
    ],
  },
  {
    id: 2,
    name: 'Cascade de Lumière',
    collection: 'Lumière',
    category: 'Necklace',
    price: '₩78,000,000',
    priceValue: 78000000,
    description: '물처럼 흐르는 듯한 다이아몬드 네크리스. 총 128개의 다이아몬드가 빛의 폭포를 연출합니다.',
    longDescription: '"빛의 폭포"라는 이름에 걸맞게, 128개의 다이아몬드가 캐스케이드 형태로 배열되어 움직일 때마다 물결치는 빛을 연출합니다. 플래티넘 체인과 화이트 골드 세팅의 조화가 순수한 아름다움을 극대화합니다.',
    specs: {
      carat: '15.8ct Total',
      cut: 'Mixed Cut',
      metal: 'Platinum',
      stones: '128 Diamonds',
    },
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    ],
    features: [
      'GIA 인증 다이아몬드',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '맞춤 길이 조정 가능',
    ],
  },
  {
    id: 3,
    name: 'Royal Earrings',
    collection: 'Héritage',
    category: 'Earrings',
    price: '₩32,000,000',
    priceValue: 32000000,
    description: '우아한 드롭 다이아몬드 이어링. 움직일 때마다 빛을 발산하는 페어 컷 다이아몬드.',
    longDescription: '로열 이어링은 왕실의 품격을 현대적으로 재해석한 작품입니다. 각 4.2캐럿 총 중량의 페어 컷 다이아몬드가 18K 로즈 골드에 세팅되어, 피부톤을 아름답게 보완하면서도 화려한 존재감을 발산합니다.',
    specs: {
      carat: '4.2ct Total',
      cut: 'Pear Cut',
      metal: '18K Rose Gold',
    },
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80',
    ],
    features: [
      'GIA 인증 다이아몬드',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '전용 보관 케이스 제공',
    ],
  },
  {
    id: 4,
    name: 'Éternelle Bracelet',
    collection: 'Éternité',
    category: 'Bracelet',
    price: '₩52,000,000',
    priceValue: 52000000,
    description: '영원한 사랑을 상징하는 테니스 브레이슬릿. 완벽하게 매칭된 다이아몬드들이 손목을 감싸줍니다.',
    longDescription: '42개의 완벽하게 매칭된 라운드 브릴리언트 컷 다이아몬드가 플래티넘에 세팅된 클래식 테니스 브레이슬릿입니다. 각 다이아몬드는 동일한 크기와 품질로 선별되어 끊김 없는 빛의 흐름을 만들어냅니다.',
    specs: {
      carat: '8.5ct Total',
      cut: 'Round Brilliant',
      metal: 'Platinum',
      stones: '42 Diamonds',
    },
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    ],
    features: [
      'GIA 인증 다이아몬드',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '안전 잠금 장치',
    ],
  },
  {
    id: 5,
    name: 'Nuit Étoilée Ring',
    collection: 'Nuit Étoilée',
    category: 'Ring',
    price: '₩68,000,000',
    priceValue: 68000000,
    description: '밤하늘의 별빛을 담은 칵테일 링. 중앙의 사파이어를 다이아몬드가 둘러싸고 있습니다.',
    longDescription: '"별이 빛나는 밤"이라는 뜻의 Nuit Étoilée 링은 5.2캐럿의 로얄 블루 사파이어를 중심으로 2.8캐럿의 다이아몬드가 별빛처럼 둘러싸고 있습니다. 18K 화이트 골드 세팅이 사파이어의 깊은 블루를 더욱 돋보이게 합니다.',
    specs: {
      carat: '5.2ct Sapphire',
      cut: 'Cushion Cut',
      metal: '18K White Gold',
      stones: '2.8ct Diamonds',
    },
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    ],
    features: [
      'GIA 인증 사파이어',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '맞춤 사이즈 제작',
    ],
  },
  {
    id: 6,
    name: 'Belle Époque',
    collection: 'Héritage',
    category: 'Ring',
    price: '₩78,000,000',
    priceValue: 78000000,
    description: '아르누보 시대의 우아함을 재현한 에메랄드 컷 다이아몬드 링.',
    longDescription: 'Belle Époque는 아름다운 시대라는 의미로, 19세기 말 유럽의 화려하고 우아한 시대를 기념합니다. 4캐럿 에메랄드 컷 다이아몬드의 기하학적 아름다움과 플래티넘의 차가운 광택이 완벽한 조화를 이룹니다. FL(Flawless) 클래리티로 내부에 어떠한 결함도 없는 최상급 다이아몬드입니다.',
    specs: {
      carat: '4.0ct',
      cut: 'Emerald Cut',
      metal: 'Platinum',
      color: 'D',
      clarity: 'FL',
    },
    images: [
      'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    ],
    features: [
      'GIA 인증 FL 클래리티',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '아틀리에 방문 제작',
    ],
  },
  {
    id: 7,
    name: 'Rivière de Diamants',
    collection: 'Lumière',
    category: 'Necklace',
    price: '₩52,000,000',
    priceValue: 52000000,
    description: '다이아몬드 강물이라는 이름처럼, 빛이 흐르는 듯한 목걸이.',
    longDescription: 'Rivière de Diamants는 "다이아몬드의 강"이라는 뜻으로, 총 3.5캐럿의 라운드 브릴리언트 컷 다이아몬드가 물결처럼 흐르는 디자인입니다. 18K 화이트 골드 체인에 그래주얼 세팅으로 다이아몬드가 점점 커지며 중앙에서 최대 크기에 도달하여 시선을 사로잡습니다.',
    specs: {
      carat: '3.5ct Total',
      cut: 'Round Brilliant',
      metal: '18K White Gold',
      color: 'E',
      clarity: 'VVS1',
    },
    images: [
      'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    ],
    features: [
      'GIA 인증 다이아몬드',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '길이 조절 가능',
    ],
  },
  {
    id: 8,
    name: 'Éclat du Soir',
    collection: 'Nuit Étoilée',
    category: 'Earrings',
    price: '₩38,900,000',
    priceValue: 38900000,
    description: '저녁 빛의 광채를 담은 페어 컷 다이아몬드 이어링.',
    longDescription: '"저녁의 빛"이라는 이름의 Éclat du Soir 이어링은 석양의 따뜻한 빛을 담은 페어 컷 다이아몬드가 18K 로즈 골드에 세팅되어 있습니다. 총 2.2캐럿의 다이아몬드가 움직일 때마다 다양한 각도에서 빛을 반사하여 황홀한 아름다움을 선사합니다.',
    specs: {
      carat: '2.2ct Total',
      cut: 'Pear Cut',
      metal: '18K Rose Gold',
      color: 'F',
      clarity: 'VS2',
    },
    images: [
      'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80',
    ],
    features: [
      'GIA 인증 다이아몬드',
      '블록체인 원산지 인증서',
      '평생 무료 클리닝 서비스',
      '전용 보관 케이스',
    ],
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showAR, setShowAR] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const id = parseInt(params.id as string);
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
    setIsLoaded(true);
  }, [params.id]);

  if (!product) {
    return (
      <main className="min-h-screen bg-[var(--background)]">
        <Navigation />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <div className="loading-diamond mx-auto mb-4" />
            <p className="text-[var(--foreground-muted)]">제품을 찾을 수 없습니다.</p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Navigation />

      {/* AR Modal */}
      {showAR && (
        <ARTryOn 
          product={product}
          onClose={() => setShowAR(false)}
        />
      )}

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-[var(--foreground-muted)]">
          <button onClick={() => router.push('/')} className="hover:text-[var(--gold-primary)] transition-colors">
            Home
          </button>
          <span>/</span>
          <button onClick={() => router.push('/collections')} className="hover:text-[var(--gold-primary)] transition-colors">
            Collections
          </button>
          <span>/</span>
          <span className="text-[var(--gold-primary)]">{product.name}</span>
        </div>
      </div>

      {/* Product Content */}
      <section className="py-8 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div className={`space-y-4 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            {/* Main Image */}
            <div className="aspect-square bg-[var(--background-secondary)] rounded-sm overflow-hidden relative group">
              <img 
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Zoom hint */}
              <div className="absolute bottom-4 right-4 glass px-3 py-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-[var(--foreground-muted)]">Click to zoom</span>
              </div>
            </div>

            {/* Thumbnail images */}
            <div className="flex gap-3">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-sm overflow-hidden transition-all ${
                    selectedImage === index 
                      ? 'ring-2 ring-[var(--gold-primary)]' 
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={img}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className={`transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            {/* Collection & Category */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-[10px] tracking-[0.2em] uppercase border border-[var(--gold-primary)]/30 text-[var(--gold-primary)]">
                {product.collection}
              </span>
              <span className="text-[10px] tracking-[0.15em] uppercase text-[var(--foreground-muted)]">
                {product.category}
              </span>
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl md:text-5xl tracking-wider mb-6">
              {product.name}
            </h1>

            {/* Price */}
            <p className="font-display text-3xl text-gold-gradient mb-8">
              {product.price}
            </p>

            {/* Description */}
            <p className="text-[var(--foreground-muted)] leading-relaxed mb-8">
              {product.longDescription}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="p-4 bg-[var(--background-secondary)] rounded-sm">
                  <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">
                    {key}
                  </p>
                  <p className="text-sm">{value}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="mb-8 p-6 border border-[var(--gold-primary)]/10 rounded-sm">
              <h3 className="font-display text-sm tracking-[0.2em] uppercase text-[var(--gold-primary)] mb-4">
                Included Services
              </h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-[var(--foreground-muted)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button className="w-full relative group overflow-hidden py-5">
                <span className="absolute inset-0 bg-[var(--gold-primary)]" />
                <span className="absolute inset-0 bg-gradient-to-r from-[var(--gold-light)] to-[var(--gold-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative font-display text-sm tracking-[0.2em] uppercase text-[var(--background)]">
                  장바구니에 담기
                </span>
              </button>

              <button 
                onClick={() => setShowAR(true)}
                className="w-full py-5 border border-[var(--gold-primary)]/50 font-display text-sm tracking-[0.2em] uppercase text-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/10 transition-all flex items-center justify-center gap-3"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
                AR로 착용해보기
              </button>

              <div className="flex gap-4">
                <button className="flex-1 py-4 border border-[var(--gold-primary)]/30 font-display text-xs tracking-[0.15em] uppercase text-[var(--foreground-muted)] hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)]/50 transition-all flex items-center justify-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  위시리스트
                </button>
                <button className="flex-1 py-4 border border-[var(--gold-primary)]/30 font-display text-xs tracking-[0.15em] uppercase text-[var(--foreground-muted)] hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)]/50 transition-all flex items-center justify-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                  공유하기
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-8 pt-8 border-t border-[var(--gold-primary)]/10">
              <div className="flex items-center gap-6 text-xs text-[var(--foreground-muted)]">
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>GIA 인증</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>안전 결제</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                  <span>무료 배송</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="glass p-8 md:p-12 rounded-sm text-center">
          <h3 className="font-display text-2xl tracking-wider mb-4">
            전문가 상담이 필요하신가요?
          </h3>
          <p className="text-[var(--foreground-muted)] mb-6 max-w-xl mx-auto">
            주얼리 전문가와 1:1 화상 상담으로 제품에 대한 자세한 안내를 받으세요.
          </p>
          <button className="px-8 py-4 border border-[var(--gold-primary)] font-display text-sm tracking-[0.2em] uppercase text-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/10 transition-all">
            상담 예약하기
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}

