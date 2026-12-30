import React from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ExternalLink,
  MessageCircle,
  Building2
} from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#0c0e12] relative overflow-hidden border-t border-[#1e2330]">
      {/* Decorative ambient gradient */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#c5a880]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b202a] border border-[#c5a880]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5" />
            Бидэнтэй холбогдох
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Борлуулалтын <span className="gold-gradient-text">Алба</span>
          </h2>
          <p className="text-base sm:text-lg text-[#9da5b4] font-light leading-relaxed">
            URTU TOWN төслийн байр захиалга, өрөөний сонголт, төлбөрийн нөхцөлийн талаар дэлгэрэнгүй мэдээлэл авахыг хүсвэл манай албан ёсны сошиал хуудсуудаар шууд холбогдоно уу.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Location */}
          <div className="p-8 rounded-2xl bg-[#121620] border border-[#232938] shadow-xl flex flex-col justify-between hover:border-[#c5a880]/40 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1c2230] border border-[#2d374a] text-[#d4af37] flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#828c9e] font-semibold mb-1">
                  Төслийн байршил
                </h4>
                <p className="text-base text-white font-medium">
                  {PROJECT_INFO.locationBrief}
                </p>
                <span className="text-xs text-[#9aa3b2] block mt-1">Улаанбаатар хот</span>
              </div>
            </div>
            <div className="pt-6 border-t border-[#1f2636] mt-6">
              <span className="text-xs text-[#d4af37] font-medium flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                Амгалан өртөөний хойд талд
              </span>
            </div>
          </div>

          {/* Working hours */}
          <div className="p-8 rounded-2xl bg-[#121620] border border-[#232938] shadow-xl flex flex-col justify-between hover:border-[#c5a880]/40 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1c2230] border border-[#2d374a] text-[#d4af37] flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#828c9e] font-semibold mb-1">
                  Ажлын цагийн хуваарь
                </h4>
                <p className="text-base text-white font-medium">Даваа – Бямба: 09:00 – 19:00</p>
                <span className="text-xs text-[#9aa3b2] block mt-1">Ням гарагт: 10:00 – 18:00</span>
              </div>
            </div>
            <div className="pt-6 border-t border-[#1f2636] mt-6">
              <span className="text-xs text-[#cbd5e1] font-medium">
                Борлуулалтын зөвлөхүүд ажиллаж байна
              </span>
            </div>
          </div>

          {/* Direct Consultation / Social */}
          <div className="p-8 rounded-2xl bg-[#121620] border border-[#232938] shadow-xl flex flex-col justify-between hover:border-[#c5a880]/40 transition-colors md:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1c2230] border border-[#2d374a] text-[#d4af37] flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#828c9e] font-semibold mb-1">
                  Шууд холбогдох
                </h4>
                <p className="text-base text-white font-medium">
                  Сошиал сувгаар зөвлөгөө авах
                </p>
                <span className="text-xs text-[#9aa3b2] block mt-1">
                  Facebook болон Instagram хуудсаар чат бичих боломжтой
                </span>
              </div>
            </div>
            <div className="pt-6 border-t border-[#1f2636] mt-6">
              <span className="text-xs text-[#e5c583] font-medium">
                Түргэн шуурхай хариу мэдээлэл
              </span>
            </div>
          </div>
        </div>

        {/* Official Social Media Channels Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#141924] via-[#161c28] to-[#141924] border border-[#c5a880]/30 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#d4af37] font-bold block mb-1">
                АЛБАН ЁСНЫ СУВГУУД
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                URTU TOWN төслийн албан ёсны хуудсууд
              </h3>
              <p className="text-xs sm:text-sm text-[#9da5b4] mt-1">
                Шинэ мэдээлэл, бүтээн байгуулалтын явцыг сошиал хуудсаас цаг алдалгүй аваарай.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
              {/* Facebook Button */}
              <a
                href={PROJECT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-[#1877f2] hover:bg-[#166fe5] text-white font-bold text-xs shadow-lg hover:shadow-[#1877f2]/25 hover:scale-105 active:scale-95 transition-all"
              >
                <span className="w-5 h-5 rounded-full bg-white text-[#1877f2] flex items-center justify-center text-xs font-black">f</span>
                <span>Facebook хуудас</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              {/* Instagram Button */}
              <a
                href={PROJECT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 text-white font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <span className="w-5 h-5 rounded-full bg-white text-[#e1306c] flex items-center justify-center text-[10px] font-black">IG</span>
                <span>Instagram хуудас</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
