'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

const ProductViewer3D = dynamic(() => import('@/components/3d/ProductViewer3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="loading-diamond" />
    </div>
  ),
});

const ProductDetailViewer = dynamic(() => import('@/components/3d/ProductDetailViewer'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="text-[var(--gold-primary)] font-display text-lg tracking-wider">Loading 3D Viewer...</div>
    </div>
  ),
});

const collections = [
  { id: 'all', name: '전체', count: 24 },
  { id: 'eternite', name: 'Éternité', count: 8 },
  { id: 'lumiere', name: 'Lumière', count: 6 },
  { id: 'heritage', name: 'Héritage', count: 5 },
  { id: 'nuit', name: 'Nuit Étoilée', count: 5 },
];

type ModelConfig = {
  metalColor: 'platinum' | 'white-gold' | 'yellow-gold' | 'rose-gold';
  gemType: 'diamond' | 'sapphire' | 'emerald' | 'ruby' | 'aquamarine' | 'amethyst' | 'pearl';
  gemColor?: string;
  chainStyle?: 'delicate' | 'cable' | 'box' | 'rope' | 'snake';
  settingStyle?: 'solitaire' | 'halo' | 'pave' | 'cluster' | 'bezel';
};

const products = [
  {
    id: 1,
    name: 'Étoile Solitaire',
    collection: 'eternite',
    category: 'Ring',
    price: 45000000,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
    specs: { carat: '2.5ct', cut: 'Round Brilliant', metal: '18K White Gold', color: 'D', clarity: 'VVS1' },
    description: '완벽한 라운드 브릴리언트 컷 다이아몬드가 18K 화이트 골드에 세팅된 클래식 솔리테어 링.',
    isNew: true,
    isBestseller: true,
    modelConfig: {
      metalColor: 'rose-gold' as const,
      gemType: 'diamond' as const,
      settingStyle: 'solitaire' as const,
    },
  },
  {
    id: 2,
    name: 'Cascade de Lumière',
    collection: 'lumiere',
    category: 'Necklace',
    price: 28500000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
    specs: { carat: '1.8ct', cut: 'Marquise', metal: '18K Rose Gold', color: 'E', clarity: 'VS1' },
    description: '물처럼 흐르는 듯한 다이아몬드 네크리스. 터콰이즈 보석이 빛의 폭포를 연출합니다.',
    isNew: false,
    isBestseller: true,
    modelConfig: {
      metalColor: 'yellow-gold' as const,
      gemType: 'aquamarine' as const,
      gemColor: '#40E0D0',
      chainStyle: 'delicate' as const,
      settingStyle: 'bezel' as const,
    },
  },
  {
    id: 3,
    name: 'Halo Impérial',
    collection: 'heritage',
    category: 'Ring',
    price: 62000000,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&q=80',
    specs: { carat: '3.2ct', cut: 'Cushion', metal: 'Platinum', color: 'D', clarity: 'IF' },
    description: '제국의 영광을 담은 헤일로 세팅 링. 쿠션 컷 다이아몬드가 눈부시게 빛납니다.',
    isNew: true,
    isBestseller: false,
    modelConfig: {
      metalColor: 'platinum' as const,
      gemType: 'diamond' as const,
      settingStyle: 'halo' as const,
    },
  },
  {
    id: 4,
    name: 'Couronne Éternelle',
    collection: 'eternite',
    category: 'Ring',
    price: 35800000,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
    specs: { carat: '2.0ct', cut: 'Princess', metal: '18K Yellow Gold', color: 'F', clarity: 'VVS2' },
    description: '영원한 왕관, 프린세스 컷 다이아몬드가 18K 옐로우 골드에 세팅된 클래식한 아름다움.',
    isNew: false,
    isBestseller: false,
    modelConfig: {
      metalColor: 'yellow-gold' as const,
      gemType: 'diamond' as const,
      settingStyle: 'solitaire' as const,
    },
  },
  {
    id: 5,
    name: 'Nuit de Paris',
    collection: 'nuit',
    category: 'Ring',
    price: 48500000,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80',
    specs: { carat: '2.8ct', cut: 'Oval', metal: '18K White Gold', color: 'E', clarity: 'VS1' },
    description: '파리의 밤을 담은 오발 컷 사파이어 링. 로맨틱한 파리의 야경을 손끝에.',
    isNew: true,
    isBestseller: false,
    modelConfig: {
      metalColor: 'white-gold' as const,
      gemType: 'sapphire' as const,
      gemColor: '#0F52BA',
      settingStyle: 'halo' as const,
    },
  },
  {
    id: 6,
    name: 'Belle Époque',
    collection: 'heritage',
    category: 'Ring',
    price: 78000000,
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=600&q=80',
    specs: { carat: '4.0ct', cut: 'Emerald', metal: 'Platinum', color: 'D', clarity: 'FL' },
    description: '아름다운 시대, 벨 에포크를 기념하는 루비 링. 로즈 골드의 따뜻한 빛깔.',
    isNew: false,
    isBestseller: true,
    modelConfig: {
      metalColor: 'rose-gold' as const,
      gemType: 'ruby' as const,
      gemColor: '#E0115F',
      settingStyle: 'halo' as const,
    },
  },
  {
    id: 7,
    name: 'Rivière de Diamants',
    collection: 'lumiere',
    category: 'Necklace',
    price: 52000000,
    image: 'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=600&q=80',
    specs: { carat: '3.5ct Total', cut: 'Round', metal: '18K White Gold', color: 'E', clarity: 'VVS1' },
    description: '다이아몬드 강물처럼 흐르는 우아한 네크리스. 섬세한 다이아몬드가 목선을 따라 흐릅니다.',
    isNew: true,
    isBestseller: false,
    modelConfig: {
      metalColor: 'white-gold' as const,
      gemType: 'diamond' as const,
      chainStyle: 'cable' as const,
      settingStyle: 'bezel' as const,
    },
  },
  {
    id: 8,
    name: 'Éclat du Soir',
    collection: 'nuit',
    category: 'Earrings',
    price: 38900000,
    image: 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=600&q=80',
    specs: { carat: '2.2ct', cut: 'Pear', metal: '18K Rose Gold', color: 'F', clarity: 'VS2' },
    description: '저녁 노을의 찬란함을 담은 아메시스트 이어링. 특별한 저녁을 위한 완벽한 선택.',
    isNew: false,
    isBestseller: false,
    modelConfig: {
      metalColor: 'rose-gold' as const,
      gemType: 'amethyst' as const,
      gemColor: '#9966CC',
      settingStyle: 'cluster' as const,
    },
  },
];

const sortOptions = [
  { id: 'featured', name: '추천순' },
  { id: 'price-asc', name: '가격 낮은순' },
  { id: 'price-desc', name: '가격 높은순' },
  { id: 'newest', name: '최신순' },
];

export default function CollectionsPage() {
  const [activeCollection, setActiveCollection] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoaded, setIsLoaded] = useState(false);
  const [show3DViewer, setShow3DViewer] = useState(false);
  const [viewer3DProduct, setViewer3DProduct] = useState<typeof products[0] | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleView3D = (product: typeof products[0]) => {
    setViewer3DProduct(product);
    setShow3DViewer(true);
  };

  const formatCollectionName = (collection: string) => {
    const collectionNames: Record<string, string> = {
      'eternite': 'Éternité',
      'lumiere': 'Lumière',
      'heritage': 'Héritage',
      'nuit': 'Nuit Étoilée',
    };
    return collectionNames[collection] || collection;
  };

  const filteredProducts = products
    .filter(p => activeCollection === 'all' || p.collection === activeCollection)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'newest': return b.isNew ? 1 : -1;
        default: return b.isBestseller ? 1 : -1;
      }
    });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero banner */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/80 via-[var(--background)]/60 to-[var(--background)]" />
        
        <div className={`relative z-10 text-center transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
            Our Collections
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wide">
            Timeless <span className="text-gold-gradient">Treasures</span>
          </h1>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--gold-primary)]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            {/* Collection tabs */}
            <div className="flex flex-wrap gap-4">
              {collections.map((col) => (
                <button
                  key={col.id}
                  onClick={() => setActiveCollection(col.id)}
                  className={`font-display text-sm tracking-[0.15em] uppercase pb-2 border-b-2 transition-all ${
                    activeCollection === col.id
                      ? 'text-[var(--gold-primary)] border-[var(--gold-primary)]'
                      : 'text-[var(--foreground-muted)] border-transparent hover:text-[var(--foreground)]'
                  }`}
                >
                  {col.name}
                  <span className="ml-2 text-xs opacity-50">({col.count})</span>
                </button>
              ))}
            </div>

            {/* Sort and view options */}
            <div className="flex items-center gap-6">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border border-[var(--gold-primary)]/30 text-sm px-4 py-2 focus:border-[var(--gold-primary)] focus:outline-none cursor-pointer"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id} className="bg-[var(--background)]">
                    {option.name}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${
                    viewMode === 'grid' ? 'text-[var(--gold-primary)]' : 'text-[var(--foreground-muted)]'
                  }`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${
                    viewMode === 'list' ? 'text-[var(--gold-primary)]' : 'text-[var(--foreground-muted)]'
                  }`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="4" width="18" height="4" />
                    <rect x="3" y="10" width="18" height="4" />
                    <rect x="3" y="16" width="18" height="4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`group relative transition-all duration-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                } ${viewMode === 'list' ? 'flex gap-8' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Product image */}
                <div 
                  className={`relative overflow-hidden bg-[var(--background-secondary)] ${
                    viewMode === 'list' ? 'w-64 aspect-square flex-shrink-0' : 'aspect-square mb-4'
                  }`}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 via-transparent to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="bg-[var(--gold-primary)] text-[var(--background)] text-[10px] font-display tracking-[0.2em] px-3 py-1 uppercase">
                        New
                      </span>
                    )}
                    {product.isBestseller && (
                      <span className="bg-[var(--foreground)] text-[var(--background)] text-[10px] font-display tracking-[0.2em] px-3 py-1 uppercase">
                        Bestseller
                      </span>
                    )}
                  </div>

                  {/* Quick actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-10 h-10 bg-[var(--background)]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="w-10 h-10 bg-[var(--background)]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      </svg>
                    </button>
                  </div>

                  {/* View details button */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex gap-2">
                    <Link 
                      href={`/product/${product.id}`}
                      className="flex-1 py-3 bg-[var(--background)]/90 backdrop-blur-sm border border-[var(--gold-primary)]/50 text-[var(--gold-primary)] font-display text-xs tracking-[0.2em] uppercase text-center hover:bg-[var(--gold-primary)] hover:text-[var(--background)] transition-all"
                    >
                      자세히 보기
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleView3D(product);
                      }}
                      className="flex-1 py-3 bg-[var(--gold-primary)] text-[var(--background)] font-display text-xs tracking-[0.2em] uppercase text-center hover:bg-[var(--gold-primary)]/80 transition-all flex items-center justify-center gap-2"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                        <path d="M2 17l10 5 10-5"/>
                        <path d="M2 12l10 5 10-5"/>
                      </svg>
                      3D로 보기
                    </button>
                  </div>
                </div>

                {/* Product info */}
                <div className={`${viewMode === 'list' ? 'flex-1 flex flex-col justify-center' : ''}`}>
                  <p className="text-xs text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-1">
                    {collections.find(c => c.id === product.collection)?.name}
                  </p>
                  <h3 className="font-display text-lg tracking-wider mb-2 group-hover:text-gold-gradient transition-all">
                    {product.name}
                  </h3>
                  
                  {viewMode === 'list' && (
                    <div className="text-sm text-[var(--foreground-muted)] mb-4 space-y-1">
                      <p>{product.specs.carat} · {product.specs.cut}</p>
                      <p>{product.specs.metal}</p>
                      <p>Color: {product.specs.color} · Clarity: {product.specs.clarity}</p>
                    </div>
                  )}
                  
                  <p className="font-display text-xl text-[var(--gold-primary)]">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Viewer Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--background)]/95 backdrop-blur-md">
          <div className="relative w-full max-w-4xl h-[80vh] mx-4">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-[var(--background-secondary)] rounded-full flex items-center justify-center text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
            
            <div className="grid lg:grid-cols-2 h-full gap-8">
              {/* 3D Viewer */}
              <div className="h-full bg-[var(--background-secondary)] rounded-sm overflow-hidden">
                <ProductViewer3D />
              </div>
              
              {/* Product details */}
              <div className="flex flex-col justify-center space-y-6 p-8">
                <div>
                  <p className="text-xs text-[var(--gold-primary)] tracking-[0.3em] uppercase mb-2">
                    {collections.find(c => c.id === selectedProduct.collection)?.name}
                  </p>
                  <h2 className="font-display text-3xl tracking-wider mb-4">
                    {selectedProduct.name}
                  </h2>
                  <p className="font-display text-2xl text-gold-gradient">
                    {formatPrice(selectedProduct.price)}
                  </p>
                </div>
                
                <div className="divider-gold" />
                
                <div className="space-y-4">
                  <h4 className="font-display text-sm tracking-[0.2em] uppercase text-[var(--gold-primary)]">
                    Specifications
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[var(--foreground-muted)]">Carat Weight</p>
                      <p>{selectedProduct.specs.carat}</p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-muted)]">Cut</p>
                      <p>{selectedProduct.specs.cut}</p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-muted)]">Metal</p>
                      <p>{selectedProduct.specs.metal}</p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-muted)]">Color</p>
                      <p>{selectedProduct.specs.color}</p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-muted)]">Clarity</p>
                      <p>{selectedProduct.specs.clarity}</p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-muted)]">Certificate</p>
                      <p>GIA</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button className="btn-luxury flex-1">
                    장바구니 담기
                  </button>
                  <button className="w-14 h-14 border border-[var(--gold-primary)]/50 flex items-center justify-center text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-[var(--background)] transition-all">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />

      {/* 3D Detail Viewer Modal */}
      {show3DViewer && viewer3DProduct && (
        <ProductDetailViewer
          product={{
            id: viewer3DProduct.id,
            name: viewer3DProduct.name,
            collection: formatCollectionName(viewer3DProduct.collection),
            category: viewer3DProduct.category,
            price: `₩${viewer3DProduct.price.toLocaleString()}`,
            description: viewer3DProduct.description,
            specs: viewer3DProduct.specs,
            image: viewer3DProduct.image,
            modelConfig: viewer3DProduct.modelConfig,
          }}
          onClose={() => {
            setShow3DViewer(false);
            setViewer3DProduct(null);
          }}
        />
      )}
    </main>
  );
}

