import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Maximize2, 
  Minimize2, 
  Eye, 
  Sofa, 
  Layers, 
  Building2, 
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Columns,
  Sparkles
} from 'lucide-react';
import { type Apartment } from '../data/apartments';
import { PROJECT_INFO } from '../data/projectData';
import { getApartment3DLayout } from '../data/residence3DLayouts';
import { buildApartment3DModel } from '../utils/residence3DBuilder';

interface Residence3DModalProps {
  isOpen: boolean;
  onClose: () => void;
  apartment: Apartment | null;
  allApartments: Apartment[];
  onSelectApartment: (apt: Apartment) => void;
  selectedFloor?: string;
  onBackToTour: () => void;
}

interface ScreenPin {
  index: number;
  name: string;
  area: number;
  x: number;
  y: number;
  visible: boolean;
}

export const Residence3DModal: React.FC<Residence3DModalProps> = ({
  isOpen,
  onClose,
  apartment,
  allApartments,
  onSelectApartment,
  selectedFloor = '2',
  onBackToTour
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roomFilter, setRoomFilter] = useState<number | 'all'>('all');
  const [activeRoomIndex, setActiveRoomIndex] = useState<number | null>(null);
  const [isFurnished, setIsFurnished] = useState<boolean>(true);
  const [displayMode, setDisplayMode] = useState<'3d' | 'split' | 'blueprint'>('3d');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [pins, setPins] = useState<ScreenPin[]>([]);

  // Interactive Blueprint Zoom & Pan State
  const [blueprintZoom, setBlueprintZoom] = useState<number>(1.0);
  const [blueprintPan, setBlueprintPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const isPanningBlueprintRef = useRef<boolean>(false);
  const blueprintPanStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const furnitureGroupRef = useRef<THREE.Group | null>(null);
  const highlightsMapRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const blueprintPlaneRef = useRef<THREE.Mesh | null>(null);
  const reqIdRef = useRef<number | null>(null);

  // Camera animation refs
  const currentLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.4, 0));
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.4, 0));
  const sphericalRef = useRef<{ radius: number; theta: number; phi: number }>({
    radius: 18,
    theta: Math.PI / 4,
    phi: Math.PI / 3.4
  });
  const targetSphericalRef = useRef<{ radius: number; theta: number; phi: number }>({
    radius: 18,
    theta: Math.PI / 4,
    phi: Math.PI / 3.4
  });

  const isDraggingRef = useRef<boolean>(false);
  const prevMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Current apartment 3D layout (Single source of truth for both 3D pins and description list)
  const layout = apartment ? getApartment3DLayout(apartment) : null;

  // Filter apartments by block and room count for left column
  const blockApartments = allApartments.filter(
    a => !apartment || a.block === apartment.block
  );
  const displayApartments = blockApartments.filter(
    a => roomFilter === 'all' || a.rooms === roomFilter
  );

  // Initialize or update Three.js scene when apartment changes
  useEffect(() => {
    if (!isOpen || !apartment || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 580;

    // SCENE
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0c1018);

    // CAMERA
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 200);
    cameraRef.current = camera;
    camera.position.set(16, 14, 16);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    rendererRef.current = renderer;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.8);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffaea, 2.6);
    sunLight.position.set(15, 24, 16);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Warm ceiling fill interior light
    const interiorFill = new THREE.PointLight(0xffdfa8, 1.6, 25, 1.4);
    interiorFill.position.set(0, 4.0, 0);
    scene.add(interiorFill);

    // Second soft fill light
    const fillLight = new THREE.DirectionalLight(0x88aacc, 1.0);
    fillLight.position.set(-15, 18, -15);
    scene.add(fillLight);

    // =========================================================================
    // BUILD DEDICATED 3D ARCHITECTURAL MODEL MATCHING EXACT BLUEPRINT
    // =========================================================================
    const layout = getApartment3DLayout(apartment);
    const buildResult = buildApartment3DModel(layout, apartment.image);

    scene.add(buildResult.rootGroup);
    furnitureGroupRef.current = buildResult.furnitureGroup;
    highlightsMapRef.current = buildResult.highlightsMap;
    blueprintPlaneRef.current = buildResult.blueprintPlane;

    // Apply current user toggle state
    buildResult.furnitureGroup.visible = isFurnished;

    // Initial Camera Target & Angle
    const defaultRadius = Math.max(14, Math.hypot(layout.width, layout.depth) * 1.5);
    targetLookAtRef.current.set(0, 0.4, 0);
    currentLookAtRef.current.set(0, 0.4, 0);
    targetSphericalRef.current = { radius: defaultRadius, theta: Math.PI / 4, phi: Math.PI / 3.4 };
    sphericalRef.current = { radius: defaultRadius, theta: Math.PI / 4, phi: Math.PI / 3.4 };
    setActiveRoomIndex(null);

    // POINTER CONTROLS
    const onPointerMove = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        const deltaX = e.clientX - prevMouseRef.current.x;
        const deltaY = e.clientY - prevMouseRef.current.y;

        targetSphericalRef.current.theta -= deltaX * 0.007;
        targetSphericalRef.current.phi = Math.max(
          0.05,
          Math.min(Math.PI / 2.05, targetSphericalRef.current.phi - deltaY * 0.007)
        );

        prevMouseRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetSphericalRef.current.radius = Math.max(
        6,
        Math.min(45, targetSphericalRef.current.radius + e.deltaY * 0.035)
      );
    };

    container.addEventListener('mousemove', onPointerMove);
    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('wheel', onWheel, { passive: false });

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ANIMATE LOOP WITH 3D PIN PROJECTION
    const tempVec = new THREE.Vector3();
    let frameCount = 0;

    const animate = () => {
      reqIdRef.current = requestAnimationFrame(animate);
      frameCount++;

      currentLookAtRef.current.lerp(targetLookAtRef.current, 0.08);

      sphericalRef.current.radius += (targetSphericalRef.current.radius - sphericalRef.current.radius) * 0.08;
      sphericalRef.current.theta += (targetSphericalRef.current.theta - sphericalRef.current.theta) * 0.08;
      sphericalRef.current.phi += (targetSphericalRef.current.phi - sphericalRef.current.phi) * 0.08;

      const r = sphericalRef.current.radius;
      const phi = sphericalRef.current.phi;
      const theta = sphericalRef.current.theta;

      camera.position.x = currentLookAtRef.current.x + r * Math.sin(phi) * Math.sin(theta);
      camera.position.y = currentLookAtRef.current.y + r * Math.cos(phi);
      camera.position.z = currentLookAtRef.current.z + r * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(currentLookAtRef.current);

      renderer.render(scene, camera);

      // Throttled 2D projection calculation for floating room pins (every 2 frames)
      if (frameCount % 2 === 0 && container) {
        const w = container.clientWidth;
        const h = container.clientHeight || 580;
        const projectedPins: ScreenPin[] = layout.zones.map((zone, idx) => {
          tempVec.set(zone.anchor[0], 0.7, zone.anchor[1]);
          tempVec.project(camera);
          const sx = (tempVec.x * 0.5 + 0.5) * w;
          const sy = (-tempVec.y * 0.5 + 0.5) * h;
          const isVisible = tempVec.z < 1 && sx >= 20 && sx <= w - 20 && sy >= 20 && sy <= h - 20;
          return {
            index: idx,
            name: zone.name,
            area: zone.area,
            x: sx,
            y: sy,
            visible: isVisible
          };
        });
        setPins(projectedPins);
      }
    };

    animate();

    return () => {
      if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [isOpen, apartment]);

  // Update furniture visibility
  useEffect(() => {
    if (furnitureGroupRef.current) {
      furnitureGroupRef.current.visible = isFurnished;
    }
  }, [isFurnished]);

  // Handle focusing on a specific room & activating its luminous floor highlight
  const handleFocusRoom = (index: number, _roomName?: string) => {
    if (!apartment || !layout) return;

    if (index === activeRoomIndex) {
      // Reset view
      setActiveRoomIndex(null);
      highlightsMapRef.current.forEach((mesh) => {
        mesh.visible = false;
      });
      const defaultRadius = Math.max(14, Math.hypot(layout.width, layout.depth) * 1.5);
      targetLookAtRef.current.set(0, 0.4, 0);
      targetSphericalRef.current = { radius: defaultRadius, theta: Math.PI / 4, phi: Math.PI / 3.4 };
      return;
    }

    setActiveRoomIndex(index);

    // Direct 1-to-1 index matching (Pin 1 = Item 1, Pin 2 = Item 2, etc.)
    const targetZone = layout.zones[index] || layout.zones[0];

    // Highlight the target room floor mesh
    highlightsMapRef.current.forEach((mesh, name) => {
      mesh.visible = (name === targetZone.name);
    });

    // Smoothly focus camera onto target zone anchor
    targetLookAtRef.current.set(targetZone.anchor[0], 0.5, targetZone.anchor[1]);
    targetSphericalRef.current = {
      radius: Math.max(7, Math.min(13, targetZone.area * 0.75)),
      theta: targetZone.anchor[0] >= 0 ? Math.PI / 3.6 : Math.PI / 2.6,
      phi: Math.PI / 3.2
    };
  };

  const handleZoom = (factor: number) => {
    targetSphericalRef.current.radius = Math.max(
      6,
      Math.min(45, targetSphericalRef.current.radius * factor)
    );
  };

  const handleResetCamera = () => {
    if (!apartment || !layout) return;
    const defaultRadius = Math.max(14, Math.hypot(layout.width, layout.depth) * 1.5);
    targetLookAtRef.current.set(0, 0.4, 0);
    targetSphericalRef.current = { radius: defaultRadius, theta: Math.PI / 4, phi: Math.PI / 3.4 };
    setActiveRoomIndex(null);
    highlightsMapRef.current.forEach((mesh) => {
      mesh.visible = false;
    });
  };

  // Reset zoom & pan when apartment or display mode changes
  useEffect(() => {
    setBlueprintZoom(1.0);
    setBlueprintPan({ x: 0, y: 0 });
  }, [apartment?.id, displayMode]);

  const handleBlueprintZoom = (delta: number) => {
    setBlueprintZoom((prev) => {
      const next = Math.min(4.0, Math.max(0.7, Number((prev + delta).toFixed(2))));
      return next;
    });
  };

  const handleBlueprintSetZoom = (val: number) => {
    setBlueprintZoom(val);
    if (val <= 1.0) {
      setBlueprintPan({ x: 0, y: 0 });
    }
  };

  const handleBlueprintReset = () => {
    setBlueprintZoom(1.0);
    setBlueprintPan({ x: 0, y: 0 });
  };

  const handleBlueprintWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    handleBlueprintZoom(delta);
  };

  const handleBlueprintMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    isPanningBlueprintRef.current = true;
    blueprintPanStartRef.current = {
      x: e.clientX - blueprintPan.x,
      y: e.clientY - blueprintPan.y
    };
  };

  const handleBlueprintMouseMove = (e: React.MouseEvent) => {
    if (!isPanningBlueprintRef.current) return;
    setBlueprintPan({
      x: e.clientX - blueprintPanStartRef.current.x,
      y: e.clientY - blueprintPanStartRef.current.y
    });
  };

  const handleBlueprintMouseUp = () => {
    isPanningBlueprintRef.current = false;
  };

  if (!isOpen || !apartment || !layout) return null;

  return (
    /* FIXED SCREEN-CENTERED LUXURY OVERLAY (Directly pops up on screen without scrolling) */
    <div 
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[1580px] h-[92vh] max-h-[850px] bg-[#0f1420] border border-[#232d40] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-[clamp(240px,20vw,290px)_minmax(0,1fr)_clamp(260px,22vw,320px)] animate-scale-up">
        {/* Dismiss Button */}
        <button
          className="dismiss"
          aria-label="Сууцны загвар хаах"
          onClick={onClose}
          title="Хаах (Esc)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* =====================================================================
            LEFT COLUMN: MODELS (Brand, Room Tabs, Unit List, Blueprint Source)
            ===================================================================== */}
        <div className="models">
          {/* Brand */}
          <div className="model-brand">
            <img src="/images/logo_badge.jpg" alt="URTU TOWN" />
            <span>URTU TOWN</span>
          </div>

          {/* Room Filter Tabs */}
          <div className="model-rooms">
            <button
              aria-pressed={roomFilter === 'all'}
              onClick={() => setRoomFilter('all')}
            >
              Бүгд
            </button>
            <button
              aria-pressed={roomFilter === 1}
              onClick={() => setRoomFilter(1)}
            >
              1 өрөө
            </button>
            <button
              aria-pressed={roomFilter === 2}
              onClick={() => setRoomFilter(2)}
            >
              2 өрөө
            </button>
            <button
              aria-pressed={roomFilter === 3}
              onClick={() => setRoomFilter(3)}
            >
              3 өрөө
            </button>
          </div>

          {/* Unit List */}
          <div className="model-list">
            {displayApartments.map(apt => (
              <button
                key={apt.id}
                aria-pressed={apt.id === apartment.id}
                onClick={() => onSelectApartment(apt)}
              >
                <span>{apt.block} · {apt.code}</span>
                {apt.area.toFixed(2)} м²
              </button>
            ))}
          </div>

          {/* Blueprint Source Preview Card */}
          <button
            className="model-source"
            onClick={() => setDisplayMode(displayMode === 'blueprint' ? '3d' : 'blueprint')}
            title="Эх зураг томруулах"
          >
            <img src={apartment.image} alt={apartment.title} />
            <span>
              <ZoomIn className="w-4 h-4 text-[#d4af37]" />
              {displayMode === 'blueprint' ? '3D загвар руу буцах' : 'Эх зураг томруулах'}
            </span>
          </button>

          {/* Back to 3D Town */}
          <button
            className="back-complex"
            onClick={() => {
              onClose();
              onBackToTour();
            }}
          >
            <Building2 className="w-4 h-4 text-[#d4af37]" />
            <span>3D хотхон руу буцах</span>
          </button>
        </div>

        {/* =====================================================================
            CENTER COLUMN: INDOOR WRAP (3D Canvas, Split View, Blueprint View)
            ===================================================================== */}
        <div className={`indoor-wrap ${isFullscreen ? 'fixed inset-0 z-[110] bg-[#0c1018]' : ''}`}>
          {/* Main 3D WebGL Canvas */}
          <div 
            ref={containerRef} 
            className={`w-full h-full cursor-grab active:cursor-grabbing ${displayMode === 'blueprint' ? 'hidden' : 'block'}`} 
          />

          {/* Interactive Floating 3D Room Pins (Khotol Khotkhon UX) */}
          {displayMode !== 'blueprint' && pins.map((p) => (
            p.visible && (
              <button
                key={p.index}
                className="room-pin group"
                style={{ left: `${p.x}px`, top: `${p.y}px` }}
                aria-pressed={activeRoomIndex === p.index}
                onClick={() => handleFocusRoom(p.index, p.name)}
                title={`${p.index + 1}. ${p.name}`}
              >
                <span>{p.index + 1}</span>
                <span className="pin-tooltip">
                  {p.name} ({p.area.toFixed(2)} м²)
                </span>
              </button>
            )
          ))}

          {/* Split Mode: Side-by-side with actual blueprint */}
          {displayMode === 'split' && (
            <div className="absolute inset-y-4 right-4 w-80 sm:w-[480px] md:w-[560px] rounded-2xl bg-[#0c1018]/95 border border-[#232d40] p-4 shadow-2xl z-20 flex flex-col backdrop-blur-md animate-fade-in">
              <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Архитектур эх зураг
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDisplayMode('blueprint')}
                    className="text-xs text-[#d4af37] hover:text-white px-2.5 py-1 rounded-lg bg-[#d4af37]/10 hover:bg-[#d4af37]/20 border border-[#d4af37]/30 flex items-center gap-1 transition-colors"
                    title="Эх зургийг бүтнээр томруулах"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Бүтнээр томруулах</span>
                  </button>
                  <button
                    onClick={() => setDisplayMode('3d')}
                    className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded bg-white/5"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div 
                className="flex-1 flex items-center justify-center overflow-hidden bg-white rounded-xl p-3 shadow-inner cursor-pointer group relative"
                onClick={() => setDisplayMode('blueprint')}
                title="Томруулж харахын тулд дарна уу"
              >
                <img
                  src={apartment.image}
                  alt={apartment.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-black/80 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg border border-white/20">
                    <ZoomIn className="w-3.5 h-3.5 text-[#d4af37]" />
                    Дарж бүтнээр томруулах
                  </span>
                </div>
              </div>
              <div className="mt-3 text-[11px] text-slate-300 text-center font-medium">
                {apartment.orientation} зүг чиглэлтэй · {apartment.area.toFixed(2)} м²
              </div>
            </div>
          )}

          {/* Blueprint Mode: Full View with Interactive Zoom & Pan */}
          {displayMode === 'blueprint' ? (
            <div className="w-full h-full flex flex-col bg-[#07090e] animate-fade-in select-none relative overflow-hidden">
              {/* Top Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#0e131d] border-b border-[#1c2436] z-20 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                      {apartment.title}
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#d4af37]/15 text-[#f5d77f] border border-[#d4af37]/30">
                        {apartment.area.toFixed(2)} м²
                      </span>
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-400">
                      {apartment.block} · {apartment.orientation} зүгт цонхны байршилтай архитектур эх зураг
                    </p>
                  </div>
                </div>

                {/* Toolbar */}
                <div className="flex items-center gap-2">
                  {/* Preset Buttons */}
                  <div className="hidden sm:flex items-center bg-[#151d2c] border border-[#243149] rounded-xl p-1 gap-1 text-xs">
                    {[
                      { label: '100%', val: 1.0 },
                      { label: '125%', val: 1.25 },
                      { label: '150%', val: 1.5 },
                      { label: '200%', val: 2.0 }
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => handleBlueprintSetZoom(preset.val)}
                        className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                          blueprintZoom === preset.val
                            ? 'bg-[#d4af37] text-black font-bold shadow'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {/* Zoom controls */}
                  <div className="flex items-center bg-[#151d2c] border border-[#243149] rounded-xl p-1 gap-1">
                    <button
                      onClick={() => handleBlueprintZoom(-0.25)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="Жижигрүүлэх (-)"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono px-2 text-[#f5d77f] min-w-[46px] text-center font-semibold">
                      {Math.round(blueprintZoom * 100)}%
                    </span>
                    <button
                      onClick={() => handleBlueprintZoom(0.25)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="Томруулах (+)"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleBlueprintReset}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="Анхны хэмжээнд оруулах"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Open in new tab */}
                  <a
                    href={apartment.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151d2c] hover:bg-[#1e2a3f] border border-[#243149] text-xs text-slate-200 transition-colors"
                    title="Эх зургийг шинэ цонхонд бүтэн хэмжээгээр нээх"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Бүтнээр нээх</span>
                  </a>

                  {/* Switch to 3D */}
                  <button
                    onClick={() => setDisplayMode('3d')}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89658] text-[#0c0e12] font-bold text-xs shadow-lg hover:brightness-110 active:scale-98 transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>3D Загвар үзэх</span>
                  </button>
                </div>
              </div>

              {/* Blueprint Canvas Viewport with Pan & Zoom */}
              <div
                className="flex-1 w-full h-full relative overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing bg-radial from-[#131926] via-[#090c13] to-[#040608]"
                onWheel={handleBlueprintWheel}
                onMouseDown={handleBlueprintMouseDown}
                onMouseMove={handleBlueprintMouseMove}
                onMouseUp={handleBlueprintMouseUp}
                onMouseLeave={handleBlueprintMouseUp}
              >
                {/* Floating Hint */}
                <div className="absolute top-4 left-4 z-10 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
                  <Sparkles className="w-3 h-3 text-[#d4af37]" />
                  <span>Хулганы дугуйгаар томруулж, чирж үзнэ үү</span>
                </div>

                {/* The Enlarged Image Card */}
                <div
                  className="transition-transform duration-75 ease-out flex items-center justify-center select-none"
                  style={{
                    transform: `translate(${blueprintPan.x}px, ${blueprintPan.y}px) scale(${blueprintZoom})`,
                    transformOrigin: 'center center',
                    willChange: 'transform'
                  }}
                >
                  <div className="bg-white rounded-xl p-3 sm:p-5 shadow-[0_25px_80px_rgba(0,0,0,0.85)] border border-white/20 inline-block max-w-[85vw] max-h-[75vh]">
                    <img
                      src={apartment.image}
                      alt={apartment.title}
                      draggable={false}
                      className="max-w-[760px] max-h-[760px] w-auto h-auto object-contain block pointer-events-none drop-shadow select-none"
                      style={{ imageRendering: '-webkit-optimize-contrast' }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Room Specs Bar */}
              <div className="px-4 sm:px-6 py-2.5 bg-[#0c1018] border-t border-[#1a2130] z-20 shrink-0 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#8e99ac] font-medium">Өрөөний хуваарилалт:</span>
                  {apartment.breakdown.map((r, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-lg bg-[#141b29] border border-[#232f46] text-slate-200"
                    >
                      {r.name}: <strong className="text-[#f5d77f] font-semibold">{r.area} м²</strong>
                    </span>
                  ))}
                </div>
                <div className="text-[11px] text-[#717d91]">
                  Нийт цэвэр талбай: <strong className="text-white font-bold">{apartment.area.toFixed(2)} м²</strong>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Indoor Tools Floating Bar */}
              <div className="indoor-tools">
                <button
                  aria-pressed={isFurnished}
                  onClick={() => setIsFurnished(!isFurnished)}
                  title="Тавилга харуулах / нуух"
                >
                  <Sofa className="w-4 h-4 text-[#d4af37]" />
                  <span>{isFurnished ? 'Тавилгатай' : 'Тавилгагүй'}</span>
                </button>



                <button
                  aria-pressed={displayMode === 'split'}
                  onClick={() => setDisplayMode(displayMode === 'split' ? '3d' : 'split')}
                  title="Эх зурагтай зэрэгцүүлж харах"
                >
                  <Columns className="w-4 h-4 text-[#d4af37]" />
                  <span>Зэрэгцүүлж харах</span>
                </button>

                <button
                  onClick={() => setDisplayMode('blueprint')}
                  title="Эх зураг бүтнээр үзэх"
                >
                  <Layers className="w-4 h-4 text-[#d4af37]" />
                  <span>Эх зураг</span>
                </button>
                <span className="drag-tip">360° чирж эргүүлнэ үү</span>
              </div>

              {/* Stage Actions (Zoom in, Zoom out, Reset, Fullscreen) */}
              <div className="stage-actions">
                <button onClick={() => handleZoom(0.82)} title="Томруулах">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={() => handleZoom(1.22)} title="Жижигрүүлэх">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={handleResetCamera} title="Анхны байрлал">
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button onClick={() => setIsFullscreen(!isFullscreen)} title={isFullscreen ? 'Дэлгэц хураах' : 'Бүтэн дэлгэц'}>
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </>
          )}
        </div>

        {/* =====================================================================
            RIGHT COLUMN: ROOM PANEL (Unit Details, Room List, Direct Consultation)
            ===================================================================== */}
        <div className="room-panel">
          <div className="unit-name">
            <span>{apartment.block} · {selectedFloor}-р давхар</span>
            <span className="block-tag open">Захиалга авч байна</span>
          </div>

          <div>
            <h3>{apartment.title}</h3>
            <strong>{apartment.area.toFixed(2)} м²</strong>
          </div>

          <h4>Өрөө сонгох & томруулах</h4>

          {/* Numbered Room List strictly matching 3D pins */}
          <div className="room-list">
            {layout.zones.map((r, idx) => (
              <button
                key={idx}
                aria-pressed={activeRoomIndex === idx}
                onClick={() => handleFocusRoom(idx, r.name)}
              >
                <span className="room-number">{idx + 1}</span>
                <div className="flex-1 flex items-center justify-between">
                  <span>{r.name}</span>
                  <span className="text-xs text-[#94a3b8] font-mono">{r.area.toFixed(2)} м²</span>
                </div>
              </button>
            ))}
          </div>

          {/* Model CTA: Direct Consultation */}
          <div className="model-cta">
            <a
              href={PROJECT_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-social"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Facebook-ээр холбогдох</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <a
              href={PROJECT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#cbd5e1] hover:text-white bg-white/5 hover:bg-white/10"
            >
              <span>Instagram сувгаар бичих</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
