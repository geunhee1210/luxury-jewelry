'use client';

import { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

const CustomRingViewer = dynamic(() => import('@/components/3d/CustomRingViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="loading-diamond" />
    </div>
  ),
});

// Configuration options
const diamondShapes = [
  { id: 'round', name: 'Round Brilliant', icon: '◯', premium: 0 },
  { id: 'princess', name: 'Princess', icon: '◇', premium: 0 },
  { id: 'cushion', name: 'Cushion', icon: '▢', premium: 5 },
  { id: 'oval', name: 'Oval', icon: '⬭', premium: 5 },
  { id: 'emerald', name: 'Emerald', icon: '▭', premium: 10 },
  { id: 'pear', name: 'Pear', icon: '◊', premium: 10 },
  { id: 'marquise', name: 'Marquise', icon: '◈', premium: 15 },
  { id: 'radiant', name: 'Radiant', icon: '❖', premium: 10 },
];

const caratOptions = [
  { value: 0.5, label: '0.5 ct', price: 5000000 },
  { value: 1.0, label: '1.0 ct', price: 15000000 },
  { value: 1.5, label: '1.5 ct', price: 28000000 },
  { value: 2.0, label: '2.0 ct', price: 45000000 },
  { value: 2.5, label: '2.5 ct', price: 65000000 },
  { value: 3.0, label: '3.0 ct', price: 90000000 },
];

const metalTypes = [
  { id: 'platinum', name: '플래티넘', color: '#E5E4E2', price: 2000000 },
  { id: 'whitegold', name: '18K 화이트 골드', color: '#F5F5F5', price: 1500000 },
  { id: 'yellowgold', name: '18K 옐로우 골드', color: '#D4AF37', price: 1500000 },
  { id: 'rosegold', name: '18K 로즈 골드', color: '#B76E79', price: 1500000 },
];

const settingStyles = [
  { id: 'solitaire', name: '솔리테어', description: '클래식한 싱글 스톤 세팅', price: 0 },
  { id: 'halo', name: '헤일로', description: '센터 스톤 주위에 작은 다이아몬드 장식', price: 3000000 },
  { id: 'pave', name: '파베', description: '밴드에 촘촘히 세팅된 다이아몬드', price: 5000000 },
  { id: 'threestone', name: '쓰리스톤', description: '과거, 현재, 미래를 상징하는 세 개의 스톤', price: 8000000 },
];

const colorGrades = ['D', 'E', 'F', 'G', 'H'];
const clarityGrades = ['FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2'];

export default function CustomizePage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [step, setStep] = useState(1);
  
  // Customization state
  const [config, setConfig] = useState({
    shape: 'round',
    carat: 1.0,
    metal: 'platinum',
    setting: 'solitaire',
    color: 'E',
    clarity: 'VVS1',
    engraving: '',
  });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Calculate price
  const calculatePrice = () => {
    const caratPrice = caratOptions.find(c => c.value === config.carat)?.price || 0;
    const metalPrice = metalTypes.find(m => m.id === config.metal)?.price || 0;
    const settingPrice = settingStyles.find(s => s.id === config.setting)?.price || 0;
    const shapePremium = (diamondShapes.find(s => s.id === config.shape)?.premium || 0) / 100;
    
    const colorMultiplier = 1 + (colorGrades.indexOf(config.color) * -0.02);
    const clarityMultiplier = 1 + (clarityGrades.indexOf(config.clarity) * -0.03);
    
    return Math.round((caratPrice * (1 + shapePremium) * colorMultiplier * clarityMultiplier) + metalPrice + settingPrice);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const steps = [
    { number: 1, title: '다이아몬드', subtitle: 'Select Diamond' },
    { number: 2, title: '금속 & 세팅', subtitle: 'Metal & Setting' },
    { number: 3, title: '마무리', subtitle: 'Finalize' },
  ];

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--midnight)] via-[var(--background)] to-[var(--background)]" />
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, var(--gold-primary) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
          />
        </div>
        
        <div className={`relative z-10 text-center transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
            Bespoke Atelier
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide">
            나만의 <span className="text-gold-gradient">주얼리</span> 디자인
          </h1>
          <p className="text-[var(--foreground-muted)] mt-4 max-w-lg mx-auto">
            다이아몬드부터 금속, 세팅까지 직접 선택하여 세상에 하나뿐인 주얼리를 만드세요
          </p>
        </div>
      </section>

      {/* Progress steps */}
      <section className="sticky top-16 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--gold-primary)]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex justify-center gap-8 md:gap-16">
            {steps.map((s, index) => (
              <button
                key={s.number}
                onClick={() => setStep(s.number)}
                className={`flex items-center gap-4 transition-all ${
                  step === s.number 
                    ? 'opacity-100' 
                    : step > s.number 
                      ? 'opacity-70' 
                      : 'opacity-40'
                }`}
              >
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-display transition-all ${
                  step === s.number 
                    ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)] text-[var(--background)]' 
                    : step > s.number
                      ? 'border-[var(--gold-primary)] text-[var(--gold-primary)]'
                      : 'border-[var(--foreground-muted)] text-[var(--foreground-muted)]'
                }`}>
                  {step > s.number ? '✓' : s.number}
                </div>
                <div className="hidden md:block text-left">
                  <p className="font-display text-sm tracking-wider">{s.title}</p>
                  <p className="text-xs text-[var(--foreground-muted)]">{s.subtitle}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden md:block w-16 h-px ${
                    step > s.number ? 'bg-[var(--gold-primary)]' : 'bg-[var(--foreground-muted)]/30'
                  }`} />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* 3D Preview */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-48">
                <div className="aspect-square bg-[var(--background-secondary)] rounded-sm overflow-hidden">
                  <CustomRingViewer config={config} />
                </div>
                
                {/* Price display */}
                <div className="mt-6 p-6 glass rounded-sm">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[var(--foreground-muted)]">예상 가격</span>
                    <span className="font-display text-3xl text-gold-gradient">
                      {formatPrice(calculatePrice())}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--foreground-muted)]">
                    * 최종 가격은 감정 결과에 따라 변동될 수 있습니다
                  </p>
                </div>
              </div>
            </div>

            {/* Configuration panel */}
            <div className="order-1 lg:order-2 space-y-8">
              {/* Step 1: Diamond Selection */}
              {step === 1 && (
                <div className="space-y-8 animate-fadeInUp">
                  {/* Diamond Shape */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      다이아몬드 형태
                    </h3>
                    <div className="grid grid-cols-4 gap-3">
                      {diamondShapes.map((shape) => (
                        <button
                          key={shape.id}
                          onClick={() => setConfig({ ...config, shape: shape.id })}
                          className={`p-4 border text-center transition-all ${
                            config.shape === shape.id
                              ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                              : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                          }`}
                        >
                          <span className="text-2xl block mb-2">{shape.icon}</span>
                          <span className="text-xs tracking-wider">{shape.name}</span>
                          {shape.premium > 0 && (
                            <span className="block text-[10px] text-[var(--gold-primary)] mt-1">
                              +{shape.premium}%
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Carat */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      캐럿 (중량)
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {caratOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setConfig({ ...config, carat: option.value })}
                          className={`p-4 border text-center transition-all ${
                            config.carat === option.value
                              ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                              : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                          }`}
                        >
                          <span className="font-display text-lg block">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Grade */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      컬러 등급
                    </h3>
                    <div className="flex gap-3">
                      {colorGrades.map((grade) => (
                        <button
                          key={grade}
                          onClick={() => setConfig({ ...config, color: grade })}
                          className={`flex-1 p-4 border text-center transition-all ${
                            config.color === grade
                              ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                              : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                          }`}
                        >
                          <span className="font-display text-xl">{grade}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-[var(--foreground-muted)] mt-2">
                      D (무색) → H (근무색) 순으로 등급이 매겨집니다
                    </p>
                  </div>

                  {/* Clarity Grade */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      투명도 등급
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {clarityGrades.map((grade) => (
                        <button
                          key={grade}
                          onClick={() => setConfig({ ...config, clarity: grade })}
                          className={`p-4 border text-center transition-all ${
                            config.clarity === grade
                              ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                              : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                          }`}
                        >
                          <span className="text-sm">{grade}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Metal & Setting */}
              {step === 2 && (
                <div className="space-y-8 animate-fadeInUp">
                  {/* Metal Type */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      금속 소재
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {metalTypes.map((metal) => (
                        <button
                          key={metal.id}
                          onClick={() => setConfig({ ...config, metal: metal.id })}
                          className={`p-6 border flex items-center gap-4 transition-all ${
                            config.metal === metal.id
                              ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                              : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                          }`}
                        >
                          <div 
                            className="w-12 h-12 rounded-full border border-white/20"
                            style={{ backgroundColor: metal.color }}
                          />
                          <div className="text-left">
                            <span className="block tracking-wider">{metal.name}</span>
                            <span className="text-xs text-[var(--gold-primary)]">
                              +{formatPrice(metal.price)}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Setting Style */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      세팅 스타일
                    </h3>
                    <div className="space-y-3">
                      {settingStyles.map((setting) => (
                        <button
                          key={setting.id}
                          onClick={() => setConfig({ ...config, setting: setting.id })}
                          className={`w-full p-6 border text-left transition-all ${
                            config.setting === setting.id
                              ? 'border-[var(--gold-primary)] bg-[var(--gold-primary)]/10'
                              : 'border-[var(--gold-primary)]/20 hover:border-[var(--gold-primary)]/50'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-display text-lg tracking-wider block">
                                {setting.name}
                              </span>
                              <span className="text-sm text-[var(--foreground-muted)]">
                                {setting.description}
                              </span>
                            </div>
                            {setting.price > 0 && (
                              <span className="text-sm text-[var(--gold-primary)]">
                                +{formatPrice(setting.price)}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Finalize */}
              {step === 3 && (
                <div className="space-y-8 animate-fadeInUp">
                  {/* Engraving */}
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-4">
                      각인 (선택사항)
                    </h3>
                    <input
                      type="text"
                      maxLength={20}
                      value={config.engraving}
                      onChange={(e) => setConfig({ ...config, engraving: e.target.value })}
                      placeholder="최대 20자까지 입력 가능"
                      className="w-full bg-transparent border border-[var(--gold-primary)]/30 px-4 py-4 focus:border-[var(--gold-primary)] focus:outline-none placeholder:text-[var(--foreground-muted)]/50"
                    />
                    <p className="text-xs text-[var(--foreground-muted)] mt-2">
                      반지 안쪽에 새겨집니다 (무료)
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="glass p-6 rounded-sm">
                    <h3 className="font-display text-xl tracking-wider mb-6 text-[var(--gold-primary)]">
                      주문 요약
                    </h3>
                    <div className="space-y-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[var(--foreground-muted)]">다이아몬드 형태</span>
                        <span>{diamondShapes.find(s => s.id === config.shape)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--foreground-muted)]">캐럿</span>
                        <span>{config.carat} ct</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--foreground-muted)]">컬러</span>
                        <span>{config.color}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--foreground-muted)]">투명도</span>
                        <span>{config.clarity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--foreground-muted)]">금속</span>
                        <span>{metalTypes.find(m => m.id === config.metal)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--foreground-muted)]">세팅</span>
                        <span>{settingStyles.find(s => s.id === config.setting)?.name}</span>
                      </div>
                      {config.engraving && (
                        <div className="flex justify-between">
                          <span className="text-[var(--foreground-muted)]">각인</span>
                          <span>"{config.engraving}"</span>
                        </div>
                      )}
                      <div className="divider-gold my-4" />
                      <div className="flex justify-between text-lg">
                        <span>총 예상 가격</span>
                        <span className="font-display text-gold-gradient">
                          {formatPrice(calculatePrice())}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* GIA Certificate info */}
                  <div className="p-6 border border-[var(--gold-primary)]/20 rounded-sm">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full border border-[var(--gold-primary)] flex items-center justify-center flex-shrink-0">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="M9 12l2 2 4-4" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-display tracking-wider mb-2">GIA 인증서 포함</h4>
                        <p className="text-sm text-[var(--foreground-muted)]">
                          모든 커스텀 주얼리에는 GIA(미국보석학연구소) 감정서가 포함됩니다.
                          다이아몬드의 4C와 원산지 정보가 상세히 기재됩니다.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex gap-4 pt-8">
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="flex-1 py-4 border border-[var(--gold-primary)]/50 text-[var(--gold-primary)] font-display text-sm tracking-[0.2em] uppercase hover:bg-[var(--gold-primary)]/10 transition-all"
                  >
                    이전 단계
                  </button>
                )}
                {step < 3 ? (
                  <button
                    onClick={() => setStep(step + 1)}
                    className="flex-1 btn-luxury"
                  >
                    다음 단계
                  </button>
                ) : (
                  <button className="flex-1 btn-luxury">
                    주문 요청하기
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


