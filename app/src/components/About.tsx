import React from 'react';
import { Sparkles, LayoutGrid, Sun, Trees, ArrowUpRight } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const About: React.FC = () => {
  return (
    <section id="about" className="pt-24 bg-[#0c0e12] relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c5a880]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#3b4252]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Pill & Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171b24] border border-[#c5a880]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Төслийн тухай
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            {PROJECT_INFO.aboutTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#9da5b4] font-light leading-relaxed">
            URTU TOWN нь Улаанбаатар хотын Баянзүрх дүүргийн 12-р хороонд, Амгалан өртөөний хойд талд сүндэрлэж буй орчин үеийн архитектур, чанар стандартыг хослуулсан дээд зэрэглэлийн орон сууцны цогцолбор юм.
          </p>
        </div>

        {/* Editorial Grid: Visual + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Visual Column */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-[#232938] group shadow-2xl">
              <img
                src="/images/sunset_aerial_amgalan.jpg"
                alt="URTU TOWN төслийн байгалийн панорама"
                className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e12]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="px-2.5 py-1 rounded bg-[#d4af37] text-[#0c0e12] font-black text-xs uppercase tracking-wider">
                    Амгалан өртөөний хойд талд
                  </span>
                  <h3 className="text-white text-xl font-bold mt-2 font-heading">
                    Нар жаргах байгалийн цэлгэр харагдац
                  </h3>
                </div>
              </div>
            </div>

          </div>

          {/* Copy & Narrative Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#12161f] border border-[#242b3b] shadow-xl relative">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#c5a880]/15 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Эрчим хүчний хэмнэлт</h4>
                    <p className="text-sm leading-relaxed text-[#a0a8b6] mt-0.5">
                      Нийтийн эзэмшлийн талбайн гэрэлтүүлгийг нарны панелаар шийдсэн нь СӨХ-ийн зардлыг бууруулах давуу талтай.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#c5a880]/15 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <Trees className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Аюулгүй тоглоомын талбай</h4>
                    <p className="text-sm leading-relaxed text-[#a0a8b6] mt-0.5">
                      Хүүхдийн тоглоомын талбай болон 3×3 сагсан бөмбөгийн талбайг хотхон дотроо төлөвлөсөн.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#c5a880]/15 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Ухаалаг өрөөний зохион байгуулалт</h4>
                    <p className="text-sm leading-relaxed text-[#a0a8b6] mt-0.5">
                      Ашиггүй талбай багатай, 22–79 м² талбайтай 1–3 өрөөний олон төрлийн сонголттой. 3 өрөө сууцнууд мастер унтлагын өрөөтэй.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="#homes"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#d4af37] hover:text-[#fcebc7] uppercase tracking-wider group"
                >
                  <span>Өрөөний сонголтуудыг үзэх</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
