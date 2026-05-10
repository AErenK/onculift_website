"use client";

import { useState, useEffect } from 'react';
import { siteData } from '@/config/siteData';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-[60] transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-500`}>
          <div className={`flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${scrolled ? 'bg-[#050505]/80 backdrop-blur-3xl border border-[#D4AF37]/30 rounded-full px-5 sm:px-8 py-3 sm:py-4 shadow-[0_20px_40px_-10px_rgba(212,175,55,0.15)]' : 'bg-transparent px-2'}`}>
            <a href="#anasayfa" className="relative z-20 focus:outline-none">
              <Logo />
            </a>
            
            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10 text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              {siteData.navigation.map((item) => (
                <a key={item.name} href={item.href} className="hover:text-[#D4AF37] hover:tracking-[0.2em] transition-all duration-300 relative group py-2">
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>
            
            <a href="#iletisim" className="hidden lg:inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFF8D6] text-black uppercase tracking-[0.2em] text-xs font-black hover:scale-105 transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] group">
              Bize Ulaşın
              <div className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button 
              className={`lg:hidden relative z-[70] p-2.5 rounded-xl transition-all ${isMenuOpen ? 'bg-transparent text-white' : 'bg-[#D4AF37]/10 text-[#D4AF37]'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menüyü Aç/Kapat"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`fixed inset-0 z-[65] bg-[#050505]/95 backdrop-blur-2xl transition-all duration-700 ease-[cubic-bezier(0.7,0,0.3,1)] lg:hidden flex flex-col justify-start pt-28 pb-32 px-8 overflow-y-auto ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.2),transparent_60%)] pointer-events-none" />
        
        <nav className="flex flex-col gap-8 text-lg sm:text-xl font-bold uppercase tracking-[0.2em] text-white/80 relative z-10 mt-10 items-center text-center">
          {siteData.navigation.map((item, index) => (
            <a 
              key={item.name}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`group hover:text-[#D4AF37] lg:hover:translate-x-4 transition-all duration-500 flex flex-col items-center gap-2 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {item.name}
              <span className="w-0 h-[2px] bg-[#D4AF37]/50 rounded-full transition-all duration-300 group-hover:w-8" />
            </a>
          ))}
        </nav>
        
        <div className={`mt-auto pt-12 w-full z-10 transition-all duration-1000 delay-500 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a 
            href="#iletisim" 
            onClick={() => setIsMenuOpen(false)}
            className="w-full flex items-center justify-center py-5 bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] to-[#C5A059] text-black uppercase tracking-[0.25em] text-xs sm:text-sm font-black rounded-full shadow-[0_0_40px_rgba(212,175,55,0.5)] active:scale-95 transition-transform"
          >
            Hemen İletişime Geç
          </a>
        </div>
      </div>
    </>
  );
}
