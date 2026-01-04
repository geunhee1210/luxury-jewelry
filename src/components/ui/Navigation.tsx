'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex flex-col items-center">
              <span className="font-display text-xl tracking-[0.3em] text-gold-gradient">
                MAISON LUMIÈRE
              </span>
              <span className="text-[9px] tracking-[0.4em] text-[var(--foreground-muted)] mt-1">
                HAUTE JOAILLERIE
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-12">
              <Link href="/collections" className="nav-link">
                Collections
              </Link>
              <Link href="/customize" className="nav-link">
                Atelier
              </Link>
              <Link href="/showroom" className="nav-link">
                Showroom
              </Link>
              <Link href="/heritage" className="nav-link">
                Heritage
              </Link>
              <Link href="/contact" className="nav-link">
                Contact
              </Link>
            </div>

            {/* Right side icons */}
            <div className="hidden lg:flex items-center gap-6">
              <button className="text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
              <button className="text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <button className="text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors relative">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--gold-primary)] rounded-full text-[10px] flex items-center justify-center text-[var(--background)]">
                  0
                </span>
              </button>
            </div>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-[var(--foreground)] p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {isMenuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 bg-[var(--background)] transition-transform duration-500 lg:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <Link 
            href="/collections" 
            className="font-display text-2xl tracking-[0.2em] hover:text-[var(--gold-primary)] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            COLLECTIONS
          </Link>
          <Link 
            href="/customize" 
            className="font-display text-2xl tracking-[0.2em] hover:text-[var(--gold-primary)] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            ATELIER
          </Link>
          <Link 
            href="/showroom" 
            className="font-display text-2xl tracking-[0.2em] hover:text-[var(--gold-primary)] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            SHOWROOM
          </Link>
          <Link 
            href="/heritage" 
            className="font-display text-2xl tracking-[0.2em] hover:text-[var(--gold-primary)] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            HERITAGE
          </Link>
          <Link 
            href="/contact" 
            className="font-display text-2xl tracking-[0.2em] hover:text-[var(--gold-primary)] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            CONTACT
          </Link>
          
          <div className="divider-gold w-32 my-8" />
          
          <div className="flex gap-8">
            <button className="text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button className="text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
            <button className="text-[var(--foreground)] hover:text-[var(--gold-primary)] transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}


