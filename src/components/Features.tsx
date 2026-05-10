import { ShieldCheck, TrendingUp, Zap, Smile, PhoneCall } from "lucide-react";
import { siteData } from "@/config/siteData";

const iconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-8 h-8" />,
  TrendingUp: <TrendingUp className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Smile: <Smile className="w-8 h-8" />,
  PhoneCall: <PhoneCall className="w-8 h-8" />,
};

export default function Features() {
  return (
    <section id="kurumsal" className="relative bg-[#111111] py-24 px-6 overflow-hidden">
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ backgroundImage: "radial-gradient(circle at top left, rgba(212,175,55,0.06), transparent 50%), radial-gradient(circle at bottom right, rgba(212,175,55,0.04), transparent 50%)" }}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Neden <span className="text-[#D4AF37]">Öncü Lift?</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6 opacity-50" />
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.features.map((feature, idx) => (
            <div 
              key={idx}
              className={`group relative p-8 bg-[#0a0a0a]/40 backdrop-blur-xl rounded-2xl border border-white/5 lg:hover:border-[#D4AF37]/40 lg:hover:-translate-y-3 transition-all duration-500 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] lg:hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)] ${
                feature.colSpan ? 'lg:col-span-3 sm:col-span-2 flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left' : 'flex flex-col items-center text-center gap-5'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-transparent opacity-100 sm:opacity-0 lg:group-hover:opacity-100 transition-all duration-700" />
              
              <div className="relative p-5 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#D4AF37]/30 rounded-2xl text-[#D4AF37] shadow-[inset_0_0_15px_rgba(212,175,55,0.05),0_0_20px_rgba(212,175,55,0.15)] lg:group-hover:shadow-[inset_0_0_20px_rgba(212,175,55,0.1),0_0_30px_rgba(212,175,55,0.3)] lg:group-hover:scale-110 lg:group-hover:-rotate-3 transition-all duration-500">
                {iconMap[feature.icon]}
              </div>
              <h3 className={`text-xl font-bold text-white tracking-wide relative z-10 ${feature.colSpan ? 'text-3xl font-black drop-shadow-md' : ''}`}>
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
