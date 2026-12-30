import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  RotateCw, 
  RotateCcw,
  Eye, 
  Compass, 
  ChevronRight,
  Sun,
  Building2,
  Building,
  Gamepad2,
  Car,
  Navigation,
  ArrowRight,
  Maximize2,
  Minimize2,
  MoveRight,
  CheckCircle2,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';

interface Town3DViewerProps {
  onSelectBlock?: (blockName: string) => void;
}

// Destination metadata for the informative overlay card (matching Khotol Khotkhon experience)
const DESTINATION_INFO: Record<string, {
  title: string;
  category: string;
  badge: string;
  feature: string;
  description: string;
  color: string;
}> = {
  'all': {
    title: 'URTU TOWN – Бүтэн хотхон',
    category: 'ЕРӨНХИЙ ТӨЛӨВЛӨЛТ',
    badge: '4 Блок · 14 давхар',
    feature: 'Бүрэн цутгамал хийцлэл',
    description: 'БЗД 12-р хороо, Амгалан өртөөний хойд талд байрлах төвийн шугам сүлжээнд бүрэн холбогдсон орон сууцны цогцолбор хотхон.',
    color: '#d4af37'
  },
  'A блок': {
    title: 'A Блок',
    category: 'ОРОН СУУЦНЫ БАРИЛГА',
    badge: '14 давхар бүрэн цутгамал',
    feature: '2 өрөө 7 сууцны сонголт',
    description: '1-р давхарт үйлчилгээ, 2-14 давхарт 44.00м² - 56.09м² талбайтай оновчтой төлөвлөлтийн сууцууд.',
    color: '#60a5fa'
  },
  'B блок': {
    title: 'B Блок',
    category: 'ОРОН СУУЦНЫ БАРИЛГА',
    badge: '14 давхар бүрэн цутгамал',
    feature: '1, 2, 3 өрөө 7 сууцны сонголт',
    description: '24.78м² - 79.50м² хооронд 1, 2, 3 өрөөний уужим цэлгэр төлөвлөлттэй сууцууд.',
    color: '#ffffff'
  },
  'play': {
    title: 'Хүүхдийн аюулгүй тоглоомын талбай',
    category: 'ГАДНА ТОХИЖИЛТ',
    badge: 'URTU лого хээтэй резинэн шал',
    feature: '100% аюулгүй зөөлөн хучилт',
    description: 'Хотхоны төв хэсэгт, автомашины хөдөлгөөнөөс бүрэн тусгаарлагдсан URTU лого хээ бүхий зөөлөн резинэн шал, нас бүрийн онцлогт тохирсон тоглоомууд, сагсан бөмбөгийн талбай.',
    color: '#38bdf8'
  },
  'parking': {
    title: 'Ил болон газар доорх дулаан зогсоол',
    category: 'АВТОМАШИНЫ ЗОГСООЛ',
    badge: 'Ил зогсоол & Дулаан граш',
    feature: 'Тусдаа аюулгүй орц, гарц',
    description: 'Хотхоны төв талбайн ил авто зогсоолууд болон цаг агаарын ямар ч нөхцөлд тав тухтай нэвтрэх газар доорх дулаан грашийн тусдаа найдвартай орц гарц.',
    color: '#facc15'
  },
  'gate': {
    title: 'Төв орц, гарцын зохион байгуулалт',
    category: 'ИНЖЕНЕРЧЛЭЛ',
    badge: 'Амгалан төв замтай холбогдох',
    feature: 'Өргөн авто зам & явган зам',
    description: 'Амгалангийн төв замаас саадгүй шууд холбогдох өргөн авто замын орц гарц, иж бүрэн гэрэлтүүлэг, аюулгүй явган хүний зорчих хэсэг.',
    color: '#34d399'
  },
  'C блок': {
    title: 'C Блок',
    category: 'ОРОН СУУЦНЫ БАРИЛГА',
    badge: '14 давхар бүрэн цутгамал',
    feature: 'Тун удахгүй захиалга эхэлнэ',
    description: 'C блок. Төвийн шугам сүлжээнд бүрэн холбогдсон 14 давхар бүрэн цутгамал хийцтэй орон сууц.',
    color: '#38bdf8'
  },
  'D блок': {
    title: 'D Блок',
    category: 'ОРОН СУУЦНЫ БАРИЛГА',
    badge: '14 давхар бүрэн цутгамал',
    feature: 'Тун удахгүй захиалга эхэлнэ',
    description: 'D блок. Төвийн шугам сүлжээнд бүрэн холбогдсон 14 давхар бүрэн цутгамал хийцтэй орон сууц.',
    color: '#38bdf8'
  }
};

// 3D Building Badge metadata for crisp, high-resolution HTML overlay
interface BuildingBadgeData {
  id: string;
  name: string;
  handoverPeriod: string;
  worldPos: THREE.Vector3;
}

const BUILDING_BADGES: BuildingBadgeData[] = [
  {
    id: 'A',
    name: 'A блок',
    handoverPeriod: '2027 оны 1-р улирал',
    worldPos: new THREE.Vector3(24, 38.8, -24)
  },
  {
    id: 'B',
    name: 'B блок',
    handoverPeriod: '2027 оны 3-р улирал',
    worldPos: new THREE.Vector3(-24, 38.8, -24)
  },
  {
    id: 'C',
    name: 'C блок',
    handoverPeriod: '2027 оны 4-р улирал',
    worldPos: new THREE.Vector3(-24, 38.8, 24)
  },
  {
    id: 'D',
    name: 'D блок',
    handoverPeriod: '2028 оны 1-р улирал',
    worldPos: new THREE.Vector3(24, 38.8, 24)
  }
];

const OVERVIEW_CAMERA = { radius: 105, theta: 0.45, phi: Math.PI / 3.4 };

// Helper to generate dynamic rooftop letter discs (Matching Image 1)
function createRooftopLetterDisc(letter: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // 1. Rich golden yellow circle fill
  ctx.fillStyle = '#f5ba13';
  ctx.beginPath();
  ctx.arc(256, 256, 244, 0, Math.PI * 2);
  ctx.fill();

  // 2. Crisp dark rim
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#22262e';
  ctx.stroke();

  // 3. Bold dark letter
  ctx.fillStyle = '#1c1f26';
  ctx.font = '900 270px Montserrat, Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 256, 268);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}



export const Town3DViewer: React.FC<Town3DViewerProps> = ({ onSelectBlock }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPlace, setSelectedPlace] = useState<string>('all');
  const [selectedFloorNum, setSelectedFloorNum] = useState<number>(2);
  const [currentCameraView, setCurrentCameraView] = useState<'orbit' | 'top' | 'sunset' | 'side' | 'ground'>('orbit');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const blocksGroupRef = useRef<THREE.Group | null>(null);
  const beaconGroupRef = useRef<THREE.Group | null>(null);
  const beaconRingRef = useRef<THREE.Mesh | null>(null);
  const beaconBeamRef = useRef<THREE.Mesh | null>(null);
  const billboardBadgesRef = useRef<THREE.Mesh[]>([]);
  const badgeDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const compassNeedleRef = useRef<HTMLDivElement | null>(null);
  const reqIdRef = useRef<number | null>(null);

  // Interaction state
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const mouseDownPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Camera look-at target interpolation (avoids sudden snaps and clipping)
  const currentLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 10, 0));
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 10, 0));

  // Safe spherical coordinates guaranteeing clear views matching Image 1 aerial perspective
  const sphericalRef = useRef({ ...OVERVIEW_CAMERA });
  const targetSphericalRef = useRef({ ...OVERVIEW_CAMERA });

  // Select place destination with safe, unobstructed camera coordinates
  const handleSelectPlace = (placeId: string) => {
    setSelectedPlace(placeId);
    const block = BUILDING_BADGES.find((badge) => badge.name === placeId);

    if (placeId === 'all') {
      targetSphericalRef.current = { ...OVERVIEW_CAMERA };
      targetLookAtRef.current.set(0, 8, 0);
      if (beaconGroupRef.current) beaconGroupRef.current.visible = false;
    } else if (block) {
      const { x, z } = block.worldPos;
      targetSphericalRef.current = { radius: 62, theta: Math.sign(x) * 0.42, phi: Math.PI / 3.5 };
      targetLookAtRef.current.set(x, 18, z);
      if (beaconGroupRef.current) {
        beaconGroupRef.current.position.set(x, 0.15, z);
        beaconGroupRef.current.visible = true;
        updateBeaconColor(block.id === 'A' ? 0x60a5fa : block.id === 'B' ? 0xfacc15 : 0x38bdf8);
      }
      if (block.id === 'A' || block.id === 'B') onSelectBlock?.(block.name);
    } else if (placeId === 'play') {
      // Elevated high-angle view looking straight down the central courtyard (height ~38.5m, above 34m roof height!)
      // Focus target is playground center (0, 2.5, -8). Camera is at x ~2m (clear corridor), z ~35m (South open area).
      targetSphericalRef.current = { radius: 56, theta: 0.05, phi: Math.PI / 3.6 };
      targetLookAtRef.current.set(0, 2.5, -8);
      if (beaconGroupRef.current) {
        beaconGroupRef.current.position.set(0, 0.15, -8);
        beaconGroupRef.current.visible = true;
        updateBeaconColor(0x38bdf8);
      }
    } else if (placeId === 'parking') {
      // Elevated view from the open South field looking at parking and garage entrance
      // Camera is at z ~58m (completely outside of all buildings, which end at z = 36m)
      targetSphericalRef.current = { radius: 48, theta: 0.2, phi: Math.PI / 3.4 };
      targetLookAtRef.current.set(0, 2.0, 20);
      if (beaconGroupRef.current) {
        beaconGroupRef.current.position.set(0, 0.15, 20);
        beaconGroupRef.current.visible = true;
        updateBeaconColor(0xfacc15);
      }
    } else if (placeId === 'gate') {
      // View looking at the entrance road, warehouse, and main access
      targetSphericalRef.current = { radius: 46, theta: 0.15, phi: Math.PI / 3.3 };
      targetLookAtRef.current.set(0, 2.0, 48);
      if (beaconGroupRef.current) {
        beaconGroupRef.current.position.set(0, 0.15, 48);
        beaconGroupRef.current.visible = true;
        updateBeaconColor(0x34d399);
      }
    }
  };

  const updateBeaconColor = (hex: number) => {
    if (beaconRingRef.current && beaconRingRef.current.material instanceof THREE.MeshBasicMaterial) {
      beaconRingRef.current.material.color.setHex(hex);
    }
    if (beaconBeamRef.current && beaconBeamRef.current.material instanceof THREE.MeshBasicMaterial) {
      beaconBeamRef.current.material.color.setHex(hex);
    }
  };

  const handleZoom = (factor: number) => {
    targetSphericalRef.current.radius = Math.max(
      35,
      Math.min(180, targetSphericalRef.current.radius * factor)
    );
  };

  const handleResetCamera = () => {
    handleSelectPlace('all');
    setCameraPreset('orbit');
  };

  // Camera preset views
  const setCameraPreset = (preset: 'orbit' | 'top' | 'sunset' | 'side' | 'ground') => {
    setCurrentCameraView(preset);
    if (preset === 'orbit') {
      targetSphericalRef.current = { ...OVERVIEW_CAMERA };
      targetLookAtRef.current.set(0, 10, 0);
    } else if (preset === 'top') {
      targetSphericalRef.current = { radius: 120, theta: Math.PI / 2, phi: 0.05 };
      targetLookAtRef.current.set(0, 0, 0);
    } else if (preset === 'sunset') {
      targetSphericalRef.current = { radius: 125, theta: 0.3, phi: Math.PI / 3.5 };
      targetLookAtRef.current.set(0, 12, 0);
    } else if (preset === 'side') {
      targetSphericalRef.current = { radius: 105, theta: -Math.PI / 4, phi: Math.PI / 3.2 };
      targetLookAtRef.current.set(0, 10, 0);
    } else if (preset === 'ground') {
      targetSphericalRef.current = { radius: 48, theta: 0.2, phi: Math.PI / 2.3 };
      targetLookAtRef.current.set(0, 3, 0);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 580;

    // SCENE (Bright sunny sky matching Image 1)
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x7da5cd);
    scene.fog = new THREE.FogExp2(0x8cb6db, 0.0018);

    // CAMERA (near 0.2 to prevent near-plane clipping)
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.2, 1000);
    cameraRef.current = camera;
    camera.position.set(75, 55, 75);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    rendererRef.current = renderer;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // LIGHTING (Golden hour sun from East-South-East casting shadows to West, matching Image 1)
    const ambientLight = new THREE.AmbientLight(0x8aa2ba, 1.35);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffeaaf, 3.4);
    sunLight.position.set(110, 75, 45);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 380;
    const d = 90;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x476332, 0.95);
    scene.add(hemiLight);

    const courtyardPoint = new THREE.PointLight(0xffbe55, 1.8, 80, 1.2);
    courtyardPoint.position.set(0, 12, 0);
    scene.add(courtyardPoint);

    // =========================================================================
    // ENVIRONMENT & SURROUNDINGS (Matching Image 1 & 2 Aerial Photo)
    // =========================================================================
    const envGroup = new THREE.Group();
    scene.add(envGroup);

    // 1. Vast Green Grassy Meadow
    const grassGeo = new THREE.PlaneGeometry(420, 420);
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x487a2a,
      roughness: 0.95,
      metalness: 0.05
    });
    const grassMesh = new THREE.Mesh(grassGeo, grassMat);
    grassMesh.rotation.x = -Math.PI / 2;
    grassMesh.receiveShadow = true;
    envGroup.add(grassMesh);

    // 2. Central Courtyard Asphalt Compound
    const compoundGeo = new THREE.PlaneGeometry(48, 92);
    const compoundMat = new THREE.MeshStandardMaterial({
      color: 0x22262d,
      roughness: 0.85,
      metalness: 0.15
    });
    const compoundMesh = new THREE.Mesh(compoundGeo, compoundMat);
    compoundMesh.rotation.x = -Math.PI / 2;
    compoundMesh.position.set(0, 0.04, 0);
    compoundMesh.receiveShadow = true;
    envGroup.add(compoundMesh);

    // 3. Perimeter Ring Roads & South Entrance Road
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x272c36, roughness: 0.85 });
    
    // West outer road
    const roadW = new THREE.Mesh(new THREE.PlaneGeometry(10, 105), roadMat);
    roadW.rotation.x = -Math.PI / 2;
    roadW.position.set(-36, 0.05, 0);
    roadW.receiveShadow = true;
    envGroup.add(roadW);

    // East outer road
    const roadE = new THREE.Mesh(new THREE.PlaneGeometry(10, 105), roadMat);
    roadE.rotation.x = -Math.PI / 2;
    roadE.position.set(36, 0.05, 0);
    roadE.receiveShadow = true;
    envGroup.add(roadE);

    // North outer road
    const roadN = new THREE.Mesh(new THREE.PlaneGeometry(82, 10), roadMat);
    roadN.rotation.x = -Math.PI / 2;
    roadN.position.set(0, 0.05, -46);
    roadN.receiveShadow = true;
    envGroup.add(roadN);

    // South main entrance avenue
    const roadS = new THREE.Mesh(new THREE.PlaneGeometry(14, 45), roadMat);
    roadS.rotation.x = -Math.PI / 2;
    roadS.position.set(0, 0.05, 52);
    roadS.receiveShadow = true;
    envGroup.add(roadS);

    // 4. Car helper & Parking rows
    const carColors = [0xd32f2f, 0x1976d2, 0x388e3c, 0xfbc02d, 0x212121, 0xeeeeee, 0x7b1fa2, 0x0288d1];
    const carBodyGeo = new THREE.BoxGeometry(2.1, 1.25, 4.2);
    const carRoofGeo = new THREE.BoxGeometry(1.9, 0.85, 2.2);
    const carGlassMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.1, metalness: 0.9 });
    const whiteLineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const lineGeo = new THREE.PlaneGeometry(0.25, 4.4);

    const createParkedCar = (x: number, z: number, rotY = 0, colorIdx = 0) => {
      const carGroup = new THREE.Group();
      carGroup.position.set(x, 0, z);
      carGroup.rotation.y = rotY;

      const bodyMat = new THREE.MeshStandardMaterial({
        color: carColors[colorIdx % carColors.length],
        roughness: 0.35,
        metalness: 0.65
      });
      const body = new THREE.Mesh(carBodyGeo, bodyMat);
      body.position.y = 0.65;
      body.castShadow = true;
      body.receiveShadow = true;
      carGroup.add(body);

      const roof = new THREE.Mesh(carRoofGeo, carGlassMat);
      roof.position.set(0, 1.5, -0.2);
      roof.castShadow = true;
      carGroup.add(roof);

      envGroup.add(carGroup);
    };

    // Central South Parking (Between Tower B and Tower C - Matching Image 1)
    for (let i = 0; i < 6; i++) {
      const zPos = 18 + i * 4.4;
      createParkedCar(-6.8, zPos, Math.PI / 2, i);
      createParkedCar(6.8, zPos, -Math.PI / 2, i + 3);

      const lineW = new THREE.Mesh(lineGeo, whiteLineMat);
      lineW.rotation.x = -Math.PI / 2;
      lineW.position.set(-6.8, 0.08, zPos - 2.2);
      envGroup.add(lineW);

      const lineE = new THREE.Mesh(lineGeo, whiteLineMat);
      lineE.rotation.x = -Math.PI / 2;
      lineE.position.set(6.8, 0.08, zPos - 2.2);
      envGroup.add(lineE);
    }

    // North Parking along Tower A and D
    for (let i = 0; i < 4; i++) {
      const zPos = -32 + i * 4.4;
      createParkedCar(-13.5, zPos, Math.PI / 2, i + 2);
      createParkedCar(13.5, zPos, -Math.PI / 2, i + 5);
    }

    // Outer West & East Parking (West of B, East of C)
    createParkedCar(-36, 12, 0, 1);
    createParkedCar(-36, 18, 0, 4);
    createParkedCar(-36, 24, 0, 0);
    createParkedCar(36, 12, 0, 2);
    createParkedCar(36, 18, 0, 6);

    // 5. Basketball Court (North Courtyard between A and D)
    const courtGroup = new THREE.Group();
    courtGroup.position.set(0, 0.08, -27);
    const courtGeo = new THREE.PlaneGeometry(16, 11);
    const courtMat = new THREE.MeshStandardMaterial({ color: 0x1b3d54, roughness: 0.75 });
    const courtMesh = new THREE.Mesh(courtGeo, courtMat);
    courtMesh.rotation.x = -Math.PI / 2;
    courtMesh.receiveShadow = true;
    courtGroup.add(courtMesh);

    // Court White Ring & Markings
    const courtLinesGeo = new THREE.RingGeometry(2.2, 2.4, 32);
    const courtLinesMesh = new THREE.Mesh(courtLinesGeo, whiteLineMat);
    courtLinesMesh.rotation.x = -Math.PI / 2;
    courtLinesMesh.position.y = 0.02;
    courtGroup.add(courtLinesMesh);

    // Basketball Hoop
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2c3e50 });
    const hoopPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4), poleMat);
    hoopPole.position.set(0, 2, -5.2);
    courtGroup.add(hoopPole);
    const backboard = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.1), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    backboard.position.set(0, 3.5, -5.0);
    courtGroup.add(backboard);
    const hoopRing = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.04, 8, 16), new THREE.MeshBasicMaterial({ color: 0xe74c3c }));
    hoopRing.rotation.x = Math.PI / 2;
    hoopRing.position.set(0, 3.2, -4.6);
    courtGroup.add(hoopRing);
    envGroup.add(courtGroup);

    // 6. Children's Playground (South of Basketball court)
    const playGroup = new THREE.Group();
    playGroup.position.set(0, 0.08, -13);
    playGroup.userData = { placeId: 'play' };

    const playBaseGeo = new THREE.PlaneGeometry(16, 14);
    const playBaseMat = new THREE.MeshStandardMaterial({
      color: 0x156d82,
      roughness: 0.8,
      metalness: 0.05
    });
    const playBase = new THREE.Mesh(playBaseGeo, playBaseMat);
    playBase.rotation.x = -Math.PI / 2;
    playBase.receiveShadow = true;
    playGroup.add(playBase);

    // Yellow Geometric URTU Diamond / Figure-8 Logo Pattern (Signature branding)
    const diamondShape = new THREE.Shape();
    diamondShape.moveTo(0, 4.2);
    diamondShape.lineTo(3.8, 0);
    diamondShape.lineTo(0, -4.2);
    diamondShape.lineTo(-3.8, 0);
    diamondShape.closePath();

    const diamondGeo = new THREE.ShapeGeometry(diamondShape);
    const yellowPatternMat = new THREE.MeshStandardMaterial({
      color: 0xf5ba13,
      roughness: 0.4,
      metalness: 0.2
    });
    const diamondMesh = new THREE.Mesh(diamondGeo, yellowPatternMat);
    diamondMesh.rotation.x = -Math.PI / 2;
    diamondMesh.position.y = 0.02;
    playGroup.add(diamondMesh);

    // Children's play equipment house & slide
    const houseGeo = new THREE.BoxGeometry(2.6, 3.0, 2.6);
    const houseMat = new THREE.MeshStandardMaterial({ color: 0xe67e22, roughness: 0.5 });
    const houseMesh = new THREE.Mesh(houseGeo, houseMat);
    houseMesh.position.set(0, 1.5, 0);
    houseMesh.castShadow = true;
    playGroup.add(houseMesh);

    const roofGeo = new THREE.ConeGeometry(2.2, 1.6, 4);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x3498db });
    const playRoof = new THREE.Mesh(roofGeo, roofMat);
    playRoof.position.set(0, 3.8, 0);
    playRoof.rotation.y = Math.PI / 4;
    playRoof.castShadow = true;
    playGroup.add(playRoof);

    const slideGeo = new THREE.BoxGeometry(1.2, 0.25, 4.0);
    const slideMat = new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.3 });
    const slide = new THREE.Mesh(slideGeo, slideMat);
    slide.position.set(0, 1.2, 2.5);
    slide.rotation.x = 0.55;
    slide.castShadow = true;
    playGroup.add(slide);

    envGroup.add(playGroup);

    // 7. Long Covered Carport Shelter (Along East side of Tower A)
    const carportGroup = new THREE.Group();
    carportGroup.position.set(-13.5, 0, -14);
    const cpRoof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.3, 14), new THREE.MeshStandardMaterial({ color: 0x2b313d, roughness: 0.6 }));
    cpRoof.position.y = 3.2;
    cpRoof.castShadow = true;
    carportGroup.add(cpRoof);
    for (let c = -6; c <= 6; c += 4) {
      const cpPost1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2), poleMat);
      cpPost1.position.set(-2, 1.6, c);
      carportGroup.add(cpPost1);
      const cpPost2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2), poleMat);
      cpPost2.position.set(2, 1.6, c);
      carportGroup.add(cpPost2);
    }
    envGroup.add(carportGroup);

    // 8. Underground Parking Arched Canopy Entrance (Between Tower B and C)
    const rampGroup = new THREE.Group();
    rampGroup.position.set(4.5, 0, 7);
    const canopyCurveGeo = new THREE.CylinderGeometry(3.2, 3.2, 11, 16, 1, false, 0, Math.PI);
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x1d222b,
      roughness: 0.3,
      metalness: 0.8
    });
    const canopyArch = new THREE.Mesh(canopyCurveGeo, canopyMat);
    canopyArch.rotation.x = Math.PI / 2;
    canopyArch.rotation.z = Math.PI / 2;
    canopyArch.position.y = 1.6;
    canopyArch.castShadow = true;
    rampGroup.add(canopyArch);

    const rampGeo = new THREE.BoxGeometry(4.6, 0.4, 10);
    const rampRoad = new THREE.Mesh(rampGeo, compoundMat);
    rampRoad.position.set(0, -0.4, 0);
    rampRoad.rotation.x = 0.15;
    rampGroup.add(rampRoad);
    envGroup.add(rampGroup);

    // 9. Landscaped Lawn Islands with Curbs
    const islandMat = new THREE.MeshStandardMaterial({ color: 0x50832c, roughness: 0.9 });
    const island1 = new THREE.Mesh(new THREE.BoxGeometry(8, 0.25, 16), islandMat);
    island1.position.set(-12, 0.12, 14);
    island1.receiveShadow = true;
    envGroup.add(island1);

    const island2 = new THREE.Mesh(new THREE.BoxGeometry(6, 0.25, 14), islandMat);
    island2.position.set(10, 0.12, 12);
    island2.receiveShadow = true;
    envGroup.add(island2);

    // 10. Natural Clusters of 3D Trees in Outer Meadow
    const createTree = (x: number, z: number, scale = 1) => {
      const treeGroup = new THREE.Group();
      treeGroup.position.set(x, 0, z);
      treeGroup.scale.set(scale, scale, scale);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 3.0, 7), new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.9 }));
      trunk.position.y = 1.5;
      trunk.castShadow = true;
      treeGroup.add(trunk);

      const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e6624, roughness: 0.85 });
      const f1 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.8, 8), leafMat);
      f1.position.y = 3.8;
      f1.castShadow = true;
      treeGroup.add(f1);

      const f2 = new THREE.Mesh(new THREE.ConeGeometry(1.8, 3.0, 8), leafMat);
      f2.position.y = 5.2;
      f2.castShadow = true;
      treeGroup.add(f2);

      envGroup.add(treeGroup);
    };

    // Plant trees in natural outer clusters matching Image 1
    [
      { x: 55, z: -25, s: 1.2 }, { x: 58, z: -18, s: 0.9 }, { x: 62, z: -30, s: 1.3 },
      { x: 65, z: 15, s: 1.1 }, { x: 70, z: 25, s: 1.4 }, { x: 58, z: 35, s: 1.0 },
      { x: -55, z: -35, s: 1.2 }, { x: -62, z: -20, s: 1.4 }, { x: -68, z: -28, s: 1.0 },
      { x: -58, z: 20, s: 1.1 }, { x: -64, z: 32, s: 1.3 }, { x: -70, z: 15, s: 0.9 },
      { x: -18, z: -65, s: 1.3 }, { x: 0, z: -70, s: 1.5 }, { x: 22, z: -68, s: 1.2 }
    ].forEach(t => createTree(t.x, t.z, t.s));

    // 11. Mountains on Horizon
    const mountainGroup = new THREE.Group();
    scene.add(mountainGroup);
    const mountainColors = [0x687b5a, 0x5a6d4d, 0x4f6042, 0x47563b];
    for (let m = -8; m <= 8; m++) {
      const coneHeight = 45 + Math.sin(m) * 20;
      const coneRadius = 38 + Math.cos(m) * 15;
      const mMat = new THREE.MeshStandardMaterial({
        color: mountainColors[Math.abs(m) % mountainColors.length],
        roughness: 0.95
      });
      const mountain = new THREE.Mesh(new THREE.ConeGeometry(coneRadius, coneHeight, 9), mMat);
      mountain.position.set(m * 24 - 15, coneHeight / 2 - 2, -155 - Math.abs(m) * 6);
      mountainGroup.add(mountain);
    }

    // =========================================================================
    // 10. ANIMATED 3D FOCUS BEACON (Ground pulse ring & spotlight)
    // =========================================================================
    const beaconGroup = new THREE.Group();
    beaconGroup.visible = false;
    beaconGroupRef.current = beaconGroup;
    scene.add(beaconGroup);

    // Glowing ground ring
    const bRingGeo = new THREE.RingGeometry(3.5, 4.5, 32);
    const bRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const beaconRing = new THREE.Mesh(bRingGeo, bRingMat);
    beaconRing.rotation.x = -Math.PI / 2;
    beaconRing.name = 'beaconRing';
    beaconRingRef.current = beaconRing;
    beaconGroup.add(beaconRing);

    // Soft vertical light beam
    const bBeamGeo = new THREE.CylinderGeometry(2, 4.5, 20, 24, 1, true);
    const bBeamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide
    });
    const beaconBeam = new THREE.Mesh(bBeamGeo, bBeamMat);
    beaconBeam.position.y = 10;
    beaconBeamRef.current = beaconBeam;
    beaconGroup.add(beaconBeam);

    // =========================================================================
    // BUILDINGS (BLOCK A, B, C, D) WITH EXACT ROOFTOP LETTERS
    // =========================================================================
    const blocksGroup = new THREE.Group();
    blocksGroupRef.current = blocksGroup;
    scene.add(blocksGroup);
    billboardBadgesRef.current = [];

    const baseMat = new THREE.MeshStandardMaterial({ color: 0x823824, roughness: 0.85 });
    const facadeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xededeb, roughness: 0.45 });
    const facadeCharcoalMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.45 });
    const facadeYellowStripeMat = new THREE.MeshStandardMaterial({
      color: 0xf5ba13,
      roughness: 0.35,
      metalness: 0.3,
      emissive: 0x473406,
      emissiveIntensity: 0.25
    });
    const roofYellowBorderMat = new THREE.MeshStandardMaterial({ color: 0xf5ba13, roughness: 0.35 });
    const roofGravelMat = new THREE.MeshStandardMaterial({ color: 0x484d56, roughness: 0.9 });
    const glassRailingMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.55
    });
    const windowMat = new THREE.MeshStandardMaterial({ color: 0x141a24, roughness: 0.1, metalness: 0.9 });

    const buildTower = (cfg: BuildingBadgeData) => {
      const tower = new THREE.Group();
      tower.position.set(cfg.worldPos.x, 0, cfg.worldPos.z);
      tower.name = cfg.name;
      tower.userData = { blockName: cfg.name };

      const towerHeight = 34;
      const bodyWidth = 14;
      const bodyDepth = 18;
      const protWidth = 10;
      const protDepth = 6;

      // 1. Base Podium (Dark bronze-brown finish matching Image 1)
      const baseGeo = new THREE.BoxGeometry(bodyWidth + 0.6, 4.8, bodyDepth + 0.6);
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.y = 2.4;
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      tower.add(baseMesh);

      const baseProtGeo = new THREE.BoxGeometry(protWidth + 0.6, 4.8, protDepth + 0.6);
      const baseProt = new THREE.Mesh(baseProtGeo, baseMat);
      baseProt.position.set(0, 2.4, -bodyDepth / 2 - protDepth / 2);
      baseProt.castShadow = true;
      baseProt.receiveShadow = true;
      tower.add(baseProt);

      // Entrance canopy on South facade
      const entranceCanopy = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.4, 3.0), facadeCharcoalMat);
      entranceCanopy.position.set(0, 4.8, bodyDepth / 2 + 1.2);
      entranceCanopy.castShadow = true;
      tower.add(entranceCanopy);

      // 2. Main White Facade Body (Floors 2 to 14)
      const mainBodyGeo = new THREE.BoxGeometry(bodyWidth, towerHeight - 4.8, bodyDepth);
      const mainBodyMesh = new THREE.Mesh(mainBodyGeo, facadeWhiteMat);
      mainBodyMesh.position.y = (towerHeight - 4.8) / 2 + 4.8;
      mainBodyMesh.castShadow = true;
      mainBodyMesh.receiveShadow = true;
      tower.add(mainBodyMesh);

      // Stepped Protrusion on North (-Z)
      const protGeo = new THREE.BoxGeometry(protWidth, towerHeight - 4.8, protDepth);
      const protMesh = new THREE.Mesh(protGeo, facadeWhiteMat);
      protMesh.position.set(0, (towerHeight - 4.8) / 2 + 4.8, -bodyDepth / 2 - protDepth / 2);
      protMesh.castShadow = true;
      protMesh.receiveShadow = true;
      tower.add(protMesh);

      // 3. Two Iconic Vertical Yellow Stripes on South Facade (+Z) (Matching Image 1 & 2)
      const yellowStripeWidth = 1.5;
      const stripeH = towerHeight - 4.8;
      const stripeGeo = new THREE.BoxGeometry(yellowStripeWidth, stripeH, 0.45);

      const stripeS1 = new THREE.Mesh(stripeGeo, facadeYellowStripeMat);
      stripeS1.position.set(-3.2, stripeH / 2 + 4.8, bodyDepth / 2 + 0.1);
      tower.add(stripeS1);

      const stripeS2 = new THREE.Mesh(stripeGeo, facadeYellowStripeMat);
      stripeS2.position.set(3.2, stripeH / 2 + 4.8, bodyDepth / 2 + 0.1);
      tower.add(stripeS2);

      // Side stripes (West and East)
      const sideStripeGeo = new THREE.BoxGeometry(0.45, stripeH, yellowStripeWidth);
      const stripeW = new THREE.Mesh(sideStripeGeo, facadeYellowStripeMat);
      stripeW.position.set(-bodyWidth / 2 - 0.1, stripeH / 2 + 4.8, 0);
      tower.add(stripeW);

      const stripeE = new THREE.Mesh(sideStripeGeo, facadeYellowStripeMat);
      stripeE.position.set(bodyWidth / 2 + 0.1, stripeH / 2 + 4.8, 0);
      tower.add(stripeE);

      // 4. Windows & Balconies (Floors 2 to 14)
      for (let floor = 1; floor <= 12; floor++) {
        const fY = 4.8 + floor * 2.25;

        // South Balcony & Glazing
        const balGeo = new THREE.BoxGeometry(4.2, 0.25, 1.4);
        const balMesh = new THREE.Mesh(balGeo, facadeCharcoalMat);
        balMesh.position.set(0, fY - 0.75, bodyDepth / 2 + 0.7);
        tower.add(balMesh);

        const balGlassGeo = new THREE.BoxGeometry(4.2, 0.85, 0.08);
        const balGlass = new THREE.Mesh(balGlassGeo, glassRailingMat);
        balGlass.position.set(0, fY - 0.35, bodyDepth / 2 + 1.38);
        tower.add(balGlass);

        // Windows on South facade
        const winS = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 0.2), windowMat);
        winS.position.set(0, fY + 0.1, bodyDepth / 2 + 0.05);
        tower.add(winS);

        // Windows on West facade
        const winGeo = new THREE.BoxGeometry(0.2, 1.25, 2.0);
        const wMeshW1 = new THREE.Mesh(winGeo, windowMat);
        wMeshW1.position.set(-bodyWidth / 2 - 0.05, fY, -4);
        tower.add(wMeshW1);

        const wMeshW2 = new THREE.Mesh(winGeo, windowMat);
        wMeshW2.position.set(-bodyWidth / 2 - 0.05, fY, 4);
        tower.add(wMeshW2);

        // Windows on East facade
        const wMeshE1 = new THREE.Mesh(winGeo, windowMat);
        wMeshE1.position.set(bodyWidth / 2 + 0.05, fY, -4);
        tower.add(wMeshE1);

        const wMeshE2 = new THREE.Mesh(winGeo, windowMat);
        wMeshE2.position.set(bodyWidth / 2 + 0.05, fY, 4);
        tower.add(wMeshE2);

        // North facade windows
        const winN = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.25, 0.2), windowMat);
        winN.position.set(0, fY, -bodyDepth / 2 - protDepth - 0.05);
        tower.add(winN);
      }

      // 5. Roof Surface & Yellow Border Parapets
      const roofFloor = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth - 0.4, 0.3, bodyDepth - 0.4), roofGravelMat);
      roofFloor.position.y = towerHeight + 0.1;
      tower.add(roofFloor);

      const roofProtFloor = new THREE.Mesh(new THREE.BoxGeometry(protWidth - 0.4, 0.3, protDepth - 0.4), roofGravelMat);
      roofProtFloor.position.set(0, towerHeight + 0.1, -bodyDepth / 2 - protDepth / 2);
      tower.add(roofProtFloor);

      // Yellow Parapets Tracing the Stepped North Crown (Exact Image 1 match!)
      const borderThick = 0.55;
      const borderH = 0.8;

      // North crown wall
      const pCrownN = new THREE.Mesh(new THREE.BoxGeometry(protWidth + 0.6, borderH, borderThick), roofYellowBorderMat);
      pCrownN.position.set(0, towerHeight + 0.4, -bodyDepth / 2 - protDepth);
      tower.add(pCrownN);

      // North crown west & east step walls
      const pCrownW = new THREE.Mesh(new THREE.BoxGeometry(borderThick, borderH, protDepth), roofYellowBorderMat);
      pCrownW.position.set(-protWidth / 2, towerHeight + 0.4, -bodyDepth / 2 - protDepth / 2);
      tower.add(pCrownW);

      const pCrownE = new THREE.Mesh(new THREE.BoxGeometry(borderThick, borderH, protDepth), roofYellowBorderMat);
      pCrownE.position.set(protWidth / 2, towerHeight + 0.4, -bodyDepth / 2 - protDepth / 2);
      tower.add(pCrownE);

      // Step transition walls
      const stepW = (bodyWidth - protWidth) / 2;
      const pStepW = new THREE.Mesh(new THREE.BoxGeometry(stepW + 0.3, borderH, borderThick), roofYellowBorderMat);
      pStepW.position.set(-protWidth / 2 - stepW / 2, towerHeight + 0.4, -bodyDepth / 2);
      tower.add(pStepW);

      const pStepE = new THREE.Mesh(new THREE.BoxGeometry(stepW + 0.3, borderH, borderThick), roofYellowBorderMat);
      pStepE.position.set(protWidth / 2 + stepW / 2, towerHeight + 0.4, -bodyDepth / 2);
      tower.add(pStepE);

      // Main Outer Parapets
      const parapetW = new THREE.Mesh(new THREE.BoxGeometry(borderThick, borderH, bodyDepth + 0.6), roofYellowBorderMat);
      parapetW.position.set(-bodyWidth / 2, towerHeight + 0.4, 0);
      tower.add(parapetW);

      const parapetE = new THREE.Mesh(new THREE.BoxGeometry(borderThick, borderH, bodyDepth + 0.6), roofYellowBorderMat);
      parapetE.position.set(bodyWidth / 2, towerHeight + 0.4, 0);
      tower.add(parapetE);

      const parapetS = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth + 0.6, borderH, borderThick), roofYellowBorderMat);
      parapetS.position.set(0, towerHeight + 0.4, bodyDepth / 2);
      tower.add(parapetS);

      // 6. Large Yellow Rooftop Letter Disc (A, B, C, D) inside the stepped North crown (Exact Image 1 match!)
      const discGeo = new THREE.CircleGeometry(4.0, 32);
      const discMat = new THREE.MeshBasicMaterial({
        map: createRooftopLetterDisc(cfg.id),
        side: THREE.DoubleSide
      });
      const discMesh = new THREE.Mesh(discGeo, discMat);
      discMesh.rotation.x = -Math.PI / 2;
      discMesh.position.set(0, towerHeight + 0.32, -bodyDepth / 2 - protDepth / 2 + 0.2);
      tower.add(discMesh);

      // 7. Elevator Penthouse
      const pentMesh = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 5.8), facadeWhiteMat);
      pentMesh.position.set(0, towerHeight + 1.6, 1.2);
      pentMesh.castShadow = true;
      tower.add(pentMesh);

      blocksGroup.add(tower);
    };

    BUILDING_BADGES.forEach(buildTower);

    // RAYCASTER FOR 3D CLICKS
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    // POINTER CONTROLS (DRAG ORBIT)
    const onPointerMove = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        const deltaX = e.clientX - previousMousePositionRef.current.x;
        const deltaY = e.clientY - previousMousePositionRef.current.y;

        targetSphericalRef.current.theta -= deltaX * 0.007;

        // When focused on playground or parking, clamp phi so camera stays safely elevated above roofs
        const maxPhi = selectedPlace === 'play' || selectedPlace === 'parking' ? Math.PI / 3.0 : Math.PI / 2.05;
        targetSphericalRef.current.phi = Math.max(
          0.05,
          Math.min(maxPhi, targetSphericalRef.current.phi - deltaY * 0.007)
        );

        previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      mouseDownPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: MouseEvent) => {
      isDraggingRef.current = false;

      // Click detection if not dragged
      const dist = Math.hypot(e.clientX - mouseDownPosRef.current.x, e.clientY - mouseDownPosRef.current.y);
      if (dist < 6) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(blocksGroup.children, true);
        if (intersects.length > 0) {
          let curr: THREE.Object3D | null = intersects[0].object;
          while (curr && curr !== blocksGroup) {
            if (curr.userData?.blockName) {
              const bName = curr.userData.blockName;
              if (bName === 'A блок' || bName === 'B блок') {
                handleSelectPlace(bName);
              } else {
                handleSelectPlace('all');
              }
              break;
            }
            curr = curr.parent;
          }
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const minRadius = selectedPlace === 'play' || selectedPlace === 'parking' ? 40 : 35;
      targetSphericalRef.current.radius = Math.max(
        minRadius,
        Math.min(180, targetSphericalRef.current.radius + e.deltaY * 0.05)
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

    // ANIMATION LOOP (Smooth lookAt and spherical dampening)
    const animate = () => {
      reqIdRef.current = requestAnimationFrame(animate);

      // Smooth look-at target interpolation (cinematic gliding)
      currentLookAtRef.current.lerp(targetLookAtRef.current, 0.07);

      // Smooth spherical damping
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

      // Billboard badges face camera
      billboardBadgesRef.current.forEach(badge => {
        badge.quaternion.copy(camera.quaternion);
      });

      // Update dynamic compass needle matching Image 1
      if (compassNeedleRef.current) {
        const deg = (sphericalRef.current.theta * 180) / Math.PI;
        compassNeedleRef.current.style.transform = `rotate(${deg}deg)`;
      }

      // Animate beacon pulse if active
      if (beaconGroupRef.current && beaconGroupRef.current.visible && beaconRingRef.current) {
        const time = performance.now() * 0.003;
        const pulse = 1 + Math.sin(time * 3) * 0.12;
        beaconRingRef.current.scale.set(pulse, pulse, 1);
      }

      // Update HTML overlay badges position to follow 3D towers with razor-sharp vector clarity
      if (camera && container) {
        const width = container.clientWidth;
        const height = container.clientHeight || 580;
        if (width > 0 && height > 0) {
          const tempV = new THREE.Vector3();

          BUILDING_BADGES.forEach((b) => {
            const el = badgeDomRefs.current[b.id];
            if (!el) return;

            tempV.copy(b.worldPos);
            tempV.project(camera);

            // If behind camera, hide
            if (tempV.z >= 1.0) {
              el.style.display = 'none';
              return;
            }

            const x = (tempV.x * 0.5 + 0.5) * width;
            const y = (-(tempV.y * 0.5) + 0.5) * height;

            // Viewport bounds check
            if (x < -160 || x > width + 160 || y < -80 || y > height + 80) {
              el.style.display = 'none';
              return;
            }

            const dist = camera.position.distanceTo(b.worldPos);
            const scale = THREE.MathUtils.clamp(110 / dist, 0.85, 1.25);

            el.style.display = 'flex';
            el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%) scale(${scale})`;
          });
        }
      }

      renderer.render(scene, camera);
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
  }, []);

  const activeInfo = DESTINATION_INFO[selectedPlace] || DESTINATION_INFO['all'];

  return (
    <section id="tour" className="explore">
      <small>Хотхоны ерөнхий төлөвлөлт</small>
      <h2>3D хотхон</h2>

      {/* Breadcrumb journey matching Khotol Khotkhon */}
      <div className="journey">
        <span className={selectedPlace === 'all' ? 'active' : ''}>Хотхон</span>
        <ChevronRight />
        <span className={BUILDING_BADGES.some((block) => block.name === selectedPlace) ? 'active' : ''}>Блок</span>
        <ChevronRight />
        <span>Давхар</span>
        <ChevronRight />
        <span>3D орон сууц</span>
      </div>

      {/* Complex Container */}
      <div className="complex">
        {/* Top bar */}
        <div className="bar">
          <div className="bar-group">
            <button
              aria-pressed={selectedPlace === 'all'}
              onClick={() => handleSelectPlace('all')}
            >
              <Building2 className="w-4 h-4" />
              <span>Бүтэн хотхон</span>
            </button>

            {BUILDING_BADGES.map((block) => (
              <button
                key={block.id}
                type="button"
                aria-pressed={selectedPlace === block.name}
                onClick={() => handleSelectPlace(block.name)}
              >
                <Building className="w-4 h-4" />
                <span>{block.name}</span>
              </button>
            ))}
          </div>

          <a href="#homes" className="view-homes-link">
            <RotateCw className="w-4 h-4 text-[#d4af37]" />
            <span>3D орон сууц үзэх</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Complex body */}
        <div className="complex-body">
          {/* Main Stage */}
          <div className={`stage ${isFullscreen ? 'stage-full' : ''}`}>
            <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* 3D Floating Building Status Badges (Khotol Khotkhon exact design, ultra-crisp vector typography) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
              {BUILDING_BADGES.map((b) => {
                const isSelected = selectedPlace === b.name;

                return (
                  <button
                    key={b.id}
                    ref={(el) => {
                      badgeDomRefs.current[b.id] = el;
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectPlace(b.name);
                    }}
                    type="button"
                    aria-label={`${b.name} сонгох. Ашиглалтад орох хугацаа: ${b.handoverPeriod}`}
                    className={`absolute top-0 left-0 pointer-events-auto select-none flex items-center gap-2.5 sm:gap-3 py-1.5 sm:py-2 pl-3.5 sm:pl-4 pr-2 sm:pr-2.5 rounded-full bg-[#081736] border-2 shadow-[0_10px_28px_rgba(0,0,0,0.65)] hover:scale-105 active:scale-95 transition-transform duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#fbbf24] ring-2 ring-[#fbbf24]/50 shadow-[0_0_24px_rgba(251,191,36,0.4)]'
                        : 'border-[#1f3760] hover:border-[#38bdf8]'
                    }`}
                    style={{
                      transformOrigin: 'bottom center',
                      display: 'none',
                      willChange: 'transform'
                    }}
                  >
                    {/* Yellow / Gold Dot */}
                    <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#fbbf24] shadow-[0_0_8px_#fbbf24] shrink-0" />

                    {/* Block Name */}
                    <span className="text-white font-extrabold text-sm sm:text-base tracking-wide whitespace-nowrap">
                      {b.name}
                    </span>

                    {/* Handover period */}
                    <span
                      className="bg-[#2563eb] text-white font-bold text-xs sm:text-sm px-3 sm:px-4 py-1 rounded-full whitespace-nowrap shadow-sm"
                    >
                      {b.handoverPeriod}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Destination Card Overlay (Interactive feedback like Khotol Khotkhon) */}
            {selectedPlace !== 'all' && (
              <div className="absolute top-4 left-4 z-20 max-w-sm rounded-2xl bg-[#0f141f]/92 backdrop-blur-md border border-[#d4af37]/40 p-4 shadow-2xl transition-all duration-300 pointer-events-auto">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full animate-pulse" 
                      style={{ backgroundColor: activeInfo.color }}
                    />
                    <span 
                      className="text-[11px] font-bold tracking-wider uppercase"
                      style={{ color: activeInfo.color }}
                    >
                      {activeInfo.category}
                    </span>
                  </div>
                  <button 
                    onClick={() => handleSelectPlace('all')}
                    className="flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-white px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                    title="Хотхон руу буцах"
                  >
                    <span>Хотхон</span>
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <h4 className="text-base font-bold text-white mb-1.5 leading-snug">
                  {activeInfo.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {activeInfo.description}
                </p>
                <div className="flex items-center justify-between text-[11px] border-t border-white/10 pt-2.5">
                  <span className="text-slate-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#d4af37]" />
                    {activeInfo.badge}
                  </span>
                  <span className="text-[#e5c583] font-semibold">{activeInfo.feature}</span>
                </div>
              </div>
            )}

            {/* 360 Drag Tip Banner (matching Khotol Khotkhon) */}
            <div className="drag-tip">
              <RotateCw className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>360° чирж эргүүлнэ үү</span>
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

            {/* Interactive Compass Rose (Matching Image 1) */}
            <div className="absolute bottom-4 right-4 z-20 pointer-events-auto flex flex-col items-center select-none bg-[#0e141f]/92 backdrop-blur-md border border-[#2b3952] rounded-2xl p-2.5 shadow-2xl">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                {/* Dial Ring & Crosshairs */}
                <div className="absolute inset-0 rounded-full border border-white/10 bg-[#090d15]/85" />
                <div className="absolute inset-2 rounded-full border border-dashed border-white/15" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-[1px] bg-white/10" />
                  <div className="h-full w-[1px] bg-white/10 absolute" />
                </div>

                {/* Cardinal Direction Buttons (Interactive) */}
                <button
                  type="button"
                  onClick={() => {
                    targetSphericalRef.current.theta = 0;
                    targetSphericalRef.current.phi = Math.PI / 3.4;
                  }}
                  className="absolute top-0.5 text-[10px] sm:text-[11px] font-black text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider"
                  title="Хойд зүг (North)"
                >
                  ХОЙД
                </button>
                <button
                  type="button"
                  onClick={() => {
                    targetSphericalRef.current.theta = Math.PI;
                    targetSphericalRef.current.phi = Math.PI / 3.4;
                  }}
                  className="absolute bottom-0.5 text-[10px] sm:text-[11px] font-black text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-wider"
                  title="Урд зүг (South)"
                >
                  УРД
                </button>
                <button
                  type="button"
                  onClick={() => {
                    targetSphericalRef.current.theta = Math.PI / 2;
                    targetSphericalRef.current.phi = Math.PI / 3.4;
                  }}
                  className="absolute left-1 text-[9px] sm:text-[10px] font-bold text-slate-300 hover:text-white transition-colors uppercase tracking-wider"
                  title="Баруун зүг (West)"
                >
                  БАРУУН
                </button>
                <button
                  type="button"
                  onClick={() => {
                    targetSphericalRef.current.theta = -Math.PI / 2;
                    targetSphericalRef.current.phi = Math.PI / 3.4;
                  }}
                  className="absolute right-1 text-[9px] sm:text-[10px] font-bold text-slate-300 hover:text-white transition-colors uppercase tracking-wider"
                  title="Зүүн зүг (East)"
                >
                  ЗҮҮН
                </button>

                {/* Rotating Compass Needle (Red = North, Blue = South) */}
                <div
                  ref={compassNeedleRef}
                  className="relative w-6 h-14 sm:h-16 flex flex-col items-center justify-center pointer-events-none transition-transform duration-75 ease-out"
                  style={{ willChange: 'transform' }}
                >
                  {/* North Red Pointer */}
                  <div className="w-0 h-0 border-x-[5px] sm:border-x-[6px] border-x-transparent border-b-[22px] sm:border-b-[26px] border-b-[#ef4444] filter drop-shadow-[0_0_4px_rgba(239,68,68,0.8)]" />
                  {/* Center Pivot */}
                  <div className="w-2.5 h-2.5 rounded-full bg-white border border-slate-700 shadow shrink-0 -my-1 z-10" />
                  {/* South Blue Pointer */}
                  <div className="w-0 h-0 border-x-[5px] sm:border-x-[6px] border-x-transparent border-t-[22px] sm:border-t-[26px] border-t-[#3b82f6] filter drop-shadow-[0_0_4px_rgba(59,130,246,0.8)]" />
                </div>
              </div>
            </div>

            {/* Views floating bar (bottom of canvas) */}
            <div className="views">
              <button
                aria-pressed={currentCameraView === 'orbit'}
                onClick={() => setCameraPreset('orbit')}
                title="3D харагдац"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>3D харагдац</span>
              </button>

              <button
                aria-pressed={currentCameraView === 'top'}
                onClick={() => setCameraPreset('top')}
                title="Дээрээс"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Дээрээс</span>
              </button>

              <button
                aria-pressed={currentCameraView === 'sunset'}
                onClick={() => setCameraPreset('sunset')}
                title="Урдаас (Нар жаргах)"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Урдаас</span>
              </button>

              <button
                aria-pressed={currentCameraView === 'side'}
                onClick={() => setCameraPreset('side')}
                title="Хажуугаас"
              >
                <MoveRight className="w-3.5 h-3.5" />
                <span>Хажуугаас</span>
              </button>

              <button
                aria-pressed={currentCameraView === 'ground'}
                onClick={() => setCameraPreset('ground')}
                title="Хүний нүдээр"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Хүний нүдээр</span>
              </button>
            </div>
          </div>

          {/* Destinations Sidebar (Floor Sheet when block is picked, else Places) */}
          <aside className="destinations">
            <h3>{selectedPlace === 'A блок' || selectedPlace === 'B блок' ? 'Давхар сонгох' : 'Гадна талбай ба орчин'}</h3>
            
            {selectedPlace === 'A блок' || selectedPlace === 'B блок' ? (
              <div className="floor-sheet">
                <div className="sheet-header">
                  <strong>{selectedPlace}</strong>
                  <span className="block-tag open">Захиалга авч байна</span>
                </div>
                <p className="text-xs text-[#9aa3b2] leading-relaxed">
                  14 давхар бүрэн цутгамал хийц · <strong>Захиалга авч байна</strong>
                </p>

                <div className="levels">
                  {Array.from({ length: 14 }, (_, i) => i + 1).map((lvl) => (
                    <button
                      key={lvl}
                      aria-pressed={selectedFloorNum === lvl}
                      onClick={() => setSelectedFloorNum(lvl)}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-[#d4af37] font-semibold text-center my-1">
                  {selectedFloorNum}-р давхар сонгогдлоо
                </p>

                <a 
                  href="#homes" 
                  className="view-homes-btn"
                  onClick={() => onSelectBlock?.(selectedPlace)}
                >
                  <RotateCw className="w-4 h-4" />
                  <span>Сууцны загвар үзэх</span>
                </a>

                <button 
                  className="back-town-btn" 
                  onClick={() => handleSelectPlace('all')}
                >
                  Бүтэн хотхон руу буцах
                </button>
              </div>
            ) : (
              <div className="places">
                <button
                  aria-pressed={selectedPlace === 'all'}
                  onClick={() => handleSelectPlace('all')}
                >
                  <div className="place-content">
                    <Building2 className="w-4 h-4 text-[#d4af37]" />
                    <div className="place-text">
                      <span className="place-title-row">Бүтэн хотхон</span>
                      <em>4 Блок · Бүрэн цутгамал</em>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#738299]" />
                </button>

                <button
                  aria-pressed={selectedPlace === 'A блок'}
                  onClick={() => handleSelectPlace('A блок')}
                >
                  <div className="place-content">
                    <Building className="w-4 h-4 text-[#93c5fd]" />
                    <div className="place-text">
                      <span className="place-title-row">
                        A блок
                      </span>
                      <em>14 давхар · 2 өрөө 7 сууц</em>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#738299]" />
                </button>

                <button
                  aria-pressed={selectedPlace === 'B блок'}
                  onClick={() => handleSelectPlace('B блок')}
                >
                  <div className="place-content">
                    <Building className="w-4 h-4 text-[#ffffff]" />
                    <div className="place-text">
                      <span className="place-title-row">
                        B блок
                      </span>
                      <em>14 давхар · 1, 2, 3 өрөө</em>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#738299]" />
                </button>

                {BUILDING_BADGES.filter(({ id }) => id === 'C' || id === 'D').map((block) => (
                  <button
                    key={block.id}
                    type="button"
                    aria-pressed={selectedPlace === block.name}
                    onClick={() => handleSelectPlace(block.name)}
                  >
                    <div className="place-content">
                      <Building className="w-4 h-4 text-[#93c5fd]" />
                      <div className="place-text">
                        <span className="place-title-row">{block.name}</span>
                        <em>{block.handoverPeriod}</em>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#738299]" />
                  </button>
                ))}

                <button
                  aria-pressed={selectedPlace === 'play'}
                  onClick={() => handleSelectPlace('play')}
                >
                  <div className="place-content">
                    <Gamepad2 className="w-4 h-4 text-[#38bdf8]" />
                    <div className="place-text">
                      <span className="place-title-row">Тоглоомын талбай</span>
                      <em>URTU лого хээтэй резинэн шал</em>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#738299]" />
                </button>

                <button
                  aria-pressed={selectedPlace === 'parking'}
                  onClick={() => handleSelectPlace('parking')}
                >
                  <div className="place-content">
                    <Car className="w-4 h-4 text-[#facc15]" />
                    <div className="place-text">
                      <span className="place-title-row">Ил зогсоол</span>
                      <em>Төвийн ил зогсоол & гүний орц</em>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#738299]" />
                </button>

                <button
                  aria-pressed={selectedPlace === 'gate'}
                  onClick={() => handleSelectPlace('gate')}
                >
                  <div className="place-content">
                    <Navigation className="w-4 h-4 text-[#34d399]" />
                    <div className="place-text">
                      <span className="place-title-row">Орц, гарц</span>
                      <em>Төв замтай холбогдох гарц</em>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#738299]" />
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};
