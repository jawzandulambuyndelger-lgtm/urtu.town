import React, { useState, useRef, useEffect } from 'react';
import { Layers, ZoomIn, ZoomOut, RotateCcw, X, Box, Phone, ExternalLink, Sparkles } from 'lucide-react';
import { APARTMENTS, type Apartment } from '../data/apartments';
import { Residence3DModal } from './Residence3DModal';

interface ApartmentSelectorProps {
  onSelectUnitForContact: (unitName: string) => void;
  selectedBlockFilter?: string | null;
}

export const ApartmentSelector: React.FC<ApartmentSelectorProps> = ({
  onSelectUnitForContact,
  selectedBlockFilter
}) => {
  const [activeBlock, setActiveBlock] = useState<'A блок' | 'B блок'>(
    selectedBlockFilter === 'B блок' ? 'B блок' : 'A блок'
  );
  const [selectedRoomCount, setSelectedRoomCount] = useState<number>(2);
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [selected3DUnit, setSelected3DUnit] = useState<Apartment | null>(null);
  const [lightboxApartment, setLightboxApartment] = useState<Apartment | null>(null);
  const [showMasterFloorModal, setShowMasterFloorModal] = useState<boolean>(false);

  // Sync selected block filter from 3D town model
  useEffect(() => {
    if (selectedBlockFilter === 'A блок' || selectedBlockFilter === 'B блок') {
      setActiveBlock(selectedBlockFilter);
      if (selectedBlockFilter === 'A блок') {
        setSelectedRoomCount(2);
      }
    }
  }, [selectedBlockFilter]);

  // Lightbox Zoom & Pan State
  const [lightboxZoom, setLightboxZoom] = useState<number>(1.0);
  const [lightboxPan, setLightboxPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const isPanningLightboxRef = useRef<boolean>(false);
  const lightboxPanStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (lightboxApartment) {
      setLightboxZoom(1.0);
      setLightboxPan({ x: 0, y: 0 });
    }
  }, [lightboxApartment]);

  const handleLightboxZoom = (delta: number) => {
    setLightboxZoom((prev) => Math.min(4.0, Math.max(0.7, Number((prev + delta).toFixed(2)))));
  };

  const handleLightboxReset = () => {
    setLightboxZoom(1.0);
    setLightboxPan({ x: 0, y: 0 });
  };

  const handleLightboxWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    handleLightboxZoom(delta);
  };

  const handleLightboxMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    isPanningLightboxRef.current = true;
    lightboxPanStartRef.current = {
      x: e.clientX - lightboxPan.x,
      y: e.clientY - lightboxPan.y
    };
  };

  const handleLightboxMouseMove = (e: React.MouseEvent) => {
    if (!isPanningLightboxRef.current) return;
    setLightboxPan({
      x: e.clientX - lightboxPanStartRef.current.x,
      y: e.clientY - lightboxPanStartRef.current.y
    });
  };

  const handleLightboxMouseUp = () => {
    isPanningLightboxRef.current = false;
  };

  // Filter apartments
  const filteredApartments = APARTMENTS.filter(apt => {
    const matchesBlock = apt.block === activeBlock;
    const matchesRoom = apt.rooms === selectedRoomCount;
    return matchesBlock && matchesRoom;
  });

  // Calculate available room counts for filter buttons
  const blockUnits = APARTMENTS.filter(apt => apt.block === activeBlock);
  const count1Room = blockUnits.filter(a => a.rooms === 1).length;
  const count2Room = blockUnits.filter(a => a.rooms === 2).length;
  const count3Room = blockUnits.filter(a => a.rooms === 3).length;

  return (
    <section id="homes" className="paper border-t border-[#1e2434] bg-[#0c0f16]">
      <div className="explore">
        <small>Орон сууцны 3D төлөвлөлт</small>
        <h2>Өрөөний сонголт</h2>

        {/* Toolbar: Switch block + floor dropdown + floor plan button */}
        <div className="home-options">
          {/* Switch block buttons */}
          <div className="switch-block">
            <button
              aria-pressed={activeBlock === 'A блок'}
              onClick={() => {
                setActiveBlock('A блок');
                setSelectedRoomCount(2);
              }}
            >
              <span>A блок</span>
            </button>
            <button
              aria-pressed={activeBlock === 'B блок'}
              onClick={() => {
                setActiveBlock('B блок');
              }}
            >
              <span>B блок</span>
            </button>
          </div>

          {/* Floor selection dropdown */}
          <label className="flex items-center">
            <select
              value={selectedFloor}
              onChange={(e) => setSelectedFloor(e.target.value)}
              aria-label="Давхар сонгох"
            >
              <option value="all">Бүх давхар</option>
              {Array.from({ length: 14 }, (_, i) => i + 1).map(f => (
                <option key={f} value={f.toString()}>{f}-р давхар</option>
              ))}
            </select>
          </label>

          {/* View floor plan button */}
          <button className="view-plan" onClick={() => setShowMasterFloorModal(true)}>
            <Layers className="w-4 h-4 text-[#d4af37]" />
            <span>Давхрын зураг</span>
          </button>
        </div>

        {/* Room filter tabs with counts */}
        <div className="room-filter">
          {count1Room > 0 && (
            <button
              aria-pressed={selectedRoomCount === 1}
              onClick={() => setSelectedRoomCount(1)}
            >
              1 өрөө байр <span>{count1Room} сонголт</span>
            </button>
          )}

          {count2Room > 0 && (
            <button
              aria-pressed={selectedRoomCount === 2}
              onClick={() => setSelectedRoomCount(2)}
            >
              2 өрөө байр <span>{count2Room} сонголт</span>
            </button>
          )}

          {count3Room > 0 && (
            <button
              aria-pressed={selectedRoomCount === 3}
              onClick={() => setSelectedRoomCount(3)}
            >
              3 өрөө байр <span>{count3Room} сонголт</span>
            </button>
          )}
        </div>

        {/* Home Cards Grid */}
        <div className="home-cards">
          {filteredApartments.map((apt) => (
            <article key={apt.id} className="home-card group">
              {/* Card Preview */}
              <button
                className="card-preview"
                onClick={() => setLightboxApartment(apt)}
                aria-label={`${apt.title} зураг томруулах`}
              >
                <img
                  src={apt.image}
                  alt={apt.title}
                  loading="lazy"
                />
                <span className="room-badge">{apt.rooms} өрөө</span>
                <div className="zoom-icon">
                  <ZoomIn className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Card Body */}
              <div className="card-body">
                <div>
                  <div className="card-heading-row">
                    <h3>{apt.block} · {apt.code}</h3>
                    <span className={`block-tag ${apt.block === 'A блок' ? 'blue' : 'white'}`}>
                      {apt.block}
                    </span>
                  </div>

                  <strong className="unit-area">{apt.area.toFixed(2)} м²</strong>

                  {/* Room Breakdown summary */}
                  <div className="space-y-1 mb-2">
                    {apt.breakdown.slice(0, 3).map((r, i) => (
                      <p key={i}>
                        <span>{r.name}</span>
                        <b>{r.area.toFixed(2)} м²</b>
                      </p>
                    ))}
                    <p>
                      <span>Тагт</span>
                      <b>Шилэн хашлагатай</b>
                    </p>
                  </div>
                </div>

                {/* 3D Model Viewer Trigger */}
                <button
                  className="view-3d-btn"
                  onClick={() => setSelected3DUnit(apt)}
                >
                  <Box className="w-4 h-4 text-[#d4af37]" />
                  <span>3D загвар үзэх</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* APARTMENT LIGHTBOX MODAL */}
        {lightboxApartment && (
          <div className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 select-none">
            <div className="relative w-full max-w-5xl h-[92vh] max-h-[900px] bg-[#10141f] border border-[#263146] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between p-3.5 sm:p-4 border-b border-[#202737] bg-[#151b2a] gap-2 shrink-0">
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg font-heading flex items-center gap-2">
                    {lightboxApartment.title}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#f5d77f] border border-[#d4af37]/40 font-mono">
                      {lightboxApartment.area.toFixed(2)} м²
                    </span>
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#9aa2b1] mt-0.5">
                    {lightboxApartment.block} · {lightboxApartment.orientation} зүг чиглэлтэй архитектур эх зураг
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Zoom Controls */}
                  <div className="flex items-center bg-[#1b2334] border border-[#28354e] rounded-xl p-1 gap-1">
                    <button
                      onClick={() => handleLightboxZoom(-0.25)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="Жижигрүүлэх (-)"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono px-1.5 text-[#f5d77f] min-w-[42px] text-center font-semibold">
                      {Math.round(lightboxZoom * 100)}%
                    </span>
                    <button
                      onClick={() => handleLightboxZoom(0.25)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="Томруулах (+)"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleLightboxReset}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="Анхны хэмжээ"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Open in new tab */}
                  <a
                    href={lightboxApartment.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1b2334] hover:bg-[#253046] border border-[#28354e] text-xs text-slate-200 transition-colors"
                    title="Эх зургийг бүтэн хэмжээгээр нээх"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Бүтнээр нээх</span>
                  </a>

                  {/* 3D Model CTA */}
                  <button
                    onClick={() => {
                      const apt = lightboxApartment;
                      setLightboxApartment(null);
                      setSelected3DUnit(apt);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89658] text-[#0c0e12] font-bold text-xs shadow hover:brightness-110 active:scale-98 transition-all"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>3D Загвар</span>
                  </button>

                  {/* Close button */}
                  <button
                    onClick={() => setLightboxApartment(null)}
                    className="w-8 h-8 rounded-xl bg-[#1e2636] hover:bg-[#2c374d] text-white flex items-center justify-center transition-colors"
                    title="Хаах"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Zoom/Pan Canvas */}
              <div 
                className="flex-1 bg-radial from-[#121824] via-[#090c12] to-[#040608] relative overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing"
                onWheel={handleLightboxWheel}
                onMouseDown={handleLightboxMouseDown}
                onMouseMove={handleLightboxMouseMove}
                onMouseUp={handleLightboxMouseUp}
                onMouseLeave={handleLightboxMouseUp}
              >
                {/* Floating hint */}
                <div className="absolute top-4 left-4 z-10 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
                  <Sparkles className="w-3 h-3 text-[#d4af37]" />
                  <span>Хулганы дугуйгаар томруулах · Чирж шилжүүлэх</span>
                </div>

                <div
                  className="transition-transform duration-75 ease-out flex items-center justify-center"
                  style={{
                    transform: `translate(${lightboxPan.x}px, ${lightboxPan.y}px) scale(${lightboxZoom})`,
                    transformOrigin: 'center center',
                    willChange: 'transform'
                  }}
                >
                  <div className="bg-white rounded-xl p-3 sm:p-5 shadow-[0_20px_70px_rgba(0,0,0,0.85)] border border-white/20 inline-block max-w-[85vw] max-h-[75vh]">
                    <img
                      src={lightboxApartment.image}
                      alt={lightboxApartment.title}
                      draggable={false}
                      className="max-w-[760px] max-h-[760px] w-auto h-auto object-contain block pointer-events-none select-none drop-shadow"
                      style={{ imageRendering: '-webkit-optimize-contrast' }}
                    />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-3.5 sm:p-4 bg-[#151b2a] border-t border-[#202737] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#cbd5e1]">
                  <span className="font-semibold text-[#d4af37]">Өрөөний талбай:</span>
                  {lightboxApartment.breakdown.map((r, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-[#1e2538] border border-[#2b354e]">
                      {r.name}: <strong className="text-white">{r.area} м²</strong>
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const title = lightboxApartment.title;
                    setLightboxApartment(null);
                    onSelectUnitForContact(title);
                  }}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b89658] text-[#0c0e12] font-bold text-xs sm:text-sm shadow-lg hover:scale-102 active:scale-98 transition-all shrink-0 inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Энэ сууцанд зөвлөгөө авах
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MASTER FLOOR PLAN MODAL */}
        {showMasterFloorModal && (
          <div className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 select-none">
            <div className="relative w-full max-w-5xl h-[92vh] max-h-[900px] bg-[#121622] border border-[#263146] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              <div className="flex flex-wrap items-center justify-between p-3.5 sm:p-4 border-b border-[#202737] bg-[#151b2a] gap-2 shrink-0">
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg font-heading">
                    Давхрын нэгдсэн зохион байгуулалт (Floor Master Plan)
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#9aa2b1] mt-0.5">
                    A Блокын нэг давхарт байрлах 7 айлын 2 өрөө сууцууд (44.00 м² - 56.09 м²)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="/images/floor_master_plan.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1b2334] hover:bg-[#253046] border border-[#28354e] text-xs text-slate-200 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Бүтнээр нээх</span>
                  </a>
                  <button
                    onClick={() => setShowMasterFloorModal(false)}
                    className="w-8 h-8 rounded-xl bg-[#1e2636] hover:bg-[#2c374d] text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-radial from-[#121824] via-[#090c12] to-[#040608] p-4 flex items-center justify-center overflow-auto">
                <div className="bg-white rounded-xl p-3 sm:p-4 shadow-2xl border border-white/20 inline-block max-w-[92vw] max-h-[76vh]">
                  <img
                    src="/images/floor_master_plan.jpg"
                    alt="Давхрын нэгдсэн зохион байгуулалт"
                    className="max-w-[760px] max-h-[72vh] w-auto h-auto object-contain rounded-lg drop-shadow"
                  />
                </div>
              </div>

              <div className="p-3.5 bg-[#151b2a] border-t border-[#202737] flex items-center justify-between shrink-0">
                <span className="text-xs text-[#8e98a8]">
                  URTU TOWN · Бүрэн цутгамал хийцлэлтэй 4 блок хотхон
                </span>
                <button
                  onClick={() => setShowMasterFloorModal(false)}
                  className="px-4 py-1.5 rounded-lg bg-[#202737] text-white text-xs font-semibold hover:bg-[#2b354a]"
                >
                  Хаах
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3D RESIDENCE UNIT MODAL (KHOTOL KHOTKHON EXACT 3D ROOM VIEWER) */}
        <Residence3DModal
          isOpen={!!selected3DUnit}
          onClose={() => setSelected3DUnit(null)}
          apartment={selected3DUnit}
          allApartments={APARTMENTS}
          onSelectApartment={(apt) => setSelected3DUnit(apt)}
          selectedFloor={selectedFloor === 'all' ? '2' : selectedFloor}
          onBackToTour={() => {
            setSelected3DUnit(null);
            const tour = document.getElementById('tour');
            if (tour) tour.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </div>
    </section>
  );
};
