'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

const timeline = [
  {
    year: '1876',
    title: '메종 루미에르 설립',
    description: '피에르 루미에르가 파리 방돔 광장에 첫 번째 아틀리에를 열었습니다.',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80',
  },
  {
    year: '1895',
    title: '왕실 공식 주얼러 선정',
    description: '유럽 왕실의 공식 주얼러로 선정되어 왕관과 티아라를 제작했습니다.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
  },
  {
    year: '1925',
    title: '아르데코 혁명',
    description: '파리 만국박람회에서 아르데코 스타일의 혁신적인 컬렉션을 선보였습니다.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
  },
  {
    year: '1960',
    title: '할리우드의 선택',
    description: '오드리 헵번, 그레이스 켈리 등 할리우드 스타들이 사랑한 브랜드가 되었습니다.',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80',
  },
  {
    year: '1998',
    title: '아시아 진출',
    description: '서울 청담동에 아시아 첫 플래그십 스토어를 오픈했습니다.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
  },
  {
    year: '2024',
    title: '디지털 아틀리에',
    description: '혁신적인 온라인 경험과 AR 기술을 도입한 디지털 아틀리에를 런칭했습니다.',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80',
  },
];

const values = [
  {
    title: '장인정신',
    subtitle: 'Craftsmanship',
    description: '5대에 걸쳐 전수된 기술과 200시간 이상의 수작업으로 완성되는 예술',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: '윤리적 소싱',
    subtitle: 'Ethical Sourcing',
    description: '킴벌리 프로세스 인증과 책임감 있는 채굴로 조달되는 다이아몬드',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: '혁신',
    subtitle: 'Innovation',
    description: '전통을 존중하면서도 끊임없이 새로운 기술과 디자인을 탐구',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    title: '영원함',
    subtitle: 'Timelessness',
    description: '세대를 넘어 전해지는 가치, 영원한 아름다움의 추구',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

export default function HeritagePage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeYear, setActiveYear] = useState(0);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/80 via-[var(--background)]/60 to-[var(--background)]" />
        
        <div className={`relative z-10 text-center transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
            Since 1876
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wide">
            Our <span className="text-gold-gradient">Heritage</span>
          </h1>
          <p className="text-[var(--foreground-muted)] mt-6 max-w-xl mx-auto text-lg">
            150년의 역사가 담긴 장인정신과 예술적 영감의 이야기
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-[var(--background-secondary)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-6">
                빛의 <span className="text-gold-gradient">유산</span>
              </h2>
              <div className="space-y-4 text-[var(--foreground-muted)] leading-relaxed">
                <p>
                  1876년, 젊은 금세공사 피에르 루미에르는 파리의 작은 공방에서 
                  첫 번째 다이아몬드 반지를 세공했습니다. "빛을 담는다"는 철학으로 
                  시작된 그의 여정은 오늘날 세계적인 주얼리 하우스로 성장했습니다.
                </p>
                <p>
                  메종 루미에르는 5대에 걸쳐 전수된 장인정신과 혁신적인 디자인으로 
                  왕실과 셀러브리티, 그리고 특별한 순간을 기념하는 모든 이들에게 
                  사랑받아 왔습니다.
                </p>
                <p>
                  오늘날에도 우리는 창립자의 비전을 이어받아, 각각의 주얼리에 
                  영혼과 이야기를 담아 세상에 단 하나뿐인 작품을 만들어가고 있습니다.
                </p>
              </div>
            </div>
            
            <div className={`relative transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/5] bg-[var(--background)] rounded-sm overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
                  alt="Heritage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 glass p-6 rounded-sm">
                <p className="font-display text-4xl text-gold-gradient">1876</p>
                <p className="text-sm text-[var(--foreground-muted)]">Established in Paris</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
              Timeline
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              역사의 <span className="text-gold-gradient">순간들</span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--gold-primary)] to-transparent hidden lg:block" />

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <div 
                  key={item.year}
                  className={`grid lg:grid-cols-2 gap-8 items-center ${
                    index % 2 === 0 ? '' : 'lg:direction-rtl'
                  }`}
                >
                  <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:pl-16 lg:order-2'}`}>
                    <p className="font-display text-5xl text-gold-gradient mb-4">{item.year}</p>
                    <h3 className="font-display text-2xl tracking-wider mb-3">{item.title}</h3>
                    <p className="text-[var(--foreground-muted)]">{item.description}</p>
                  </div>
                  
                  <div className={`relative ${index % 2 === 0 ? 'lg:pl-16' : 'lg:pr-16 lg:order-1'}`}>
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[var(--gold-primary)] rounded-full hidden lg:block z-10" />
                    
                    <div className="aspect-video rounded-sm overflow-hidden">
                      <img 
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[var(--background-secondary)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
              Our Values
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              우리의 <span className="text-gold-gradient">가치</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="group p-8 bg-[var(--background)] border border-[var(--gold-primary)]/10 rounded-sm hover:border-[var(--gold-primary)]/50 transition-all duration-500"
              >
                <div className="text-[var(--gold-primary)] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <p className="text-xs text-[var(--gold-primary)] tracking-[0.2em] uppercase mb-2">
                  {value.subtitle}
                </p>
                <h3 className="font-display text-xl tracking-wider mb-3 group-hover:text-gold-gradient transition-all">
                  {value.title}
                </h3>
                <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <svg 
            className="w-16 h-16 mx-auto mb-8 text-[var(--gold-primary)]/30" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="font-serif text-3xl md:text-4xl italic text-[var(--foreground)] leading-relaxed mb-8">
            "다이아몬드는 영원하지만, 그것을 빛나게 하는 것은 
            장인의 손과 마음입니다."
          </blockquote>
          <cite className="not-italic">
            <span className="font-display text-sm tracking-[0.3em] text-[var(--gold-primary)]">
              PIERRE LUMIÈRE
            </span>
            <span className="block text-xs text-[var(--foreground-muted)] mt-1">
              Founder, Maison Lumière
            </span>
          </cite>
        </div>
      </section>

      <Footer />
    </main>
  );
}


