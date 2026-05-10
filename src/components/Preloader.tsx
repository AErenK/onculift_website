"use client";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [unmount, setUnmount] = useState(false);

  useEffect(() => {
    // Sayfa yenilendiğinde her zaman en üstte (hero) başlat
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // 0'dan 100'e estetik bir şekilde dolmasını sağlayan progress animasyonu
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        // Rastgele artışlarla daha gerçekçi bir yüklenme hissi
        return p + Math.floor(Math.random() * 15) + 1;
      });
    }, 150);

    // 2 saniye sonra yükleme ekranını yukarı kaydırarak yok et
    const timer = setTimeout(() => {
      setLoading(false);
      // Animasyon bittikten sonra DOM'dan tamamen kaldır (1 saniye daha bekle)
      setTimeout(() => setUnmount(true), 1000);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (unmount) return null;

  return (
    <>
      <div 
        className={`mobile-safe-preloader fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.7,0,0.3,1)] overflow-hidden ${
          loading ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-[10vh] pointer-events-none"
        }`}
      >
        {/* Arka plan ışık efekti */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent_50%)]" />
        
        <div className="relative z-10 flex flex-col items-center">
          {/* Logo */}
          <div className={`mb-16 transition-all duration-1000 ${
            progress > 20 ? 'opacity-100 blur-none scale-100 translate-y-0' : 'opacity-0 blur-xl scale-125 translate-y-10'
          }`}>
            <Logo isLarge={true} />
          </div>
          
          {/* Progress Bar Container */}
          <div className="w-64 sm:w-80 h-[2px] bg-[#1a1a1a] rounded-full overflow-hidden relative">
             {/* Progress Line */}
             <div 
               className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37] to-[#FFF8D6] transition-all duration-200 ease-out shadow-[0_0_15px_rgba(212,175,55,0.8)]" 
               style={{ width: `${progress}%` }} 
             />
          </div>
          
          {/* Loading Text */}
          <div className="mt-8 flex items-center gap-4 text-[#D4AF37]/50 text-xs sm:text-sm font-mono tracking-[0.4em] uppercase">
             <span className="w-12 text-right">{progress}%</span>
             <span className="w-1 h-1 rounded-full bg-[#D4AF37] animate-ping" />
             <span className="animate-pulse">Loading</span>
          </div>
        </div>
      </div>
    </>
  );
}
