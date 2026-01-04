'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import for Three.js component to avoid SSR issues
const DiamondRing = dynamic(() => import('../3d/DiamondRing'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="loading-diamond" />
    </div>
  ),
});

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsLoaded(true);
    
    // Ensure video plays
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked, that's okay
      });
    }
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
          style={{ 
            filter: 'brightness(0.4) saturate(1.2)',
          }}
        >
          <source src="/videos/grok-video-6fa89693-f2d8-4d49-be8c-dab41dcb33bd.mp4" type="video/mp4" />
        </video>
        
        {/* Gradient overlay on video */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-[var(--background)]/50" />
      </div>

      {/* Fallback background gradient (shown while video loads) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--midnight)] via-[var(--background)] to-[var(--background)] -z-10" />
      
      {/* Subtle pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, var(--gold-primary) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Ambient glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--gold-primary)] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--gold-rose)] rounded-full blur-[120px] opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-32">
          {/* Left content */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="space-y-4">
              <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase">
                New Collection 2026
              </p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-wide">
                <span className="block">Eternal</span>
                <span className="block text-gold-gradient">Brilliance</span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-[var(--foreground-muted)] max-w-md leading-relaxed">
              세계 최고의 다이아몬드와 수 세대에 걸쳐 전해져 온 장인정신이 만나 
              탄생한 영원한 아름다움을 경험하세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-luxury">
                컬렉션 보기
              </button>
              <button className="group flex items-center gap-3 text-[var(--foreground-muted)] hover:text-[var(--gold-primary)] transition-colors py-4">
                <span className="w-12 h-12 rounded-full border border-current flex items-center justify-center group-hover:bg-[var(--gold-primary)] group-hover:border-[var(--gold-primary)] transition-all">
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    className="group-hover:text-[var(--background)] ml-0.5"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </span>
                <span className="font-display text-xs tracking-[0.2em] uppercase">
                  브랜드 영상 보기
                </span>
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-12 pt-8 border-t border-[var(--gold-primary)]/20">
              <div>
                <p className="font-display text-3xl text-gold-gradient">150+</p>
                <p className="text-sm text-[var(--foreground-muted)] mt-1">Years of Heritage</p>
              </div>
              <div>
                <p className="font-display text-3xl text-gold-gradient">GIA</p>
                <p className="text-sm text-[var(--foreground-muted)] mt-1">Certified Diamonds</p>
              </div>
              <div>
                <p className="font-display text-3xl text-gold-gradient">100%</p>
                <p className="text-sm text-[var(--foreground-muted)] mt-1">Handcrafted</p>
              </div>
            </div>
          </div>

          {/* Right - 3D Diamond Ring */}
          <div className={`relative h-[500px] lg:h-[700px] transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <DiamondRing />
            
            {/* Floating labels */}
            <div className="absolute top-1/4 right-0 lg:right-[-20px] glass px-4 py-2 rounded animate-float">
              <p className="font-display text-xs tracking-wider text-[var(--gold-primary)]">
                2.5 CARAT
              </p>
              <p className="text-[10px] text-[var(--foreground-muted)]">
                Round Brilliant Cut
              </p>
            </div>
            
            <div className="absolute bottom-1/3 left-0 lg:left-[-20px] glass px-4 py-2 rounded animate-float" style={{ animationDelay: '1s' }}>
              <p className="font-display text-xs tracking-wider text-[var(--gold-primary)]">
                18K GOLD
              </p>
              <p className="text-[10px] text-[var(--foreground-muted)]">
                Handcrafted Setting
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] font-display tracking-[0.3em] text-[var(--foreground-muted)]">
          SCROLL
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
