import { siteData } from '@/config/siteData';
import Logo from '@/components/Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="iletisim" className="bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.05),transparent_40%)]" />
      
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24 relative z-10">
        <div className="grid gap-12 md:grid-cols-2 text-white/80">
          <div className="space-y-8">
            <Logo />
            <div className="space-y-3 font-light pt-2">
              <p className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors">
                <span className="w-5 h-5 flex items-center justify-center border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-xs">P</span>
                <a href={`tel:${siteData.company.phone.replace(/\s+/g, '')}`}>{siteData.company.phone}</a>
              </p>
              <p className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors">
                <span className="w-5 h-5 flex items-center justify-center border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-xs">E</span>
                <a href={`mailto:${siteData.company.email}`}>{siteData.company.email}</a>
              </p>
              <p className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors">
                <span className="w-5 h-5 flex items-center justify-center border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-xs">W</span>
                <a href={`https://${siteData.company.website}`} target="_blank" rel="noopener noreferrer">{siteData.company.website}</a>
              </p>
            </div>
          </div>
          
          <div className="space-y-6 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8 rounded-3xl border border-[#D4AF37]/20 shadow-[inset_0_0_20px_rgba(212,175,55,0.05),0_0_30px_rgba(212,175,55,0.1)] backdrop-blur-md">
            <p className="text-sm uppercase tracking-[0.3em] text-[#D4AF37] font-bold flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
              </span>
              Merkez Ofis
            </p>
            <p className="text-lg leading-relaxed font-light text-white/90">
              {siteData.company.address}
            </p>
          </div>
        </div>
        
        <div className="mt-16 border-t border-[#D4AF37]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-white/50 font-light">
            © {currentYear} {siteData.company.name}. Tüm hakları saklıdır.
          </div>
          <div className="text-sm text-white/30 font-light flex gap-4">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">KVKK</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
