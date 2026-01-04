'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const featuredProducts = [
  {
    id: 1,
    name: 'Étoile Solitaire',
    collection: 'Éternité',
    price: '₩45,000,000',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
    specs: {
      carat: '2.5ct',
      cut: 'Round Brilliant',
      metal: '18K White Gold',
    },
    isNew: true,
  },
  {
    id: 2,
    name: 'Cascade de Lumière',
    collection: 'Lumière',
    price: '₩28,500,000',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
    specs: {
      carat: '1.8ct Total',
      cut: 'Marquise',
      metal: '18K Rose Gold',
    },
    isNew: false,
  },
  {
    id: 3,
    name: 'Halo Impérial',
    collection: 'Héritage',
    price: '₩62,000,000',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&q=80',
    specs: {
      carat: '3.2ct',
      cut: 'Cushion',
      metal: 'Platinum',
    },
    isNew: true,
  },
  {
    id: 4,
    name: 'Couronne Éternelle',
    collection: 'Éternité',
    price: '₩35,800,000',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
    specs: {
      carat: '2.0ct',
      cut: 'Princess',
      metal: '18K Yellow Gold',
    },
    isNew: false,
  },
];

export default function FeaturedProducts() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 bg-[var(--background)]"
    >
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--gold-primary)] rounded-full blur-[300px] opacity-5" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="space-y-4 mb-6 md:mb-0">
            <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase">
              Featured Pieces
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              시그니처 <span className="text-gold-gradient">컬렉션</span>
            </h2>
          </div>
          <Link 
            href="/collections"
            className="group flex items-center gap-3 text-[var(--foreground-muted)] hover:text-[var(--gold-primary)] transition-colors"
          >
            <span className="font-display text-xs tracking-[0.2em] uppercase">
              모든 제품 보기
            </span>
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor"
              strokeWidth="1.5"
              className="transform group-hover:translate-x-1 transition-transform"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className={`group relative transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Product image container */}
              <div className="relative aspect-square overflow-hidden bg-[var(--background-secondary)] mb-4">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${product.image})` }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-60" />
                
                {/* New badge */}
                {product.isNew && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-[var(--gold-primary)] text-[var(--background)] text-[10px] font-display tracking-[0.2em] px-3 py-1 uppercase">
                      New
                    </span>
                  </div>
                )}

                {/* Quick actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 bg-[var(--background)]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 bg-[var(--background)]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>

                {/* View 3D button */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <button className="w-full py-3 bg-[var(--background)]/90 backdrop-blur-sm border border-[var(--gold-primary)]/50 text-[var(--gold-primary)] font-display text-xs tracking-[0.2em] uppercase hover:bg-[var(--gold-primary)] hover:text-[var(--background)] transition-all">
                    3D로 보기
                  </button>
                </div>
              </div>

              {/* Product info */}
              <div className="space-y-2">
                <p className="text-xs text-[var(--gold-primary)] tracking-[0.2em] uppercase">
                  {product.collection}
                </p>
                <h3 className="font-display text-lg tracking-wider group-hover:text-gold-gradient transition-all">
                  {product.name}
                </h3>
                
                {/* Specs - show on hover */}
                <div className={`space-y-1 text-xs text-[var(--foreground-muted)] overflow-hidden transition-all duration-300 ${
                  hoveredId === product.id ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <p>{product.specs.carat} · {product.specs.cut}</p>
                  <p>{product.specs.metal}</p>
                </div>
                
                <p className="font-display text-lg text-[var(--gold-primary)]">
                  {product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Diamond quality guarantee */}
        <div className={`mt-20 p-8 glass rounded-sm transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-[var(--gold-primary)] flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <h4 className="font-display text-lg tracking-wider">GIA 인증 다이아몬드</h4>
                <p className="text-sm text-[var(--foreground-muted)]">모든 다이아몬드는 GIA 감정서와 함께 제공됩니다</p>
              </div>
            </div>
            <div className="flex gap-8">
              {['Cut', 'Color', 'Clarity', 'Carat'].map((c) => (
                <div key={c} className="text-center">
                  <p className="font-display text-2xl text-gold-gradient">{c[0]}</p>
                  <p className="text-xs text-[var(--foreground-muted)]">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

