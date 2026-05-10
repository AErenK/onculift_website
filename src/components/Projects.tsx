import { siteData } from "@/config/siteData";

export default function Projects() {
  return (
    <section id="projeler" className="bg-[#111111] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] items-center">
          <div className="relative pl-6 sm:pl-10">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/20 to-transparent rounded-full" />
            
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl border border-[#D4AF37]/30 text-[#D4AF37] uppercase tracking-[0.2em] text-xs font-bold bg-[#D4AF37]/10 backdrop-blur-sm mb-10 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              {siteData.projects.badge}
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-12">
              Prestijinve Güvenin <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FFF8D6]">Yeni Adresi</span>
            </h2>
            
            <div className="space-y-8 text-white/85">
              {siteData.projects.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-5 group">
                  <div className="mt-1 w-10 h-10 rounded-full bg-[#111111] border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:bg-[#D4AF37] transition-colors duration-500 shadow-lg">
                    <svg className="w-5 h-5 text-[#D4AF37] group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-xl font-medium tracking-wide text-white/70 group-hover:text-white transition-colors pt-1">{feature}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 aspect-[4/3] md:aspect-[16/10] group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={siteData.projects.image.url} 
              alt={siteData.projects.image.alt} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent opacity-90 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent)] pointer-events-none" />
            
            <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 z-10 pointer-events-none p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 opacity-100 lg:translate-y-2 lg:opacity-90 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] shadow-2xl">
              <span className="inline-block px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[0.65rem] sm:text-xs font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[#D4AF37] rounded-full mb-3 sm:mb-4 shadow-[0_0_15px_rgba(212,175,55,0.3)] lg:group-hover:bg-[#D4AF37]/30 transition-colors duration-500">
                {siteData.projects.overlayBadge}
              </span>
              <p className="text-xl sm:text-3xl lg:text-5xl font-black leading-tight drop-shadow-2xl bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-transparent lg:group-hover:scale-[1.02] origin-left transition-transform duration-700">
                {siteData.projects.overlayText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
