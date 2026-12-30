import React from 'react';
import { 
  Layout, 
  Leaf, 
  CreditCard, 
  MapPin, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2 
} from 'lucide-react';
import { FEATURES } from '../data/projectData';

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6" />,
  Leaf: <Leaf className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
  MapPin: <MapPin className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />
};

export const WhyUs: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-[#0c0e12] relative overflow-hidden">
      {/* Decorative ambient lights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#c5a880]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b202a] border border-[#c5a880]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-4">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Давуу талууд
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Яагаад <span className="gold-gradient-text">URTU TOWN</span> гэж?
          </h2>
          <p className="text-base sm:text-lg text-[#9da5b4] font-light leading-relaxed">
            Таны болон танай гэр бүлийн амьдралын үнэ цэнэ, аюулгүй байдал, тав тухыг нэг дор бүрдүүлсэн 6 үндсэн давуу тал.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((feature, idx) => (
            <div
              key={feature.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#121620] border border-[#222836] hover:border-[#c5a880]/50 transition-all duration-300 group flex flex-col justify-between shadow-xl hover:shadow-[#c5a880]/5 hover:-translate-y-1 relative"
            >
              {/* Card number watermark */}
              <span className="absolute top-6 right-7 text-4xl font-extrabold text-white/5 font-heading select-none group-hover:text-[#c5a880]/15 transition-colors">
                0{idx + 1}
              </span>

              <div>
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#1b212d] border border-[#2e3748] group-hover:border-[#c5a880]/40 group-hover:bg-[#c5a880]/15 text-[#d4af37] flex items-center justify-center transition-all duration-300 mb-6 shadow-inner">
                  {iconMap[feature.iconName]}
                </div>

                {/* Subtitle */}
                <span className="text-xs uppercase tracking-wider text-[#c5a880] font-semibold block mb-2">
                  {feature.subtitle}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 font-heading leading-snug group-hover:text-[#fcebc7] transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#9da6b6] font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div className="w-8 h-0.5 bg-[#283244] group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#c5a880] group-hover:to-[#b89658] transition-all duration-500 mt-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
