export default function Hero() {
  return (
    <section 
      id="anasayfa" 
      className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 z-0"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/80 to-[#111111]" />
      
      <div className="relative z-20 max-w-6xl w-full mx-auto px-6 py-24 lg:py-32 flex flex-col items-center text-center sm:items-start sm:text-left">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-transparent border border-[#D4AF37]/40 mb-8 backdrop-blur-xl shadow-[0_0_30px_rgba(212,175,55,0.15)] group hover:border-[#D4AF37]/70 transition-all duration-500">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
            </span>
            <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs font-bold group-hover:text-white transition-colors">Kocaeli&apos;nin Güvenilir Lift Çözümü</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tighter drop-shadow-2xl break-words">
            Yüksekliğe <br />
            <span className="inline-block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] to-[#C5A059] drop-shadow-[0_0_25px_rgba(212,175,55,0.6)]">Değer Katar</span>
          </h1>
          
          <p className="mt-8 text-lg sm:text-2xl text-white/70 leading-relaxed font-light max-w-2xl drop-shadow-md">
            Güvenlikte, kalitede ve teknolojide <span className="text-white font-medium">öncü</span>. Modern mühendislik ve kesintisiz hizmet anlayışıyla yapılarınıza prestij taşıyoruz.
          </p>
          
          <div className="mt-12 flex flex-wrap gap-4 sm:gap-6 justify-center sm:justify-start">
            <a 
              href="#hizmetler" 
              className="relative overflow-hidden px-7 sm:px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] to-[#C5A059] bg-[length:200%_auto] lg:hover:bg-right text-black font-black uppercase tracking-[0.2em] text-xs sm:text-sm lg:hover:scale-105 transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0.4)] lg:hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] rounded-full text-center flex items-center justify-center gap-3"
            >
              Hizmetleri İncele
              <svg className="w-4 h-4 animate-bounce-x" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
            <a 
              href="tel:05350749260" 
              className="group px-7 sm:px-8 py-4 border border-[#D4AF37]/40 text-white uppercase tracking-[0.2em] text-xs sm:text-sm lg:hover:bg-[#D4AF37]/10 lg:hover:border-[#D4AF37] transition-all duration-500 rounded-full backdrop-blur-md text-center flex items-center justify-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="font-semibold">0535 074 9260</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
