import { siteData } from "@/config/siteData";

export default function Services() {
  return (
    <section id="hizmetler" className="bg-[#050505] py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.03),transparent_40%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Her Projeye Özel <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FFF8D6]">Asansör Çözümleri</span>
            </h2>
          </div>
          <p className="text-white/50 max-w-sm text-sm uppercase tracking-[0.2em] leading-relaxed border-l-2 border-[#D4AF37] pl-4">
            İhtiyacınıza uygun teknolojik, güvenli ve uzun ömürlü hareket sistemleri.
          </p>
        </div>
        
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-4">
            {siteData.services.list.map((service, idx) => (
              <div 
                key={idx}
                className="group flex items-center gap-6 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#D4AF37]/40 hover:bg-gradient-to-r hover:from-[#D4AF37]/10 hover:to-transparent hover:translate-x-2 transition-all duration-500 cursor-default backdrop-blur-md"
              >
                <div className="w-14 h-14 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#111] to-[#000] shadow-[0_0_15px_rgba(212,175,55,0.1)] text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#D4AF37] group-hover:text-black group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-500">
                  <span className="font-black text-xl">{idx + 1}</span>
                </div>
                <span className="text-xl font-semibold text-white/70 group-hover:text-white transition-colors tracking-wider drop-shadow-sm">{service}</span>
              </div>
            ))}
          </div>
          
          <div className="rounded-3xl border border-[#D4AF37]/20 p-8 sm:p-12 bg-gradient-to-br from-[#111111] to-[#0a0a0a] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em]">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              {siteData.services.areas.title}
            </div>

            <div className="flex flex-wrap gap-4 relative z-10 mt-10">
              {siteData.services.areas.items.map((area, idx) => (
                <div key={idx} className="px-6 py-3 border border-[#D4AF37]/20 text-white/80 text-sm font-semibold rounded-xl bg-black/50 backdrop-blur-sm hover:bg-[#D4AF37] hover:text-black transition-all duration-300 cursor-default shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
                  {area}
                </div>
              ))}
            </div>
            
            <div className="mt-12 h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent w-full relative z-10" />
            
            <p className="mt-10 text-white/60 leading-relaxed font-light text-lg lg:text-xl relative z-10 max-w-xl">
              {siteData.services.areas.description}
            </p>
            
            <div className="mt-10 relative z-10">
               <a href="#iletisim" className="inline-flex items-center gap-3 text-[#D4AF37] font-semibold uppercase tracking-widest text-sm hover:text-white transition-colors group/link">
                 Projeleriniz İçin Bize Ulaşın
                 <span className="w-8 h-8 rounded-full border border-[#D4AF37] flex items-center justify-center group-hover/link:bg-[#D4AF37] group-hover/link:text-black transition-colors">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                 </span>
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
