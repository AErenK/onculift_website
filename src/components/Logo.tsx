import { siteData } from "@/config/siteData";

export default function Logo({ className = "", isLarge = false }: { className?: string, isLarge?: boolean }) {
  const parts = siteData.company.name.split(" ");
  const firstPart = parts[0];
  const secondPart = parts.slice(1).join(" ");

  return (
    <div className={`group flex items-center ${isLarge ? 'gap-6' : 'gap-3'} ${className}`}>
      {/* Icon Area */}
      <div className={`relative flex items-center justify-center shrink-0 ${isLarge ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-10 h-10'}`}>
        <div className="absolute inset-0 border-[1.5px] border-[#D4AF37]/40 rounded-xl lg:rounded-2xl group-hover:rotate-45 group-hover:border-[#D4AF37] transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]" />
        <div className="absolute inset-1.5 border-[1.5px] border-[#D4AF37]/20 rounded-lg lg:rounded-xl group-hover:-rotate-45 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] delay-75" />
        
        <div className={`${isLarge ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-4 h-4'} bg-gradient-to-br from-[#D4AF37] to-[#FFF8D6] rounded shadow-[0_0_20px_rgba(212,175,55,0.7)] group-hover:scale-75 group-hover:rounded-full transition-all duration-700 ease-out flex items-center justify-center`}>
          <div className={`${isLarge ? 'w-4 h-1' : 'w-2 h-[2px]'} bg-black rounded-full`} />
        </div>
      </div>
      
      {/* Text Area */}
      <div className="flex flex-col justify-center leading-none mt-1">
        <span className={`${isLarge ? 'text-4xl sm:text-6xl tracking-[0.3em] group-hover:tracking-[0.35em]' : 'text-xl sm:text-2xl tracking-[0.2em] group-hover:tracking-[0.25em]'} font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-[#e4e4e7] to-[#71717a] transition-all duration-700 ease-out drop-shadow-sm`}>
          {firstPart}
        </span>
        <span className={`${isLarge ? 'text-sm sm:text-xl tracking-[0.6em] mt-2 group-hover:tracking-[0.8em]' : 'text-[0.65rem] sm:text-[0.7rem] tracking-[0.4em] mt-1 group-hover:tracking-[0.5em]'} font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] to-[#C5A059] uppercase transition-all duration-700 ease-out drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]`}>
          {secondPart}
        </span>
      </div>
    </div>
  );
}
