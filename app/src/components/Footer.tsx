import React from 'react';
import { ArrowUp, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08090d] border-t border-[#1a1f29] pt-16 pb-12 relative text-[#8e98a8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#c5a880]/40 bg-[#141822] p-1 flex items-center justify-center">
                <img
                  src="/images/logo_badge.jpg"
                  alt="URTU TOWN Logo"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl text-white tracking-wider">
                  URTU<span className="text-[#d4af37]">TOWN</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#9ca3af] font-medium -mt-1">
                  {PROJECT_INFO.subname}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#8c95a6] leading-relaxed">
              Таны амьдралын шинэ орон зай – Орчин үеийн архитектур, чанар стандартыг хослуулсан орон сууцны цогцолбор.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#a3adbf]">
              <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
              <span>{PROJECT_INFO.locationBrief}</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Шуурхай холбоосууд
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-[#d4af37] transition-colors">Төслийн тухай</a>
              </li>
              <li>
                <a href="#tour-360" className="hover:text-[#d4af37] transition-colors">3D Хотхон & 360° тойрон харах</a>
              </li>
              <li>
                <a href="#apartments" className="hover:text-[#d4af37] transition-colors">Өрөөний сонголт (1-3 өрөө)</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#d4af37] transition-colors">Яагаад URTU TOWN гэж?</a>
              </li>
              <li>
                <a href="#specs" className="hover:text-[#d4af37] transition-colors">Техникийн үзүүлэлтүүд</a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#d4af37] transition-colors">Байршил & Дэд бүтэц</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Specifications summary */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Чанарын үзүүлэлт
            </h4>
            <ul className="space-y-2 text-xs text-[#8c95a6]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Бүрэн цутгамал хийцлэл</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Галд тэсвэртэй чулуун хөвөн</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Орчин үеийн металл фасад</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Шилэн хашлагатай тагт</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Social & Back to Top */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Сошиал сувгууд
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href={PROJECT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#121620] hover:bg-[#1a202c] border border-[#232938] hover:border-[#1877f2]/50 text-xs text-white flex items-center justify-between transition-colors"
              >
                <span>Facebook /urtutown</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8c95a6]" />
              </a>
              <a
                href={PROJECT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#121620] hover:bg-[#1a202c] border border-[#232938] hover:border-[#e1306c]/50 text-xs text-white flex items-center justify-between transition-colors"
              >
                <span>Instagram @urtutown</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8c95a6]" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181d28] hover:bg-[#222938] text-xs text-[#cbd5e1] hover:text-white border border-[#2b3345] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Дээш очих</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-[#181d28] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#70798a]">
          <p>© {new Date().getFullYear()} URTU TOWN. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p className="text-[11px] text-[#606979]">
            Мэдээллийн эх сурвалж: URTU TOWN албан ёсны танилцуулга
          </p>
        </div>
      </div>
    </footer>
  );
};
