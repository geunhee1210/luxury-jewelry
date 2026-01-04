'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const collections = [
  {
    id: 1,
    name: 'Éternité',
    subtitle: 'Engagement Collection',
    description: '영원한 사랑을 약속하는 다이아몬드 프러포즈 컬렉션',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    color: '#D4AF37',
  },
  {
    id: 2,
    name: 'Lumière',
    subtitle: 'Signature Collection',
    description: '빛의 향연, 메종 루미에르의 시그니처 다이아몬드',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    color: '#E5E4E2',
  },
  {
    id: 3,
    name: 'Héritage',
    subtitle: 'High Jewelry Collection',
    description: '세대를 초월한 장인정신이 담긴 하이 주얼리',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    color: '#B76E79',
  },
  {
    id: 4,
    name: 'Nuit Étoilée',
    subtitle: 'Evening Collection',
    description: '밤하늘의 별빛을 담은 이브닝 주얼리',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80',
    color: '#4A5568',
  },
];

export default function CollectionsPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-[var(--background-secondary)]"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className={`text-center space-y-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase">
            Our Collections
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide">
            Timeless <span className="text-gold-gradient">Elegance</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </div>
      </div>

      {/* Collections grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection, index) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.id}`}
              className={`group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${collection.image})` }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Border glow on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  boxShadow: `inset 0 0 0 1px ${collection.color}`,
                }}
              />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p 
                  className="font-display text-xs tracking-[0.3em] uppercase mb-2 transition-colors duration-300"
                  style={{ color: collection.color }}
                >
                  {collection.subtitle}
                </p>
                <h3 className="font-display text-2xl md:text-3xl tracking-wider mb-3 group-hover:text-gold-gradient transition-all duration-300">
                  {collection.name}
                </h3>
                <p className="text-sm text-[var(--foreground-muted)] leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {collection.description}
                </p>
                
                {/* View button */}
                <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <span className="text-xs font-display tracking-[0.2em] uppercase" style={{ color: collection.color }}>
                    Discover
                  </span>
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke={collection.color}
                    strokeWidth="1.5"
                    className="transform group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Corner accent */}
              <div 
                className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, transparent 50%, ${collection.color}20 50%)`,
                }}
              />
            </Link>
          ))}
        </div>
      </div>

      {/* View all button */}
      <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <Link href="/collections" className="btn-luxury inline-block">
          모든 컬렉션 보기
        </Link>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[var(--gold-primary)]/10 rounded-full" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-[var(--gold-primary)]/10 rounded-full" />
    </section>
  );
}


