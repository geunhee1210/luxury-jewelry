'use client';

import { useEffect, useRef, useState } from 'react';

const craftsmanshipSteps = [
  {
    number: '01',
    title: 'Selection',
    description: '세계 각지에서 엄선된 최상급 원석만을 선별합니다.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Design',
    description: '150년의 역사가 담긴 디자인 철학으로 영감을 현실로.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Crafting',
    description: '마스터 장인의 손끝에서 탄생하는 완벽한 세공.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Perfection',
    description: '최종 검수까지 200개의 품질 체크 포인트를 통과합니다.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function BrandStory() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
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
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/95 to-[var(--background)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className={`grid lg:grid-cols-2 gap-16 items-center mb-24 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="space-y-6">
            <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase">
              Our Heritage
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-wide">
              150년의 <br />
              <span className="text-gold-gradient">장인정신</span>
            </h2>
            <div className="divider-gold w-24" />
          </div>
          
          <div className="space-y-6">
            <p className="text-xl text-[var(--foreground-muted)] leading-relaxed">
              1876년 파리에서 시작된 메종 루미에르는 세대를 이어온 장인정신과 
              혁신적인 디자인 철학으로 세계 최고의 주얼리 하우스로 자리매김했습니다.
            </p>
            <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
              모든 작품에는 우리의 역사와 헌신, 그리고 아름다움에 대한 
              끊임없는 추구가 담겨 있습니다.
            </p>
          </div>
        </div>

        {/* Craftsmanship process */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {craftsmanshipSteps.map((step, index) => (
            <div
              key={step.number}
              className={`group relative p-8 bg-[var(--background-secondary)]/50 backdrop-blur-sm border border-[var(--gold-primary)]/10 rounded-sm transition-all duration-700 hover:border-[var(--gold-primary)]/50 cursor-pointer ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
              onMouseEnter={() => setActiveStep(index)}
            >
              {/* Number */}
              <span className="absolute top-4 right-4 font-display text-4xl text-[var(--gold-primary)]/20 group-hover:text-[var(--gold-primary)]/40 transition-colors">
                {step.number}
              </span>
              
              {/* Icon */}
              <div className="text-[var(--gold-primary)] mb-6 group-hover:scale-110 transition-transform duration-300">
                {step.icon}
              </div>
              
              {/* Content */}
              <h3 className="font-display text-xl tracking-wider mb-3 group-hover:text-gold-gradient transition-all duration-300">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                {step.description}
              </p>

              {/* Bottom line indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--gold-primary)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>

        {/* Quote section */}
        <div className={`mt-24 text-center transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="max-w-3xl mx-auto">
            <svg 
              className="w-12 h-12 mx-auto mb-6 text-[var(--gold-primary)]/30" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="font-serif text-2xl md:text-3xl italic text-[var(--foreground)] leading-relaxed mb-6">
              "진정한 럭셔리는 시간이 지나도 변하지 않는 가치, 
              바로 그 순간의 아름다움을 영원히 간직하는 것입니다."
            </blockquote>
            <cite className="not-italic">
              <span className="font-display text-sm tracking-[0.3em] text-[var(--gold-primary)]">
                PIERRE LUMIÈRE
              </span>
              <span className="block text-xs text-[var(--foreground-muted)] mt-1">
                Founder, 1876
              </span>
            </cite>
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-[var(--gold-primary)]/20 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {[
            { value: '150+', label: 'Years of Excellence' },
            { value: '12', label: 'Global Boutiques' },
            { value: '500+', label: 'Master Artisans' },
            { value: '∞', label: 'Moments of Joy' },
          ].map((stat, index) => (
            <div 
              key={stat.label} 
              className="text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="font-display text-4xl md:text-5xl text-gold-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-[var(--foreground-muted)] tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative diamond shapes */}
      <div className="absolute top-1/4 left-0 w-32 h-32 bg-[var(--gold-primary)] opacity-5 transform rotate-45" />
      <div className="absolute bottom-1/4 right-0 w-24 h-24 bg-[var(--gold-primary)] opacity-5 transform rotate-45" />
    </section>
  );
}


