import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/projectData';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'exterior' | 'details' | 'interior' | 'green'>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#090b0e] relative border-t border-[#1d222e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b202a] border border-[#c5a880]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
              <ImageIcon className="w-3.5 h-3.5" />
              Зургийн цомог
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Архитектур & <span className="gold-gradient-text">Дүрслэл</span>
            </h2>
            <p className="text-sm sm:text-base text-[#9aa2b2] mt-2 max-w-xl font-light">
              URTU TOWN төслийн бодит 3D эх зураг, байршлын панорама, өрөөний зохион байгуулалт болон орчны төлөвлөлт.
            </p>
          </div>

          {/* Transparent note regarding placeholders vs project renders */}
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#141822] border border-[#232938] text-xs text-[#8e98a8]">
            <Info className="w-4 h-4 text-[#d4af37] shrink-0" />
            <span>Бодит төслийн зураг болон концепт интерьер дүрслэл</span>
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
          {[
            { id: 'all', label: 'Бүгд' },
            { id: 'exterior', label: 'Экстерьер & Архитектур' },
            { id: 'details', label: 'Барилгын деталь & Хийц' },
            { id: 'interior', label: 'Интерьер төлөвлөлт' },
            { id: 'green', label: 'Ногоон орчин & Дэд бүтэц' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === tab.id
                  ? 'bg-gradient-to-r from-[#c5a880] to-[#b89658] text-[#0c0e12] font-bold shadow-lg'
                  : 'bg-[#121620] hover:bg-[#1a202d] text-[#8e98a8] hover:text-white border border-[#232938]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden bg-[#121620] border border-[#232938] hover:border-[#c5a880]/50 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-[#c5a880]/10 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-[#0a0d14]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e12] via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity" />

                {/* Badge: Project Render vs Inspiration */}
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                    item.isProjectRender
                      ? 'bg-[#d4af37] text-[#0c0e12]'
                      : 'bg-black/80 text-[#cbd5e1] border border-white/20'
                  }`}>
                    {item.isProjectRender ? 'Төслийн эх зураг' : 'Концепт сэдэл'}
                  </span>
                </div>

                <div className="absolute top-3 right-3">
                  <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[11px] text-[#c5a880] font-semibold block mb-0.5">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-white font-bold text-sm sm:text-base leading-snug line-clamp-1 font-heading">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-4 bg-[#121620] border-t border-[#1e2432]">
                <p className="text-xs text-[#8d96a7] line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* LIGHTBOX MODAL */}
        {activeLightboxIndex !== null && filteredItems[activeLightboxIndex] && (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev & Next Controls */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Content Container */}
            <div className="max-w-5xl max-h-[90vh] flex flex-col items-center">
              <img
                src={filteredItems[activeLightboxIndex].src}
                alt={filteredItems[activeLightboxIndex].title}
                className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl mb-4"
              />

              <div className="text-center max-w-2xl px-4">
                <span className="text-xs text-[#d4af37] font-semibold uppercase tracking-wider block mb-1">
                  {filteredItems[activeLightboxIndex].categoryLabel} · {filteredItems[activeLightboxIndex].isProjectRender ? 'URTU TOWN Төслийн зураг' : 'Концепт сэдэл'}
                </span>
                <h3 className="text-white font-bold text-lg font-heading">
                  {filteredItems[activeLightboxIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9aa3b2] mt-1 leading-relaxed">
                  {filteredItems[activeLightboxIndex].caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
