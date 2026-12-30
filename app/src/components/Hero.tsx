import React from 'react';
import { ArrowDown, RotateCw, MapPin, Phone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  return (
    <section className="relative grid bg-white overflow-hidden lg:min-h-[max(650px,37.85vw)] lg:items-center">
      <img
        src="/images/urtu-hero.webp"
        alt="URTU TOWN хотхоны архитектурын дүрслэл"
        width={2000}
        height={757}
        fetchPriority="high"
        className="order-last w-full h-[clamp(230px,48vw,420px)] object-cover object-right lg:absolute lg:bottom-0 lg:left-0 lg:h-auto"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-8 lg:pb-16">
        <div className="max-w-3xl lg:max-w-[46%]">
          {/* Location & Brand Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161a23]/90 border border-[#c5a880]/40 backdrop-blur-md mb-6 shadow-xl">
            <MapPin className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs sm:text-sm text-[#fcebc7] font-medium tracking-wide">
              {PROJECT_INFO.locationBrief}
            </span>
          </div>

          {/* Slogan & Title */}
          <div className="mb-4">
            <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#745416] font-semibold block mb-2">
              {PROJECT_INFO.subname}
            </span>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#141822] leading-[1.1] mb-5">
              {PROJECT_INFO.name}
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-light text-[#334155] mt-3 font-body">
                {PROJECT_INFO.headline}
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-[#334155] font-light max-w-2xl leading-relaxed mb-8">
            Орчин үеийн минимал тансаг загвар, бүрэн цутгамал хийцлэл, металл фасад, шилэн хашлагатай тагт болон гэр бүлийн тав тухыг хангасан ногоон шийдэл бүхий хотхон.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12">
            <a
              href="#about"
              className="px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b89658] text-[#0c0e12] font-bold text-sm sm:text-base shadow-xl hover:shadow-[#c5a880]/30 hover:scale-[1.02] active:scale-95 transition-all inline-flex items-center gap-2"
            >
              <span>Дэлгэрэнгүй үзэх</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#tour"
              className="px-6 sm:px-7 py-3.5 rounded-xl bg-[#141822]/85 hover:bg-[#1a202c] border border-[#c5a880]/40 text-[#fcebc7] font-semibold text-sm sm:text-base backdrop-blur-md shadow-lg hover:border-[#c5a880] transition-all inline-flex items-center gap-2.5"
            >
              <RotateCw className="w-4 h-4 text-[#d4af37]" />
              <span>3D Хотхон (360°)</span>
            </a>

            <button
              onClick={onOpenContact}
              className="px-6 sm:px-7 py-3.5 rounded-xl bg-white/80 hover:bg-[#f5efe4] border border-[#c5a880]/60 text-[#141822] font-medium text-sm sm:text-base transition-all inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#d4af37]" />
              <span>Холбоо барих</span>
            </button>
          </div>

          {/* Key verified highlights badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 pt-6 border-t border-[#c5a880]/40">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#c5a880]/20 flex items-center justify-center text-[#d4af37]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-xs text-[#334155] font-medium">Бүрэн цутгамал</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#c5a880]/20 flex items-center justify-center text-[#d4af37]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-xs text-[#334155] font-medium">Металл фасад</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#c5a880]/20 flex items-center justify-center text-[#d4af37]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-xs text-[#334155] font-medium">Чулуун хөвөн дулаалга</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#c5a880]/20 flex items-center justify-center text-[#d4af37]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-xs text-[#334155] font-medium">Шилэн хашлагатай тагт</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
