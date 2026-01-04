'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const services = [
  {
    id: 1,
    title: '버츄얼 쇼룸',
    subtitle: 'Virtual Showroom',
    description: '3D 공간에서 컬렉션을 탐색하고 마치 부티크에 있는 듯한 몰입형 경험을 즐기세요.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    href: '/showroom',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  },
  {
    id: 2,
    title: '커스터마이징',
    subtitle: 'Bespoke Atelier',
    description: '다이아몬드, 금속, 세팅까지 직접 선택하여 세상에 하나뿐인 주얼리를 디자인하세요.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    href: '/customize',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80',
  },
  {
    id: 3,
    title: 'AR 착용 체험',
    subtitle: 'Try On Experience',
    description: '카메라를 통해 실시간으로 주얼리를 가상 착용해보고 완벽한 선택을 하세요.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    href: '/ar-try-on',
    image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800&q=80',
  },
  {
    id: 4,
    title: '전문가 상담',
    subtitle: 'Expert Consultation',
    description: '주얼리 전문가와 1:1 화상 상담으로 완벽한 선택을 도와드립니다.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    href: '/consultation',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);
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
      className="relative py-32 bg-[var(--background-secondary)] overflow-hidden"
    >
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
            Premium Services
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-6">
            디지털 <span className="text-gold-gradient">아틀리에</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            최첨단 기술로 구현된 프리미엄 쇼핑 경험을 제공합니다.<br />
            온라인에서도 부티크의 품격을 느껴보세요.
          </p>
          <div className="divider-gold w-24 mx-auto mt-8" />
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Link
              key={service.id}
              href={service.href}
              className={`group relative overflow-hidden rounded-sm transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Background image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/80 to-[var(--background)]/60 group-hover:from-[var(--background)]/95 transition-all duration-500" />
              
              {/* Content */}
              <div className="relative z-10 p-8 md:p-12 min-h-[300px] flex flex-col justify-between">
                <div>
                  {/* Icon */}
                  <div className="text-[var(--gold-primary)] mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  
                  {/* Title */}
                  <p className="text-xs text-[var(--gold-primary)] tracking-[0.3em] uppercase mb-2">
                    {service.subtitle}
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl tracking-wider mb-4 group-hover:text-gold-gradient transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[var(--foreground-muted)] leading-relaxed max-w-md">
                    {service.description}
                  </p>
                </div>

                {/* CTA */}
                <div className="flex items-center gap-3 mt-6 text-[var(--gold-primary)]">
                  <span className="font-display text-xs tracking-[0.2em] uppercase">
                    경험하기
                  </span>
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="transform group-hover:translate-x-2 transition-transform duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Border accent */}
              <div className="absolute inset-0 border border-[var(--gold-primary)]/0 group-hover:border-[var(--gold-primary)]/30 transition-all duration-500 pointer-events-none" />
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 right-0 w-full h-full border-t border-r border-[var(--gold-primary)]/50" />
              </div>
              <div className="absolute bottom-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 w-full h-full border-b border-l border-[var(--gold-primary)]/50" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-20 text-center transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="glass p-8 md:p-12 rounded-sm">
            <h3 className="font-display text-2xl md:text-3xl tracking-wider mb-4">
              부티크 예약
            </h3>
            <p className="text-[var(--foreground-muted)] mb-8 max-w-xl mx-auto">
              청담동 플래그십 스토어에서 프라이빗 컨설팅을 경험하세요.
              전문 스타일리스트가 당신만을 위한 시간을 준비합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="btn-luxury">
                방문 예약하기
              </Link>
              <Link 
                href="/contact" 
                className="group flex items-center justify-center gap-3 py-4 px-6 text-[var(--foreground-muted)] hover:text-[var(--gold-primary)] transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="font-display text-xs tracking-[0.2em] uppercase">
                  +82 2 1234 5678
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 -left-24 w-48 h-48 border border-[var(--gold-primary)]/10 rounded-full" />
      <div className="absolute bottom-1/4 -right-24 w-64 h-64 border border-[var(--gold-primary)]/10 rounded-full" />
    </section>
  );
}


