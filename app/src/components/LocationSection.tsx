import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  ExternalLink, 
  Train, 
  Bus, 
  GraduationCap, 
  Baby, 
  ShoppingBag, 
  PlusSquare,
  Compass
} from 'lucide-react';
import { SURROUNDINGS, PROJECT_INFO } from '../data/projectData';

const iconPoiMap: Record<string, React.ReactNode> = {
  Train: <Train className="w-4 h-4" />,
  Bus: <Bus className="w-4 h-4" />,
  GraduationCap: <GraduationCap className="w-4 h-4" />,
  Baby: <Baby className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  Cross: <PlusSquare className="w-4 h-4" />
};

export const LocationSection: React.FC = () => {
  const [activePoi, setActivePoi] = useState<string | null>(null);

  // Exact coordinates for Amgalan Station / BZD 12-r khoroo area
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Amgalan+Train+Station+Ulaanbaatar';

  return (
    <section id="location" className="py-24 bg-[#0c0e12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b202a] border border-[#c5a880]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5" />
            Төслийн байршил
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Төвлөрсөн <span className="gold-gradient-text">Байршил & Дэд бүтэц</span>
          </h2>
          <p className="text-base sm:text-lg text-[#9da5b4] font-light leading-relaxed">
            {PROJECT_INFO.locationBrief}. Хот доторх хөдөлгөөн болон нийтийн тээвэр, үйлчилгээний төвүүдтэй хурдан шуурхай холбогдох таатай бүс.
          </p>
        </div>

        {/* Location Layout: Interactive Stylized Map + Surroundings list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Column */}
          <div className="lg:col-span-7 rounded-2xl bg-[#11141c] border border-[#232938] overflow-hidden shadow-2xl relative min-h-[420px] flex flex-col justify-between">
            {/* Map Canvas Background: Stylized OpenStreetMap Embed */}
            <div className="relative w-full h-[360px] sm:h-[440px] bg-[#1a202c]">
              <iframe
                title="URTU TOWN Байршил"
                src="https://www.openstreetmap.org/export/embed.html?bbox=106.9950%2C47.8950%2C107.0350%2C47.9200&layer=mapnik&marker=47.9070%2C107.0150"
                className="w-full h-full border-0 filter invert contrast-125 hue-rotate-180 brightness-90 opacity-80"
                loading="lazy"
              />

              {/* Custom URTU TOWN Pin Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center">
                <div className="animate-bounce">
                  <div className="px-3 py-1 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89658] text-[#0c0e12] font-black text-xs shadow-2xl flex items-center gap-1.5 border border-white/40">
                    <MapPin className="w-3.5 h-3.5 fill-[#0c0e12]" />
                    <span>URTU TOWN</span>
                  </div>
                </div>
                <div className="w-3 h-3 bg-[#d4af37] rotate-45 -mt-1.5 shadow-md" />
                <div className="w-8 h-2 rounded-full bg-black/40 blur-xs mt-1" />
              </div>

              {/* Amgalan station indicator */}
              <div className="absolute top-[68%] left-[48%] -translate-x-1/2 bg-[#0c0e12]/90 border border-[#2e374a] text-white px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 shadow-xl backdrop-blur-md">
                <Train className="w-3 h-3 text-[#d4af37]" />
                <span>Амгалан өртөө</span>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#0c0e12]/90 hover:bg-[#1a202d] text-white border border-[#2b3345] text-xs font-semibold backdrop-blur-md flex items-center gap-2 shadow-xl transition-all"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Google Maps нээх</span>
                  <ExternalLink className="w-3 h-3 text-[#8d95a4]" />
                </a>
              </div>
            </div>

            {/* Map Footer Bar */}
            <div className="p-4 bg-[#141923] border-t border-[#232938] flex flex-wrap items-center justify-between gap-3 text-xs text-[#9aa3b2]">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#d4af37]" />
                <span>Улаанбаатар хот, Баянзүрх дүүрэг, 12-р хороо</span>
              </div>
              <span className="text-[#fcebc7] font-medium">Амгалан өртөөний хойд талд</span>
            </div>
          </div>

          {/* Surrounding Places Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            <h3 className="text-xl font-bold text-white font-heading px-1">
              Ойр орчмын үйлчилгээний төвүүд
            </h3>

            <div className="space-y-2.5 flex-1">
              {SURROUNDINGS.map((poi, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setActivePoi(poi.name)}
                  onMouseLeave={() => setActivePoi(null)}
                  className={`p-4 rounded-xl border transition-all cursor-default flex items-center justify-between ${
                    activePoi === poi.name
                      ? 'bg-[#181d28] border-[#c5a880]/50 translate-x-1 shadow-lg'
                      : 'bg-[#121620] border-[#222836] hover:border-[#2f384a]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1b212d] border border-[#2e3748] text-[#d4af37] flex items-center justify-center shrink-0">
                      {iconPoiMap[poi.icon]}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{poi.name}</h4>
                      <span className="text-xs text-[#80899a]">Байршлаас хүрэх зай</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#e5c583] bg-[#1a202d] px-2.5 py-1 rounded-md border border-[#2b3447] shrink-0">
                    {poi.distance}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#141924] border border-[#242b3b] text-xs text-[#9aa2b2] flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span>Хотхоны урд талаар төв замын шулуун орц, гарцтай тул түгжрэл багатай зорчих боломжтой.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
