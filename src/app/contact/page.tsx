'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

const boutiques = [
  {
    city: '서울',
    name: '청담 플래그십',
    address: '서울시 강남구 청담동 123-45\n메종 루미에르 빌딩',
    phone: '+82 2 1234 5678',
    hours: '월-토 10:30 - 20:00\n일 11:00 - 19:00',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  },
  {
    city: 'Paris',
    name: 'Place Vendôme',
    address: '12 Place Vendôme\n75001 Paris, France',
    phone: '+33 1 4260 1234',
    hours: 'Mon-Sat 10:00 - 19:00',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
  },
  {
    city: 'New York',
    name: 'Fifth Avenue',
    address: '727 Fifth Avenue\nNew York, NY 10022',
    phone: '+1 212 555 1234',
    hours: 'Mon-Sat 10:00 - 18:00\nSun 12:00 - 17:00',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
  },
];

export default function ContactPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email',
  });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.');
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--midnight)] via-[var(--background)] to-[var(--background)]" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, var(--gold-primary) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
        
        <div className={`relative z-10 text-center transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wide">
            Contact <span className="text-gold-gradient">Us</span>
          </h1>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className={`transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
                Send a Message
              </p>
              <h2 className="font-display text-3xl tracking-wide mb-8">
                문의하기
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-[var(--foreground-muted)] mb-2">
                      이름 *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border border-[var(--gold-primary)]/30 px-4 py-3 focus:border-[var(--gold-primary)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[var(--foreground-muted)] mb-2">
                      이메일 *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border border-[var(--gold-primary)]/30 px-4 py-3 focus:border-[var(--gold-primary)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-[var(--foreground-muted)] mb-2">
                      연락처
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent border border-[var(--gold-primary)]/30 px-4 py-3 focus:border-[var(--gold-primary)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[var(--foreground-muted)] mb-2">
                      문의 유형 *
                    </label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[var(--background)] border border-[var(--gold-primary)]/30 px-4 py-3 focus:border-[var(--gold-primary)] focus:outline-none transition-colors"
                    >
                      <option value="">선택해주세요</option>
                      <option value="product">제품 문의</option>
                      <option value="order">주문/배송</option>
                      <option value="repair">수리/케어</option>
                      <option value="appointment">방문 예약</option>
                      <option value="bespoke">커스텀 제작</option>
                      <option value="other">기타</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[var(--foreground-muted)] mb-2">
                    메시지 *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border border-[var(--gold-primary)]/30 px-4 py-3 focus:border-[var(--gold-primary)] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[var(--foreground-muted)] mb-3">
                    선호 연락 방법
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={formData.preferredContact === 'email'}
                        onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                        className="accent-[var(--gold-primary)]"
                      />
                      <span className="text-sm">이메일</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={formData.preferredContact === 'phone'}
                        onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                        className="accent-[var(--gold-primary)]"
                      />
                      <span className="text-sm">전화</span>
                    </label>
                  </div>
                </div>

                <button type="submit" className="btn-luxury w-full">
                  문의 보내기
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className={`transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
                Contact Information
              </p>
              <h2 className="font-display text-3xl tracking-wide mb-8">
                연락처
              </h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-[var(--gold-primary)]/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display tracking-wider mb-1">전화 상담</h4>
                    <p className="text-[var(--foreground-muted)]">+82 2 1234 5678</p>
                    <p className="text-xs text-[var(--foreground-muted)] mt-1">월-토 10:00 - 19:00</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-[var(--gold-primary)]/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display tracking-wider mb-1">이메일</h4>
                    <p className="text-[var(--foreground-muted)]">concierge@maisonlumiere.com</p>
                    <p className="text-xs text-[var(--foreground-muted)] mt-1">24시간 내 답변</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-[var(--gold-primary)]/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display tracking-wider mb-1">플래그십 스토어</h4>
                    <p className="text-[var(--foreground-muted)]">서울시 강남구 청담동 123-45</p>
                    <p className="text-xs text-[var(--foreground-muted)] mt-1">메종 루미에르 빌딩</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-[var(--gold-primary)]/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display tracking-wider mb-1">방문 예약</h4>
                    <p className="text-[var(--foreground-muted)]">프라이빗 컨설팅 예약</p>
                    <button className="text-xs text-[var(--gold-primary)] mt-1 hover:underline">
                      예약하기 →
                    </button>
                  </div>
                </div>
              </div>

              {/* VIP Service */}
              <div className="mt-12 p-8 glass rounded-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[var(--gold-primary)] rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--background)">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <h4 className="font-display text-lg tracking-wider">VIP 컨시어지</h4>
                </div>
                <p className="text-sm text-[var(--foreground-muted)] mb-4">
                  VIP 고객님을 위한 전담 컨시어지 서비스를 제공합니다. 
                  24시간 프라이빗 상담이 가능합니다.
                </p>
                <p className="font-display text-[var(--gold-primary)]">
                  +82 2 1234 5679
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boutiques */}
      <section className="py-24 bg-[var(--background-secondary)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-display text-[var(--gold-primary)] text-sm tracking-[0.4em] uppercase mb-4">
              Our Boutiques
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              전세계 <span className="text-gold-gradient">부티크</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {boutiques.map((boutique, index) => (
              <div 
                key={boutique.city}
                className="group relative overflow-hidden rounded-sm"
              >
                <div className="aspect-[4/5]">
                  <img 
                    src={boutique.image}
                    alt={boutique.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[var(--gold-primary)] font-display text-sm tracking-[0.2em] uppercase mb-1">
                    {boutique.city}
                  </p>
                  <h3 className="font-display text-2xl tracking-wider mb-3">
                    {boutique.name}
                  </h3>
                  <div className="space-y-2 text-sm text-[var(--foreground-muted)]">
                    <p className="whitespace-pre-line">{boutique.address}</p>
                    <p>{boutique.phone}</p>
                    <p className="whitespace-pre-line text-xs">{boutique.hours}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


