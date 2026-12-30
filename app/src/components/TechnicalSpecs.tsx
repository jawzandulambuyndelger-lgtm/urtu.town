import React from 'react';
import { ShieldCheck, Flame, Layers, Maximize2, Cpu } from 'lucide-react';
import { TECHNICAL_SPECS } from '../data/projectData';

const iconSpecMap: Record<string, React.ReactNode> = {
  concrete: <ShieldCheck className="w-6 h-6" />,
  insulation: <Flame className="w-6 h-6" />,
  facade: <Layers className="w-6 h-6" />,
  balcony: <Maximize2 className="w-6 h-6" />
};

export const TechnicalSpecs: React.FC = () => {
  return (
    <section id="specs" className="py-24 bg-[#090b0e] relative border-t border-[#1e2330]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b202a] border border-[#c5a880]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            Инженерийн хийцлэл
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Техникийн <span className="gold-gradient-text">Үзүүлэлт</span>
          </h2>
          <p className="text-base sm:text-lg text-[#9da5b4] font-light leading-relaxed">
            Олон улсын дэвшилтэт стандарт, чанарын өндөр шалгуурыг хангасан баталгаат үндсэн хийцлэл, материалууд.
          </p>
        </div>

        {/* 4 Technical Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {TECHNICAL_SPECS.map((spec) => (
            <div
              key={spec.id}
              className="p-8 rounded-2xl bg-[#121620] border border-[#222836] hover:border-[#c5a880]/40 transition-all duration-300 group shadow-xl relative overflow-hidden"
            >
              {/* Subtle architectural grid pattern background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] -rotate-12 rounded-full pointer-events-none" />

              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#1b212d] border border-[#2e3748] text-[#d4af37] flex items-center justify-center group-hover:scale-105 transition-transform">
                  {iconSpecMap[spec.id]}
                </div>
                <span className="px-3 py-1 rounded-full bg-[#1b212e] border border-[#c5a880]/30 text-[#e5c583] text-xs font-bold tracking-wide">
                  {spec.metric}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 font-heading group-hover:text-[#fcebc7] transition-colors">
                {spec.title}
              </h3>

              <p className="text-sm text-[#9ba4b4] leading-relaxed mb-6 font-light">
                {spec.description}
              </p>

              <div className="pt-4 border-t border-[#1d2330] flex items-center gap-2.5 text-xs text-[#828c9e]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                <span className="font-medium text-[#b0b8c6]">{spec.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
