import * as THREE from 'three';
import { type Apartment3DLayout } from '../data/residence3DLayouts';

// =============================================================================
// PROCEDURAL ARCHITECTURAL TEXTURES (Instant load, crisp at all zoom levels)
// =============================================================================

/** Generates high-end natural oak parquet texture with plank variations */
function createParquetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#caa370';
  ctx.fillRect(0, 0, 512, 512);

  const plankW = 128;
  const plankH = 32;
  const tones = ['#c8a06e', '#bc9362', '#d2aa78', '#b58c5b', '#c59d6c', '#cca573'];

  for (let y = 0; y < 512; y += plankH) {
    const shift = (y / plankH) % 2 === 0 ? 0 : plankW / 2;
    for (let x = -shift; x < 512; x += plankW) {
      ctx.fillStyle = tones[Math.floor(Math.random() * tones.length)];
      ctx.fillRect(x + 1, y + 1, plankW - 2, plankH - 2);

      // Fine wood grain lines
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      for (let i = 0; i < 3; i++) {
        const lineY = y + 4 + i * 8 + Math.random() * 3;
        ctx.fillRect(x + 1, lineY, plankW - 2, 1);
      }

      // Plank bevel edge
      ctx.strokeStyle = 'rgba(60, 40, 20, 0.18)';
      ctx.strokeRect(x + 0.5, y + 0.5, plankW - 1, plankH - 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  return texture;
}

/** Generates modern ceramic tile texture for bathroom */
function createTileTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#2d333f'; // Grout line
  ctx.fillRect(0, 0, 256, 256);

  const tileSize = 64;
  const tileColors = ['#eae8e3', '#e4e2dd', '#edebe6', '#dedcd7'];

  for (let y = 0; y < 256; y += tileSize) {
    for (let x = 0; x < 256; x += tileSize) {
      ctx.fillStyle = tileColors[Math.floor(Math.random() * tileColors.length)];
      ctx.fillRect(x + 1.5, y + 1.5, tileSize - 3, tileSize - 3);

      // Subtle marble veining
      ctx.strokeStyle = 'rgba(180, 180, 190, 0.2)';
      ctx.beginPath();
      ctx.moveTo(x + 10, y + 15);
      ctx.lineTo(x + tileSize - 15, y + tileSize - 10);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

/** Generates dark slate tile for entrance & balcony */
function createSlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1c222c';
  ctx.fillRect(0, 0, 256, 256);

  const tileSize = 64;
  const slateColors = ['#384150', '#323a48', '#3e4858', '#2b3340'];

  for (let y = 0; y < 256; y += tileSize) {
    for (let x = 0; x < 256; x += tileSize) {
      ctx.fillStyle = slateColors[Math.floor(Math.random() * slateColors.length)];
      ctx.fillRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

// =============================================================================
// 3D ARCHITECTURAL MESH BUILDER
// =============================================================================

export interface SceneBuildResult {
  rootGroup: THREE.Group;
  furnitureGroup: THREE.Group;
  highlightsMap: Map<string, THREE.Mesh>;
  blueprintPlane: THREE.Mesh | null;
  bounds: { width: number; depth: number };
}

export function buildApartment3DModel(
  layout: Apartment3DLayout,
  blueprintUrl?: string
): SceneBuildResult {
  const rootGroup = new THREE.Group();
  const furnitureGroup = new THREE.Group();
  const highlightsMap = new Map<string, THREE.Mesh>();

  // Shared textures & materials
  const parquetTex = createParquetTexture();
  const tileTex = createTileTexture();
  const slateTex = createSlateTexture();

  const parquetMat = new THREE.MeshStandardMaterial({
    map: parquetTex,
    roughness: 0.38,
    metalness: 0.08
  });

  const bathTileMat = new THREE.MeshStandardMaterial({
    map: tileTex,
    roughness: 0.25,
    metalness: 0.15
  });

  const slateMat = new THREE.MeshStandardMaterial({
    map: slateTex,
    roughness: 0.55,
    metalness: 0.1
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xf6f5f0,
    roughness: 0.65,
    metalness: 0.02
  });

  const wallDarkTrim = new THREE.MeshStandardMaterial({
    color: 0x222834,
    roughness: 0.5
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.42,
    roughness: 0.05,
    metalness: 0.95
  });

  const railMetalMat = new THREE.MeshStandardMaterial({
    color: 0x242a36,
    roughness: 0.3,
    metalness: 0.8
  });

  // ---------------------------------------------------------------------------
  // 1. FOUNDATION BASE
  // ---------------------------------------------------------------------------
  const foundationMat = new THREE.MeshStandardMaterial({ color: 0x141822, roughness: 0.9 });
  const fGeo = new THREE.BoxGeometry(layout.width + 0.6, 0.35, layout.depth + 0.6);
  const foundationMesh = new THREE.Mesh(fGeo, foundationMat);
  foundationMesh.position.y = -0.22;
  foundationMesh.receiveShadow = true;
  rootGroup.add(foundationMesh);

  // ---------------------------------------------------------------------------
  // 2. ROOM FLOORS & INTERACTIVE HIGHLIGHTS
  // ---------------------------------------------------------------------------
  layout.zones.forEach((zone) => {
    const [x1, z1, x2, z2] = zone.bounds;
    const w = Math.abs(x2 - x1);
    const d = Math.abs(z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    // Floor Mesh
    let mat = parquetMat;
    if (zone.type === 'bath') mat = bathTileMat;
    else if (zone.type === 'balcony' || (zone.type === 'hall' && zone.area < 4)) mat = slateMat;

    const floorGeo = new THREE.BoxGeometry(w, 0.1, d);
    const floorMesh = new THREE.Mesh(floorGeo, mat);
    floorMesh.position.set(cx, -0.05, cz);
    floorMesh.receiveShadow = true;
    rootGroup.add(floorMesh);

    // Glowing Room Highlight Overlay (shown when room is selected/focused)
    const hlGeo = new THREE.PlaneGeometry(w - 0.06, d - 0.06);
    const hlMat = new THREE.MeshBasicMaterial({
      color: 0xe5a93c,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    });
    const hlMesh = new THREE.Mesh(hlGeo, hlMat);
    hlMesh.rotation.x = -Math.PI / 2;
    hlMesh.position.set(cx, 0.02, cz);
    hlMesh.visible = false;
    rootGroup.add(hlMesh);
    highlightsMap.set(zone.name, hlMesh);
  });

  // ---------------------------------------------------------------------------
  // 3. BLUEPRINT PROJECTION UNDERLAY (Optional toggle to verify plan accuracy)
  // ---------------------------------------------------------------------------
  let blueprintPlane: THREE.Mesh | null = null;
  if (blueprintUrl) {
    const loader = new THREE.TextureLoader();
    loader.load(blueprintUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const bpMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.88,
        depthWrite: false
      });
      const bpGeo = new THREE.PlaneGeometry(layout.width * 0.95, layout.depth * 0.95);
      blueprintPlane = new THREE.Mesh(bpGeo, bpMat);
      blueprintPlane.rotation.x = -Math.PI / 2;
      blueprintPlane.position.set(0, 0.015, 0);
      blueprintPlane.visible = false; // toggled by user
      rootGroup.add(blueprintPlane);
    });
  }

  // ---------------------------------------------------------------------------
  // 4. CUTAWAY ARCHITECTURAL WALLS & OPENINGS
  // ---------------------------------------------------------------------------
  const wallH = 2.6; // standard ceiling cutaway height
  const wallT = 0.22; // wall thickness

  layout.walls.forEach((w) => {
    const [x1, z1] = w.p1;
    const [x2, z2] = w.p2;

    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const angle = Math.atan2(dx, dz);

    if (w.type === 'rail') {
      // Glass Balcony Railing (1.1m height)
      const railH = 1.1;
      const railGroup = new THREE.Group();
      railGroup.position.set(cx, 0, cz);
      railGroup.rotation.y = angle;

      // Tempered glass panel
      const glassMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, railH, len), glassMat);
      glassMesh.position.y = railH / 2;
      railGroup.add(glassMesh);

      // Top handrail
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, len), railMetalMat);
      topRail.position.y = railH;
      railGroup.add(topRail);

      // Posts at ends
      [-len / 2, len / 2].forEach((offset) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, railH, 0.08), railMetalMat);
        post.position.set(0, railH / 2, offset);
        railGroup.add(post);
      });

      rootGroup.add(railGroup);
    } else if (w.type === 'glass') {
      // Sliding Balcony Glass Doors
      const glassGroup = new THREE.Group();
      glassGroup.position.set(cx, 0, cz);
      glassGroup.rotation.y = angle;

      // Frame
      const frameMat = railMetalMat;
      const f1 = new THREE.Mesh(new THREE.BoxGeometry(wallT, 0.08, len), frameMat);
      f1.position.y = wallH;
      glassGroup.add(f1);

      // Glass Panes
      const glassPane = new THREE.Mesh(new THREE.BoxGeometry(0.05, wallH, len), glassMat);
      glassPane.position.y = wallH / 2;
      glassGroup.add(glassPane);

      rootGroup.add(glassGroup);
    } else if (w.type === 'door') {
      // Wall with Door Opening (Door width ~0.9m, Door height ~2.1m)
      const doorW = Math.min(0.9, len * 0.45);
      const pillarW = (len - doorW) / 2;

      const group = new THREE.Group();
      group.position.set(cx, 0, cz);
      group.rotation.y = angle;

      // Side pillars
      if (pillarW > 0.05) {
        const p1 = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, pillarW), wallMat);
        p1.position.set(0, wallH / 2, -len / 2 + pillarW / 2);
        p1.castShadow = true;
        p1.receiveShadow = true;
        group.add(p1);

        const p2 = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, pillarW), wallMat);
        p2.position.set(0, wallH / 2, len / 2 - pillarW / 2);
        p2.castShadow = true;
        p2.receiveShadow = true;
        group.add(p2);
      }

      // Lintel over door (from 2.1m to 2.6m)
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH - 2.1, doorW), wallMat);
      lintel.position.set(0, 2.1 + (wallH - 2.1) / 2, 0);
      lintel.castShadow = true;
      group.add(lintel);

      rootGroup.add(group);
    } else if (w.type === 'window') {
      // Wall with Panoramic Window (Sill 0.85m, Window up to 2.2m)
      const group = new THREE.Group();
      group.position.set(cx, 0, cz);
      group.rotation.y = angle;

      // Sill wall
      const sill = new THREE.Mesh(new THREE.BoxGeometry(wallT, 0.85, len), wallMat);
      sill.position.y = 0.85 / 2;
      sill.castShadow = true;
      group.add(sill);

      // Window Glass
      const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.35, len), glassMat);
      winGlass.position.y = 0.85 + 1.35 / 2;
      group.add(winGlass);

      // Lintel
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH - 2.2, len), wallMat);
      lintel.position.y = 2.2 + (wallH - 2.2) / 2;
      lintel.castShadow = true;
      group.add(lintel);

      rootGroup.add(group);
    } else {
      // Solid Wall
      const wallGeo = new THREE.BoxGeometry(wallT, wallH, len);
      const wallMesh = new THREE.Mesh(wallGeo, wallMat);
      wallMesh.position.set(cx, wallH / 2, cz);
      wallMesh.rotation.y = angle;
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      rootGroup.add(wallMesh);

      // Dark Baseboard
      const bbGeo = new THREE.BoxGeometry(wallT + 0.02, 0.08, len);
      const bbMesh = new THREE.Mesh(bbGeo, wallDarkTrim);
      bbMesh.position.set(cx, 0.04, cz);
      bbMesh.rotation.y = angle;
      rootGroup.add(bbMesh);
    }
  });

  // ---------------------------------------------------------------------------
  // 5. DETAILED FURNITURE GENERATORS (Matches Mongolian luxury apartment styling)
  // ---------------------------------------------------------------------------
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5a3d28, roughness: 0.5 });
  const lightWoodMat = new THREE.MeshStandardMaterial({ color: 0x8a6d4d, roughness: 0.45 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.25 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1f242e, roughness: 0.3 });
  const goldAccentMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 });

  layout.furniture.forEach((f) => {
    const itemGroup = new THREE.Group();
    itemGroup.position.set(f.pos[0], 0, f.pos[1]);
    if (f.rot) itemGroup.rotation.y = f.rot;

    switch (f.type) {
      case 'bed': {
        const isMaster = f.options?.isMaster ?? true;
        const bW = isMaster ? 2.4 : 1.6;
        const bD = 2.6;

        // Wooden base
        const bBase = new THREE.Mesh(new THREE.BoxGeometry(bW, 0.35, bD), woodMat);
        bBase.position.y = 0.175;
        bBase.castShadow = true;
        itemGroup.add(bBase);

        // Upholstered headboard
        const hb = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.2, 1.25, 0.18), new THREE.MeshStandardMaterial({ color: 0x3d4654, roughness: 0.7 }));
        hb.position.set(0, 0.75, -bD / 2 + 0.09);
        hb.castShadow = true;
        itemGroup.add(hb);

        // Mattress
        const mattress = new THREE.Mesh(new THREE.BoxGeometry(bW - 0.1, 0.28, bD - 0.2), whiteMat);
        mattress.position.set(0, 0.45, 0.05);
        mattress.castShadow = true;
        itemGroup.add(mattress);

        // Duvet / Blanket with accent
        const duvetMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });
        const duvet = new THREE.Mesh(new THREE.BoxGeometry(bW - 0.06, 0.12, bD * 0.65), duvetMat);
        duvet.position.set(0, 0.58, 0.35);
        itemGroup.add(duvet);

        // Pillows
        const pillowCount = isMaster ? 2 : 1;
        for (let i = 0; i < pillowCount; i++) {
          const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, 0.45), whiteMat);
          const px = isMaster ? (i === 0 ? -0.55 : 0.55) : 0;
          pillow.position.set(px, 0.64, -bD / 2 + 0.5);
          itemGroup.add(pillow);
        }

        // Nightstands with bedside lamps
        [-bW / 2 - 0.32, bW / 2 + 0.32].forEach((nsX) => {
          const ns = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.45), lightWoodMat);
          ns.position.set(nsX, 0.225, -bD / 2 + 0.4);
          itemGroup.add(ns);

          const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.35, 16), whiteMat);
          lamp.position.set(nsX, 0.65, -bD / 2 + 0.4);
          itemGroup.add(lamp);
        });
        break;
      }

      case 'sofa': {
        const sW = f.size ? f.size[0] : 3.2;
        const sD = f.size ? f.size[1] : 1.1;
        const sofaColor = f.color ?? 0x334155;
        const sofaMat = new THREE.MeshStandardMaterial({ color: sofaColor, roughness: 0.75 });

        // Area Rug underneath
        const rug = new THREE.Mesh(
          new THREE.BoxGeometry(sW + 0.8, 0.02, sD + 1.6),
          new THREE.MeshStandardMaterial({ color: 0xd8cbbe, roughness: 0.9 })
        );
        rug.position.set(0, 0.01, 0.6);
        itemGroup.add(rug);

        // Sofa Seat Base
        const sBase = new THREE.Mesh(new THREE.BoxGeometry(sW, 0.42, sD), sofaMat);
        sBase.position.y = 0.21;
        sBase.castShadow = true;
        itemGroup.add(sBase);

        // Sofa Backrest
        const sBack = new THREE.Mesh(new THREE.BoxGeometry(sW, 0.65, 0.28), sofaMat);
        sBack.position.set(0, 0.65, -sD / 2 + 0.14);
        sBack.castShadow = true;
        itemGroup.add(sBack);

        // Armrests
        [-sW / 2 + 0.14, sW / 2 - 0.14].forEach((arX) => {
          const ar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, sD), sofaMat);
          ar.position.set(arX, 0.48, 0);
          itemGroup.add(ar);
        });

        // Cushions / Throw Pillows
        const cMat1 = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.6 });
        const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.38, 0.15), cMat1);
        c1.position.set(-sW / 2 + 0.45, 0.55, -sD / 2 + 0.3);
        itemGroup.add(c1);

        const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.38, 0.15), whiteMat);
        c2.position.set(sW / 2 - 0.45, 0.55, -sD / 2 + 0.3);
        itemGroup.add(c2);
        break;
      }

      case 'coffeeTable': {
        const ct = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.38, 0.75), woodMat);
        ct.position.y = 0.19;
        ct.castShadow = true;
        itemGroup.add(ct);

        // Decorative tray/bowl
        const decor = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.06, 16), goldAccentMat);
        decor.position.set(0.2, 0.41, 0);
        itemGroup.add(decor);
        break;
      }

      case 'tv': {
        // TV Console
        const stand = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.46, 0.45), darkMat);
        stand.position.y = 0.23;
        stand.castShadow = true;
        itemGroup.add(stand);

        // Sleek Flat OLED TV
        const tv = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.15, 0.06), new THREE.MeshStandardMaterial({ color: 0x090b10, roughness: 0.1 }));
        tv.position.set(0, 1.25, 0);
        tv.castShadow = true;
        itemGroup.add(tv);

        // TV Stand Leg
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.25, 0.25), darkMat);
        leg.position.set(0, 0.58, 0);
        itemGroup.add(leg);
        break;
      }

      case 'kitchen': {
        const kW = f.size ? f.size[0] : 2.8;
        const kD = f.size ? f.size[1] : 0.7;

        // Base Cabinets
        const baseCab = new THREE.Mesh(new THREE.BoxGeometry(kW, 0.86, kD), woodMat);
        baseCab.position.y = 0.43;
        baseCab.castShadow = true;
        itemGroup.add(baseCab);

        // Quartz Countertop
        const top = new THREE.Mesh(new THREE.BoxGeometry(kW + 0.04, 0.06, kD + 0.04), whiteMat);
        top.position.y = 0.89;
        itemGroup.add(top);

        // Induction Cooktop
        const hob = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.5), new THREE.MeshStandardMaterial({ color: 0x111111 }));
        hob.position.set(-kW / 4, 0.93, 0);
        itemGroup.add(hob);

        // Sink & Chrome Faucet
        const sink = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.02, 0.45), new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.8 }));
        sink.position.set(kW / 4, 0.93, 0);
        itemGroup.add(sink);

        const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 12), goldAccentMat);
        faucet.position.set(kW / 4, 1.08, -kD / 4);
        itemGroup.add(faucet);

        // Refrigerator Tower
        const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.0, kD), new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.4 }));
        fridge.position.set(kW / 2 + 0.38, 1.0, 0);
        fridge.castShadow = true;
        itemGroup.add(fridge);
        break;
      }

      case 'dining': {
        const seats = f.options?.seats ?? 4;
        const dW = seats === 6 ? 2.0 : 1.5;
        const dD = 0.9;

        // Table top
        const dt = new THREE.Mesh(new THREE.BoxGeometry(dW, 0.06, dD), lightWoodMat);
        dt.position.y = 0.74;
        dt.castShadow = true;
        itemGroup.add(dt);

        // 4 Legs
        [-dW / 2 + 0.1, dW / 2 - 0.1].forEach((lx) => {
          [-dD / 2 + 0.1, dD / 2 - 0.1].forEach((lz) => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.71, 12), darkMat);
            leg.position.set(lx, 0.355, lz);
            itemGroup.add(leg);
          });
        });

        // Chairs
        const chairCount = seats === 6 ? 3 : 2;
        [-dD / 2 - 0.35, dD / 2 + 0.35].forEach((cz, sideIdx) => {
          for (let i = 0; i < chairCount; i++) {
            const cx = -dW / 2 + (i + 0.5) * (dW / chairCount);
            const chair = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), woodMat);
            chair.position.set(cx, 0.225, cz);

            const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.06), darkMat);
            back.position.set(cx, 0.65, cz + (sideIdx === 0 ? -0.18 : 0.18));
            itemGroup.add(chair);
            itemGroup.add(back);
          }
        });
        break;
      }

      case 'bath': {
        const hasTub = f.options?.hasTub ?? true;

        if (hasTub) {
          // Modern Bathtub
          const tub = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.58, 0.75), whiteMat);
          tub.position.set(0, 0.29, -0.6);
          tub.castShadow = true;
          itemGroup.add(tub);

          // Water surface
          const water = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.55), new THREE.MeshStandardMaterial({ color: 0x67e8f9, roughness: 0.1, opacity: 0.7, transparent: true }));
          water.rotation.x = -Math.PI / 2;
          water.position.set(0, 0.52, -0.6);
          itemGroup.add(water);
        } else {
          // Walk-in Shower cabin
          const showerFloor = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 1.0), slateMat);
          showerFloor.position.set(0, 0.04, -0.6);
          itemGroup.add(showerFloor);

          const showerGlass = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 0.04), glassMat);
          showerGlass.position.set(0, 1.04, -0.1);
          itemGroup.add(showerGlass);
        }

        // Vanity with Mirror
        const vanity = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.78, 0.52), woodMat);
        vanity.position.set(0.6, 0.39, 0.6);
        itemGroup.add(vanity);

        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.04), new THREE.MeshStandardMaterial({ color: 0x93c5fd, metalness: 0.95, roughness: 0.05 }));
        mirror.position.set(0.6, 1.45, 0.84);
        itemGroup.add(mirror);

        // Toilet
        const toilet = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.62), whiteMat);
        toilet.position.set(-0.6, 0.22, 0.5);
        itemGroup.add(toilet);

        const cistern = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.22), whiteMat);
        cistern.position.set(-0.6, 0.62, 0.7);
        itemGroup.add(cistern);
        break;
      }

      case 'wardrobe': {
        const wW = f.size ? f.size[0] : 2.0;
        const wD = f.size ? f.size[1] : 0.6;
        const ward = new THREE.Mesh(new THREE.BoxGeometry(wW, 2.3, wD), darkMat);
        ward.position.y = 1.15;
        ward.castShadow = true;
        itemGroup.add(ward);

        // Vertical door lines
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.2, wD + 0.02), goldAccentMat);
        line.position.y = 1.15;
        itemGroup.add(line);
        break;
      }

      case 'desk': {
        const desk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.74, 0.65), lightWoodMat);
        desk.position.y = 0.37;
        desk.castShadow = true;
        itemGroup.add(desk);

        // Chair
        const ch = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), darkMat);
        ch.position.set(0, 0.225, 0.45);
        itemGroup.add(ch);
        break;
      }

      case 'hallRack': {
        const rack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 0.45), darkMat);
        rack.position.y = 1.1;
        rack.castShadow = true;
        itemGroup.add(rack);
        break;
      }

      case 'plant': {
        // Ceramic Pot
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.45, 16), whiteMat);
        pot.position.y = 0.225;
        itemGroup.add(pot);

        // Lush green leaves
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x226633, roughness: 0.6 });
        for (let i = 0; i < 5; i++) {
          const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), leafMat);
          leaf.scale.set(1.4, 0.4, 1.2);
          leaf.position.set(
            Math.sin((i * Math.PI * 2) / 5) * 0.18,
            0.55 + Math.random() * 0.15,
            Math.cos((i * Math.PI * 2) / 5) * 0.18
          );
          itemGroup.add(leaf);
        }
        break;
      }
    }

    furnitureGroup.add(itemGroup);
  });

  rootGroup.add(furnitureGroup);

  return {
    rootGroup,
    furnitureGroup,
    highlightsMap,
    blueprintPlane,
    bounds: { width: layout.width, depth: layout.depth }
  };
}
