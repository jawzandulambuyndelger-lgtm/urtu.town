import { type Apartment } from './apartments';

export interface RoomZone {
  name: string;
  area: number;
  type: 'living' | 'bed' | 'kitchen' | 'bath' | 'hall' | 'balcony';
  bounds: [number, number, number, number]; // [x1, z1, x2, z2]
  anchor: [number, number]; // [x, z] for pin & camera focus
}

export interface WallSegment {
  p1: [number, number]; // [x1, z1]
  p2: [number, number]; // [x2, z2]
  type: 'wall' | 'door' | 'window' | 'rail' | 'glass';
}

export interface FurnitureItem {
  type: 'bed' | 'sofa' | 'tv' | 'kitchen' | 'dining' | 'bath' | 'wardrobe' | 'plant' | 'desk' | 'hallRack' | 'coffeeTable';
  pos: [number, number]; // [x, z]
  rot?: number; // Y rotation in radians
  size?: [number, number]; // custom width / depth
  color?: number | string;
  options?: Record<string, any>;
}

export interface Apartment3DLayout {
  width: number;
  depth: number;
  zones: RoomZone[];
  walls: WallSegment[];
  furniture: FurnitureItem[];
}

// =============================================================================
// ACCURATE ARCHITECTURAL LAYOUTS MATCHING THE OFFICIAL BLUEPRINTS 1-TO-1
// The zones array strictly follows the exact order and numbering of apartment.breakdown
// so that Pin 1 = Item 1, Pin 2 = Item 2, Pin 3 = Item 3, etc.
// =============================================================================

export const RESIDENCE_LAYOUTS: Record<string, Apartment3DLayout> = {
  // ---------------------------------------------------------------------------
  // 1. Б БЛОК · A загвар (24.78 м² Studio) - Matches plan_b_block_a_24_78m2.jpg
  // 1. Зочны өрөө, гал тогоо (17.08 м²)
  // 2. Ариун цэврийн өрөө (2.37 м²)
  // 3. Үүдний хэсэг (2.54 м²)
  // 4. Тагт (1/2 эзлэхүүн) (2.83 м²)
  // ---------------------------------------------------------------------------
  'b-block-a-1room': {
    width: 5.6,
    depth: 6.8,
    zones: [
      { name: 'Зочны өрөө, гал тогоо', area: 17.08, type: 'living', bounds: [-2.4, -2.1, 2.4, 1.2], anchor: [0.0, -0.4] },
      { name: 'Ариун цэврийн өрөө', area: 2.37, type: 'bath', bounds: [-2.4, 1.2, -0.2, 3.2], anchor: [-1.3, 2.2] },
      { name: 'Үүдний хэсэг', area: 2.54, type: 'hall', bounds: [-0.2, 1.2, 2.4, 3.2], anchor: [1.1, 2.2] },
      { name: 'Тагт (1/2 эзлэхүүн)', area: 2.83, type: 'balcony', bounds: [-2.4, -3.2, 0.6, -2.1], anchor: [-0.9, -2.65] }
    ],
    walls: [
      { p1: [-2.4, -3.2], p2: [0.6, -3.2], type: 'rail' },
      { p1: [-2.4, -3.2], p2: [-2.4, -2.1], type: 'rail' },
      { p1: [0.6, -3.2], p2: [0.6, -2.1], type: 'wall' },
      { p1: [-2.4, -2.1], p2: [0.6, -2.1], type: 'glass' },
      { p1: [0.6, -2.1], p2: [2.4, -2.1], type: 'wall' },
      { p1: [2.4, -2.1], p2: [2.4, 3.2], type: 'wall' },
      { p1: [2.4, 3.2], p2: [-0.2, 3.2], type: 'door' },
      { p1: [-0.2, 3.2], p2: [-2.4, 3.2], type: 'wall' },
      { p1: [-2.4, 3.2], p2: [-2.4, -2.1], type: 'wall' },
      { p1: [-2.4, 1.2], p2: [-0.2, 1.2], type: 'door' },
      { p1: [-0.2, 1.2], p2: [-0.2, 3.2], type: 'wall' }
    ],
    furniture: [
      { type: 'sofa', pos: [-1.3, -0.5], rot: Math.PI / 2, size: [2.6, 1.1], color: 0x3d4e42 },
      { type: 'coffeeTable', pos: [-0.2, -0.5], rot: Math.PI / 2 },
      { type: 'tv', pos: [2.2, -0.5], rot: -Math.PI / 2 },
      { type: 'kitchen', pos: [1.9, -1.5], rot: 0, size: [2.4, 0.7], options: { isL: true } },
      { type: 'bath', pos: [-1.3, 2.2], rot: 0, options: { hasTub: false } },
      { type: 'hallRack', pos: [1.8, 2.7], rot: -Math.PI / 2 },
      { type: 'plant', pos: [-2.0, -1.7] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 2. Б БЛОК · H / B загвар (28.75 м² 1-Room) - Matches plan_b_block_hb_28_75m2.jpg
  // 1. Зочны өрөө (14.16 м²)
  // 2. Гал тогоо (5.00 м²)
  // 3. Ариун цэврийн өрөө (2.24 м²)
  // 4. Үүдний хэсэг (3.90 м²)
  // 5. Тагт (3.45 м²)
  // ---------------------------------------------------------------------------
  'b-block-hb-1room': {
    width: 6.2,
    depth: 7.2,
    zones: [
      { name: 'Зочны өрөө', area: 14.16, type: 'living', bounds: [-2.7, -2.2, 1.1, 1.6], anchor: [-0.8, -0.3] },
      { name: 'Гал тогоо', area: 5.00, type: 'kitchen', bounds: [1.1, -2.2, 2.7, 1.6], anchor: [1.9, -0.3] },
      { name: 'Ариун цэврийн өрөө', area: 2.24, type: 'bath', bounds: [-2.7, 1.6, -0.5, 3.4], anchor: [-1.6, 2.5] },
      { name: 'Үүдний хэсэг', area: 3.90, type: 'hall', bounds: [-0.5, 1.6, 2.7, 3.4], anchor: [1.1, 2.5] },
      { name: 'Тагт', area: 3.45, type: 'balcony', bounds: [-2.7, -3.4, 0.8, -2.2], anchor: [-0.95, -2.8] }
    ],
    walls: [
      { p1: [-2.7, -3.4], p2: [0.8, -3.4], type: 'rail' },
      { p1: [-2.7, -3.4], p2: [-2.7, -2.2], type: 'rail' },
      { p1: [0.8, -3.4], p2: [0.8, -2.2], type: 'wall' },
      { p1: [-2.7, -2.2], p2: [0.8, -2.2], type: 'glass' },
      { p1: [0.8, -2.2], p2: [2.7, -2.2], type: 'wall' },
      { p1: [2.7, -2.2], p2: [2.7, 3.4], type: 'wall' },
      { p1: [2.7, 3.4], p2: [-0.5, 3.4], type: 'door' },
      { p1: [-0.5, 3.4], p2: [-2.7, 3.4], type: 'wall' },
      { p1: [-2.7, 3.4], p2: [-2.7, -2.2], type: 'wall' },
      { p1: [1.1, -2.2], p2: [1.1, 0.4], type: 'wall' },
      { p1: [-2.7, 1.6], p2: [-0.5, 1.6], type: 'door' },
      { p1: [-0.5, 1.6], p2: [-0.5, 3.4], type: 'wall' }
    ],
    furniture: [
      { type: 'sofa', pos: [-1.4, -0.6], rot: Math.PI / 2, size: [2.8, 1.1] },
      { type: 'coffeeTable', pos: [-0.3, -0.6], rot: Math.PI / 2 },
      { type: 'tv', pos: [0.9, -0.6], rot: -Math.PI / 2 },
      { type: 'kitchen', pos: [2.3, -0.8], rot: -Math.PI / 2, size: [2.8, 0.7] },
      { type: 'dining', pos: [1.9, 0.8], rot: 0, options: { seats: 2 } },
      { type: 'bath', pos: [-1.6, 2.5], rot: 0, options: { hasTub: false } },
      { type: 'wardrobe', pos: [1.8, 2.8], rot: -Math.PI / 2, size: [2.0, 0.6] },
      { type: 'plant', pos: [-2.3, -1.8] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 3. Б БЛОК · E загвар (43.81 м² 2-Room) - Matches plan_b_block_e_43_81m2.jpg
  // 1. Зочны өрөө, гал тогоо (22.32 м²)
  // 2. Унтлагын өрөө (9.40 м²)
  // 3. Ариун цэврийн өрөө (3.47 м²)
  // 4. Үүдний хэсэг (5.15 м²)
  // 5. Тагт (3.47 м²)
  // ---------------------------------------------------------------------------
  'b-block-e-2room': {
    width: 7.6,
    depth: 7.4,
    zones: [
      { name: 'Зочны өрөө, гал тогоо', area: 22.32, type: 'living', bounds: [-0.2, -2.3, 3.4, 1.8], anchor: [1.6, -0.2] },
      { name: 'Унтлагын өрөө', area: 9.40, type: 'bed', bounds: [-3.4, -2.3, -0.2, 1.8], anchor: [-1.8, -0.2] },
      { name: 'Ариун цэврийн өрөө', area: 3.47, type: 'bath', bounds: [-3.4, 1.8, -1.0, 3.5], anchor: [-2.2, 2.6] },
      { name: 'Үүдний хэсэг', area: 5.15, type: 'hall', bounds: [-1.0, 1.8, 3.4, 3.5], anchor: [1.2, 2.6] },
      { name: 'Тагт', area: 3.47, type: 'balcony', bounds: [0.8, -3.5, 3.4, -2.3], anchor: [2.1, -2.9] }
    ],
    walls: [
      { p1: [0.8, -3.5], p2: [3.4, -3.5], type: 'rail' },
      { p1: [0.8, -3.5], p2: [0.8, -2.3], type: 'rail' },
      { p1: [3.4, -3.5], p2: [3.4, -2.3], type: 'wall' },
      { p1: [0.8, -2.3], p2: [3.4, -2.3], type: 'glass' },
      { p1: [-3.4, -2.3], p2: [0.8, -2.3], type: 'window' },
      { p1: [3.4, -2.3], p2: [3.4, 3.5], type: 'wall' },
      { p1: [3.4, 3.5], p2: [-1.0, 3.5], type: 'door' },
      { p1: [-1.0, 3.5], p2: [-3.4, 3.5], type: 'wall' },
      { p1: [-3.4, 3.5], p2: [-3.4, -2.3], type: 'wall' },
      { p1: [-0.2, -2.3], p2: [-0.2, 0.4], type: 'wall' },
      { p1: [-0.2, 0.4], p2: [-0.2, 1.8], type: 'door' },
      { p1: [-3.4, 1.8], p2: [-1.0, 1.8], type: 'door' },
      { p1: [-1.0, 1.8], p2: [-1.0, 3.5], type: 'wall' }
    ],
    furniture: [
      { type: 'bed', pos: [-1.8, -0.5], rot: 0, options: { isMaster: true } },
      { type: 'wardrobe', pos: [-3.0, 0.8], rot: Math.PI / 2, size: [2.2, 0.6] },
      { type: 'sofa', pos: [1.8, -0.6], rot: Math.PI, size: [3.2, 1.1] },
      { type: 'coffeeTable', pos: [1.8, 0.4], rot: 0 },
      { type: 'tv', pos: [1.8, 1.6], rot: 0 },
      { type: 'kitchen', pos: [3.0, -1.0], rot: -Math.PI / 2, size: [2.6, 0.7] },
      { type: 'dining', pos: [0.9, 0.6], rot: 0, options: { seats: 4 } },
      { type: 'bath', pos: [-2.2, 2.6], rot: 0, options: { hasTub: true } },
      { type: 'hallRack', pos: [2.8, 2.8], rot: -Math.PI / 2 },
      { type: 'plant', pos: [0.3, -2.0] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 4. Б БЛОК · C / G загвар (44.32 м² 2-Room) - Matches plan_b_block_cg_44_32m2.jpg
  // 1. Зочны өрөө (15.84 м²)
  // 2. Гал тогоо (8.09 м²)
  // 3. Унтлагын өрөө (8.70 м²)
  // 4. Ариун цэврийн өрөө (4.25 м²)
  // 5. Үүдний хэсэг (3.24 м²)
  // 6. Тагт (4.21 м²)
  // ---------------------------------------------------------------------------
  'b-block-cg-2room': {
    width: 7.8,
    depth: 7.6,
    zones: [
      { name: 'Зочны өрөө', area: 15.84, type: 'living', bounds: [-3.5, -2.4, 0.5, 1.8], anchor: [-1.5, -0.3] },
      { name: 'Гал тогоо', area: 8.09, type: 'kitchen', bounds: [0.5, -2.4, 3.5, 0.4], anchor: [2.0, -1.0] },
      { name: 'Унтлагын өрөө', area: 8.70, type: 'bed', bounds: [0.5, 0.4, 3.5, 3.6], anchor: [2.0, 2.0] },
      { name: 'Ариун цэврийн өрөө', area: 4.25, type: 'bath', bounds: [-3.5, 1.8, -1.2, 3.6], anchor: [-2.3, 2.7] },
      { name: 'Үүдний хэсэг', area: 3.24, type: 'hall', bounds: [-1.2, 1.8, 0.5, 3.6], anchor: [-0.3, 2.7] },
      { name: 'Тагт', area: 4.21, type: 'balcony', bounds: [-3.5, -3.6, -0.7, -2.4], anchor: [-2.1, -3.0] }
    ],
    walls: [
      { p1: [-3.5, -3.6], p2: [-0.7, -3.6], type: 'rail' },
      { p1: [-3.5, -3.6], p2: [-3.5, -2.4], type: 'rail' },
      { p1: [-0.7, -3.6], p2: [-0.7, -2.4], type: 'wall' },
      { p1: [-3.5, -2.4], p2: [-0.7, -2.4], type: 'glass' },
      { p1: [-0.7, -2.4], p2: [3.5, -2.4], type: 'window' },
      { p1: [3.5, -2.4], p2: [3.5, 3.6], type: 'wall' },
      { p1: [3.5, 3.6], p2: [-1.2, 3.6], type: 'door' },
      { p1: [-1.2, 3.6], p2: [-3.5, 3.6], type: 'wall' },
      { p1: [-3.5, 3.6], p2: [-3.5, -2.4], type: 'wall' },
      { p1: [0.5, -2.4], p2: [0.5, 1.8], type: 'door' },
      { p1: [0.5, 0.4], p2: [3.5, 0.4], type: 'door' },
      { p1: [-3.5, 1.8], p2: [-1.2, 1.8], type: 'door' },
      { p1: [-1.2, 1.8], p2: [-1.2, 3.6], type: 'wall' }
    ],
    furniture: [
      { type: 'sofa', pos: [-2.0, -0.6], rot: 0, size: [2.8, 1.1] },
      { type: 'coffeeTable', pos: [-2.0, 0.4], rot: 0 },
      { type: 'tv', pos: [-0.8, 1.5], rot: 0 },
      { type: 'kitchen', pos: [3.1, -1.0], rot: -Math.PI / 2, size: [2.6, 0.7] },
      { type: 'dining', pos: [1.6, -0.3], rot: 0, options: { seats: 4 } },
      { type: 'bed', pos: [2.0, 2.0], rot: Math.PI / 2, options: { isMaster: true } },
      { type: 'wardrobe', pos: [3.1, 2.2], rot: -Math.PI / 2, size: [1.8, 0.6] },
      { type: 'bath', pos: [-2.3, 2.7], rot: 0, options: { hasTub: true } },
      { type: 'plant', pos: [-0.4, -2.1] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 5. Б БЛОК · D / F загвар (55.53 м² 2-Room) - Matches plan_b_block_df_55_53m2.jpg
  // 1. Зочны өрөө (21.05 м²)
  // 2. Унтлагын өрөө (10.06 м²)
  // 3. Гал тогоо (9.12 м²)
  // 4. Үүдний хэсэг (6.71 м²)
  // 5. Ариун цэврийн өрөө (4.04 м²)
  // 6. Тагт (3.45 м²)
  // ---------------------------------------------------------------------------
  'b-block-df-2room': {
    width: 8.8,
    depth: 8.2,
    zones: [
      { name: 'Зочны өрөө', area: 21.05, type: 'living', bounds: [-0.4, -2.7, 4.0, 1.7], anchor: [1.8, -0.5] },
      { name: 'Унтлагын өрөө', area: 10.06, type: 'bed', bounds: [-4.0, -2.7, -0.4, 1.7], anchor: [-2.2, -0.5] },
      { name: 'Гал тогоо', area: 9.12, type: 'kitchen', bounds: [-0.4, 1.7, 4.0, 3.9], anchor: [1.8, 2.8] },
      { name: 'Үүдний хэсэг', area: 6.71, type: 'hall', bounds: [-1.8, 1.7, -0.4, 3.9], anchor: [-1.1, 2.8] },
      { name: 'Ариун цэврийн өрөө', area: 4.04, type: 'bath', bounds: [-4.0, 1.7, -1.8, 3.9], anchor: [-2.9, 2.8] },
      { name: 'Тагт', area: 3.45, type: 'balcony', bounds: [1.4, -3.9, 4.0, -2.7], anchor: [2.7, -3.3] }
    ],
    walls: [
      { p1: [1.4, -3.9], p2: [4.0, -3.9], type: 'rail' },
      { p1: [1.4, -3.9], p2: [1.4, -2.7], type: 'rail' },
      { p1: [4.0, -3.9], p2: [4.0, -2.7], type: 'wall' },
      { p1: [1.4, -2.7], p2: [4.0, -2.7], type: 'glass' },
      { p1: [-4.0, -2.7], p2: [1.4, -2.7], type: 'window' },
      { p1: [4.0, -2.7], p2: [4.0, 3.9], type: 'wall' },
      { p1: [4.0, 3.9], p2: [-1.8, 3.9], type: 'door' },
      { p1: [-1.8, 3.9], p2: [-4.0, 3.9], type: 'wall' },
      { p1: [-4.0, 3.9], p2: [-4.0, -2.7], type: 'wall' },
      { p1: [-0.4, -2.7], p2: [-0.4, 1.7], type: 'door' },
      { p1: [-0.4, 1.7], p2: [4.0, 1.7], type: 'wall' },
      { p1: [-4.0, 1.7], p2: [-1.8, 1.7], type: 'door' },
      { p1: [-1.8, 1.7], p2: [-1.8, 3.9], type: 'wall' }
    ],
    furniture: [
      { type: 'bed', pos: [-2.2, -0.7], rot: 0, options: { isMaster: true } },
      { type: 'wardrobe', pos: [-3.6, 0.5], rot: Math.PI / 2, size: [2.4, 0.6] },
      { type: 'sofa', pos: [2.0, -0.8], rot: Math.PI, size: [3.4, 1.2] },
      { type: 'coffeeTable', pos: [2.0, 0.3], rot: 0 },
      { type: 'tv', pos: [2.0, 1.4], rot: 0 },
      { type: 'dining', pos: [0.6, 0.4], rot: 0, options: { seats: 4 } },
      { type: 'kitchen', pos: [3.4, 2.8], rot: -Math.PI / 2, size: [3.0, 0.7], options: { isL: true } },
      { type: 'bath', pos: [-2.9, 2.8], rot: 0, options: { hasTub: true } },
      { type: 'hallRack', pos: [-1.1, 3.4], rot: 0 },
      { type: 'plant', pos: [0.8, -2.4] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 6. Б БЛОК · F загвар (72.70 м² 3-Room) - Matches plan_b_block_f_72_70m2.jpg
  // 1. Зочны өрөө (21.05 м²)
  // 2. Унтлагын өрөө 1 (Мастер) (13.38 м²)
  // 3. Унтлагын өрөө 2 (9.60 м²)
  // 4. Гал тогоо (9.12 м²)
  // 5. Үүдний хэсэг (6.71 м²)
  // 6. Ариун цэврийн өрөө 1 (4.74 м²)
  // 7. Ариун цэврийн өрөө 2 (3.45 м²)
  // 8. Тагт (3.45 м²)
  // ---------------------------------------------------------------------------
  'b-block-f-3room': {
    width: 11.2,
    depth: 8.8,
    zones: [
      { name: 'Зочны өрөө', area: 21.05, type: 'living', bounds: [-1.2, -2.9, 3.0, 1.8], anchor: [0.9, -0.5] },
      { name: 'Унтлагын өрөө 1 (Мастер)', area: 13.38, type: 'bed', bounds: [-5.2, -2.9, -1.2, 1.8], anchor: [-3.2, -0.5] },
      { name: 'Унтлагын өрөө 2', area: 9.60, type: 'bed', bounds: [3.0, -2.9, 5.2, 1.8], anchor: [4.1, -0.5] },
      { name: 'Гал тогоо', area: 9.12, type: 'kitchen', bounds: [0.8, 1.8, 5.2, 4.2], anchor: [3.0, 3.0] },
      { name: 'Үүдний хэсэг', area: 6.71, type: 'hall', bounds: [-1.2, 1.8, 0.8, 4.2], anchor: [-0.2, 3.0] },
      { name: 'Ариун цэврийн өрөө 1', area: 4.74, type: 'bath', bounds: [-5.2, 1.8, -2.8, 4.2], anchor: [-4.0, 3.0] },
      { name: 'Ариун цэврийн өрөө 2', area: 3.45, type: 'bath', bounds: [-2.8, 1.8, -1.2, 4.2], anchor: [-2.0, 3.0] },
      { name: 'Тагт', area: 3.45, type: 'balcony', bounds: [3.0, -4.2, 5.2, -2.9], anchor: [4.1, -3.55] }
    ],
    walls: [
      { p1: [3.0, -4.2], p2: [5.2, -4.2], type: 'rail' },
      { p1: [3.0, -4.2], p2: [3.0, -2.9], type: 'rail' },
      { p1: [5.2, -4.2], p2: [5.2, -2.9], type: 'wall' },
      { p1: [3.0, -2.9], p2: [5.2, -2.9], type: 'glass' },
      { p1: [-5.2, -2.9], p2: [3.0, -2.9], type: 'window' },
      { p1: [5.2, -2.9], p2: [5.2, 4.2], type: 'wall' },
      { p1: [5.2, 4.2], p2: [-1.2, 4.2], type: 'door' },
      { p1: [-1.2, 4.2], p2: [-5.2, 4.2], type: 'wall' },
      { p1: [-5.2, 4.2], p2: [-5.2, -2.9], type: 'wall' },
      { p1: [-1.2, -2.9], p2: [-1.2, 1.8], type: 'door' },
      { p1: [3.0, -2.9], p2: [3.0, 1.8], type: 'door' },
      { p1: [0.8, 1.8], p2: [5.2, 1.8], type: 'wall' },
      { p1: [-5.2, 1.8], p2: [-2.8, 1.8], type: 'door' },
      { p1: [-2.8, 1.8], p2: [-2.8, 4.2], type: 'wall' },
      { p1: [-2.8, 1.8], p2: [-1.2, 1.8], type: 'door' },
      { p1: [-1.2, 1.8], p2: [-1.2, 4.2], type: 'wall' }
    ],
    furniture: [
      { type: 'bed', pos: [-3.2, -0.7], rot: 0, options: { isMaster: true } },
      { type: 'wardrobe', pos: [-4.8, 0.4], rot: Math.PI / 2, size: [2.5, 0.6] },
      { type: 'bed', pos: [4.1, -0.7], rot: 0, options: { isMaster: false } },
      { type: 'sofa', pos: [0.8, -0.9], rot: Math.PI, size: [3.6, 1.2] },
      { type: 'coffeeTable', pos: [0.8, 0.2], rot: 0 },
      { type: 'tv', pos: [0.8, 1.4], rot: 0 },
      { type: 'dining', pos: [-0.4, 0.2], rot: 0, options: { seats: 4 } },
      { type: 'kitchen', pos: [4.6, 3.1], rot: -Math.PI / 2, size: [3.4, 0.7], options: { isL: true } },
      { type: 'bath', pos: [-4.0, 3.0], rot: 0, options: { hasTub: true } },
      { type: 'bath', pos: [-2.0, 3.0], rot: 0, options: { hasTub: false } }
    ]
  },

  // ---------------------------------------------------------------------------
  // 7. Б БЛОК · D загвар (79.50 м² 3-Room Luxury) - Matches plan_b_block_d_79_50m2.jpg
  // 1. Зочны өрөө (21.05 м²)
  // 2. Унтлагын өрөө 1 (13.38 м²)
  // 3. Унтлагын өрөө 2 (11.20 м²)
  // 4. Гал тогоо (9.12 м²)
  // 5. Үүдний хэсэг (6.71 м²)
  // 6. Ариун цэврийн өрөө 1 (4.74 м²)
  // 7. Ариун цэврийн өрөө 2 (3.45 м²)
  // 8. Тагт (3.45 м²)
  // ---------------------------------------------------------------------------
  'b-block-d-3room': {
    width: 11.6,
    depth: 9.0,
    zones: [
      { name: 'Зочны өрөө', area: 21.05, type: 'living', bounds: [-1.4, -3.0, 3.2, 1.8], anchor: [0.9, -0.6] },
      { name: 'Унтлагын өрөө 1', area: 13.38, type: 'bed', bounds: [-5.4, -3.0, -1.4, 1.8], anchor: [-3.4, -0.6] },
      { name: 'Унтлагын өрөө 2', area: 11.20, type: 'bed', bounds: [3.2, -3.0, 5.4, 1.8], anchor: [4.3, -0.6] },
      { name: 'Гал тогоо', area: 9.12, type: 'kitchen', bounds: [0.8, 1.8, 5.4, 4.3], anchor: [3.1, 3.0] },
      { name: 'Үүдний хэсэг', area: 6.71, type: 'hall', bounds: [-1.4, 1.8, 0.8, 4.3], anchor: [-0.3, 3.0] },
      { name: 'Ариун цэврийн өрөө 1', area: 4.74, type: 'bath', bounds: [-5.4, 1.8, -3.0, 4.3], anchor: [-4.2, 3.0] },
      { name: 'Ариун цэврийн өрөө 2', area: 3.45, type: 'bath', bounds: [-3.0, 1.8, -1.4, 4.3], anchor: [-2.2, 3.0] },
      { name: 'Тагт', area: 3.45, type: 'balcony', bounds: [3.2, -4.3, 5.4, -3.0], anchor: [4.3, -3.65] }
    ],
    walls: [
      { p1: [3.2, -4.3], p2: [5.4, -4.3], type: 'rail' },
      { p1: [3.2, -4.3], p2: [3.2, -3.0], type: 'rail' },
      { p1: [5.4, -4.3], p2: [5.4, -3.0], type: 'wall' },
      { p1: [3.2, -3.0], p2: [5.4, -3.0], type: 'glass' },
      { p1: [-5.4, -3.0], p2: [3.2, -3.0], type: 'window' },
      { p1: [5.4, -3.0], p2: [5.4, 4.3], type: 'wall' },
      { p1: [5.4, 4.3], p2: [-1.4, 4.3], type: 'door' },
      { p1: [-1.4, 4.3], p2: [-5.4, 4.3], type: 'wall' },
      { p1: [-5.4, 4.3], p2: [-5.4, -3.0], type: 'wall' },
      { p1: [-1.4, -3.0], p2: [-1.4, 1.8], type: 'door' },
      { p1: [3.2, -3.0], p2: [3.2, 1.8], type: 'door' },
      { p1: [0.8, 1.8], p2: [5.4, 1.8], type: 'wall' },
      { p1: [-5.4, 1.8], p2: [-3.0, 1.8], type: 'door' },
      { p1: [-3.0, 1.8], p2: [-3.0, 4.3], type: 'wall' },
      { p1: [-3.0, 1.8], p2: [-1.4, 1.8], type: 'door' },
      { p1: [-1.4, 1.8], p2: [-1.4, 4.3], type: 'wall' }
    ],
    furniture: [
      { type: 'bed', pos: [-3.4, -0.8], rot: 0, options: { isMaster: true } },
      { type: 'wardrobe', pos: [-5.0, 0.4], rot: Math.PI / 2, size: [2.6, 0.6] },
      { type: 'bed', pos: [4.3, -0.8], rot: 0, options: { isMaster: false } },
      { type: 'desk', pos: [4.9, 0.8], rot: -Math.PI / 2 },
      { type: 'sofa', pos: [0.8, -1.0], rot: Math.PI, size: [3.8, 1.3] },
      { type: 'coffeeTable', pos: [0.8, 0.2], rot: 0 },
      { type: 'tv', pos: [0.8, 1.4], rot: 0 },
      { type: 'dining', pos: [-0.6, 0.2], rot: 0, options: { seats: 6 } },
      { type: 'kitchen', pos: [4.8, 3.2], rot: -Math.PI / 2, size: [3.6, 0.7], options: { isL: true } },
      { type: 'bath', pos: [-4.2, 3.0], rot: 0, options: { hasTub: true } },
      { type: 'bath', pos: [-2.2, 3.0], rot: 0, options: { hasTub: false } },
      { type: 'plant', pos: [-1.0, -2.6] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 8. А БЛОК · D сууц (44.00 м² 2-Room) - Matches plan_d_44_00m2.jpg
  // 1. Зочны өрөө, гал тогоо (22.51 м²)
  // 2. Унтлагын өрөө (9.40 м²)
  // 3. Ариун цэврийн өрөө (3.47 м²)
  // 4. Үүдний өрөө (3.19 м²)
  // 5. Тагт (1/2) (3.47 м²)
  // ---------------------------------------------------------------------------
  'a-block-d-2room': {
    width: 7.8,
    depth: 7.2,
    zones: [
      { name: 'Зочны өрөө, гал тогоо', area: 22.51, type: 'living', bounds: [-0.2, -2.2, 3.5, 1.8], anchor: [1.65, -0.2] },
      { name: 'Унтлагын өрөө', area: 9.40, type: 'bed', bounds: [-3.5, -2.2, -0.2, 1.8], anchor: [-1.85, -0.2] },
      { name: 'Ариун цэврийн өрөө', area: 3.47, type: 'bath', bounds: [-3.5, 1.8, -1.0, 3.4], anchor: [-2.25, 2.6] },
      { name: 'Үүдний өрөө', area: 3.19, type: 'hall', bounds: [-1.0, 1.8, 3.5, 3.4], anchor: [1.25, 2.6] },
      { name: 'Тагт (1/2)', area: 3.47, type: 'balcony', bounds: [0.9, -3.4, 3.5, -2.2], anchor: [2.2, -2.8] }
    ],
    walls: [
      { p1: [0.9, -3.4], p2: [3.5, -3.4], type: 'rail' },
      { p1: [0.9, -3.4], p2: [0.9, -2.2], type: 'rail' },
      { p1: [3.5, -3.4], p2: [3.5, -2.2], type: 'wall' },
      { p1: [0.9, -2.2], p2: [3.5, -2.2], type: 'glass' },
      { p1: [-3.5, -2.2], p2: [0.9, -2.2], type: 'window' },
      { p1: [3.5, -2.2], p2: [3.5, 3.4], type: 'wall' },
      { p1: [3.5, 3.4], p2: [-1.0, 3.4], type: 'door' },
      { p1: [-1.0, 3.4], p2: [-3.5, 3.4], type: 'wall' },
      { p1: [-3.5, 3.4], p2: [-3.5, -2.2], type: 'wall' },
      { p1: [-0.2, -2.2], p2: [-0.2, 1.8], type: 'door' },
      { p1: [-3.5, 1.8], p2: [-1.0, 1.8], type: 'door' },
      { p1: [-1.0, 1.8], p2: [-1.0, 3.4], type: 'wall' }
    ],
    furniture: [
      { type: 'bed', pos: [-1.85, -0.4], rot: 0, options: { isMaster: true } },
      { type: 'sofa', pos: [1.8, -0.6], rot: Math.PI, size: [3.0, 1.1] },
      { type: 'coffeeTable', pos: [1.8, 0.4], rot: 0 },
      { type: 'tv', pos: [1.8, 1.4], rot: 0 },
      { type: 'kitchen', pos: [3.1, -1.0], rot: -Math.PI / 2, size: [2.6, 0.7] },
      { type: 'dining', pos: [0.8, 0.5], rot: 0, options: { seats: 4 } },
      { type: 'bath', pos: [-2.25, 2.6], rot: 0, options: { hasTub: true } }
    ]
  },

  // ---------------------------------------------------------------------------
  // 9. А БЛОК · B сууц (49.64 м² 2-Room) - Matches plan_b_49_64m2.jpg
  // 1. Том өрөө (17.42 м²)
  // 2. Гал тогоо (11.28 м²)
  // 3. Унтлагын өрөө (9.76 м²)
  // 4. Ариун цэврийн өрөө (4.31 м²)
  // 5. Үүдний өрөө (3.80 м²)
  // 6. Тагт (3.11 м²)
  // ---------------------------------------------------------------------------
  'a-block-b-2room': {
    width: 8.4,
    depth: 7.6,
    zones: [
      { name: 'Том өрөө', area: 17.42, type: 'living', bounds: [-1.4, -3.5, 1.6, 1.6], anchor: [0.1, -0.95] },
      { name: 'Гал тогоо', area: 11.28, type: 'kitchen', bounds: [1.6, -3.5, 3.8, 1.6], anchor: [2.7, -0.95] },
      { name: 'Унтлагын өрөө', area: 9.76, type: 'bed', bounds: [-3.8, -3.5, -1.4, 0.5], anchor: [-2.6, -1.5] },
      { name: 'Ариун цэврийн өрөө', area: 4.31, type: 'bath', bounds: [-3.8, 0.5, -1.4, 2.5], anchor: [-2.6, 1.5] },
      { name: 'Үүдний өрөө', area: 3.80, type: 'hall', bounds: [-3.8, 2.5, 1.6, 3.5], anchor: [-1.1, 3.0] },
      { name: 'Тагт', area: 3.11, type: 'balcony', bounds: [1.6, 1.6, 3.8, 3.5], anchor: [2.7, 2.55] }
    ],
    walls: [
      { p1: [1.6, 3.5], p2: [3.8, 3.5], type: 'rail' },
      { p1: [3.8, 1.6], p2: [3.8, 3.5], type: 'rail' },
      { p1: [1.6, 1.6], p2: [3.8, 1.6], type: 'glass' },
      { p1: [-3.8, -3.5], p2: [3.8, -3.5], type: 'window' },
      { p1: [3.8, -3.5], p2: [3.8, 1.6], type: 'wall' },
      { p1: [1.6, 3.5], p2: [-3.8, 3.5], type: 'door' },
      { p1: [-3.8, 3.5], p2: [-3.8, -3.5], type: 'wall' },
      { p1: [-1.4, -3.5], p2: [-1.4, 0.5], type: 'door' },
      { p1: [1.6, -3.5], p2: [1.6, 1.6], type: 'door' },
      { p1: [-3.8, 0.5], p2: [-1.4, 0.5], type: 'wall' },
      { p1: [-3.8, 2.5], p2: [-1.4, 2.5], type: 'door' }
    ],
    furniture: [
      { type: 'bed', pos: [-2.6, -1.8], rot: 0, options: { isMaster: true } },
      { type: 'sofa', pos: [0.1, -1.8], rot: 0, size: [3.0, 1.1] },
      { type: 'coffeeTable', pos: [0.1, -0.8], rot: 0 },
      { type: 'tv', pos: [0.1, 0.8], rot: 0 },
      { type: 'kitchen', pos: [3.4, -1.0], rot: -Math.PI / 2, size: [2.8, 0.7] },
      { type: 'dining', pos: [2.4, 0.6], rot: 0, options: { seats: 4 } },
      { type: 'bath', pos: [-2.6, 1.5], rot: 0, options: { hasTub: true } }
    ]
  },

  // ---------------------------------------------------------------------------
  // 10. А БЛОК · F сууц (49.78 м² 2-Room) - Matches plan_f_49_78m2.jpg
  // 1. Зочны өрөө (17.42 м²)
  // 2. Гал тогоо (11.39 м²)
  // 3. Унтлагын өрөө (13.01 м²)
  // 4. Ариун цэврийн өрөө (4.31 м²)
  // 5. Үүдний өрөө (3.65 м²)
  // ---------------------------------------------------------------------------
  'a-block-f-2room': {
    width: 8.4,
    depth: 7.6,
    zones: [
      { name: 'Зочны өрөө', area: 17.42, type: 'living', bounds: [-1.4, -3.5, 1.6, 1.6], anchor: [0.1, -0.95] },
      { name: 'Гал тогоо', area: 11.39, type: 'kitchen', bounds: [1.6, -3.5, 3.8, 1.6], anchor: [2.7, -0.95] },
      { name: 'Унтлагын өрөө', area: 13.01, type: 'bed', bounds: [-3.8, -3.5, -1.4, 0.5], anchor: [-2.6, -1.5] },
      { name: 'Ариун цэврийн өрөө', area: 4.31, type: 'bath', bounds: [-3.8, 0.5, -1.4, 2.5], anchor: [-2.6, 1.5] },
      { name: 'Үүдний өрөө', area: 3.65, type: 'hall', bounds: [-3.8, 2.5, 1.6, 3.5], anchor: [-1.1, 3.0] }
    ],
    walls: [
      { p1: [-3.8, -3.5], p2: [3.8, -3.5], type: 'window' },
      { p1: [3.8, -3.5], p2: [3.8, 3.5], type: 'wall' },
      { p1: [3.8, 3.5], p2: [-3.8, 3.5], type: 'door' },
      { p1: [-3.8, 3.5], p2: [-3.8, -3.5], type: 'wall' },
      { p1: [-1.4, -3.5], p2: [-1.4, 0.5], type: 'door' },
      { p1: [1.6, -3.5], p2: [1.6, 1.6], type: 'door' },
      { p1: [-3.8, 0.5], p2: [-1.4, 0.5], type: 'wall' },
      { p1: [-3.8, 2.5], p2: [-1.4, 2.5], type: 'door' }
    ],
    furniture: [
      { type: 'bed', pos: [-2.6, -1.8], rot: 0, options: { isMaster: true } },
      { type: 'sofa', pos: [0.1, -1.8], rot: 0, size: [3.0, 1.1] },
      { type: 'coffeeTable', pos: [0.1, -0.8], rot: 0 },
      { type: 'tv', pos: [0.1, 0.8], rot: 0 },
      { type: 'kitchen', pos: [3.4, -1.0], rot: -Math.PI / 2, size: [2.8, 0.7] },
      { type: 'dining', pos: [2.4, 0.6], rot: 0, options: { seats: 4 } },
      { type: 'bath', pos: [-2.6, 1.5], rot: 0, options: { hasTub: true } }
    ]
  },

  // ---------------------------------------------------------------------------
  // 11. А БЛОК · G сууц (50.89 м² 2-Room) - Matches plan_g_50_89m2.jpg
  // 1. Зочны өрөө, хооллох хэсэг (19.81 м²)
  // 2. Унтлагын өрөө (11.08 м²)
  // 3. Гал тогоо (9.24 м²)
  // 4. Ариун цэврийн өрөө (4.05 м²)
  // 5. Хонгил (3.63 м²)
  // 6. Үүдний өрөө (3.11 м²)
  // 7. Тагт (1/2) (3.45 м²)
  // ---------------------------------------------------------------------------
  'a-block-g-2room': {
    width: 8.6,
    depth: 7.8,
    zones: [
      { name: 'Зочны өрөө, хооллох хэсэг', area: 19.81, type: 'living', bounds: [-1.4, -3.6, 1.7, 1.7], anchor: [0.15, -0.95] },
      { name: 'Унтлагын өрөө', area: 11.08, type: 'bed', bounds: [-3.9, -3.6, -1.4, 0.5], anchor: [-2.65, -1.55] },
      { name: 'Гал тогоо', area: 9.24, type: 'kitchen', bounds: [1.7, -3.6, 3.9, 1.7], anchor: [2.8, -0.95] },
      { name: 'Ариун цэврийн өрөө', area: 4.05, type: 'bath', bounds: [-3.9, 0.5, -1.4, 2.5], anchor: [-2.65, 1.5] },
      { name: 'Хонгил', area: 3.63, type: 'hall', bounds: [-3.9, 2.5, -1.4, 3.6], anchor: [-2.65, 3.05] },
      { name: 'Үүдний өрөө', area: 3.11, type: 'hall', bounds: [-1.4, 2.5, 1.7, 3.6], anchor: [0.15, 3.05] },
      { name: 'Тагт (1/2)', area: 3.45, type: 'balcony', bounds: [1.7, 1.7, 3.9, 3.6], anchor: [2.8, 2.65] }
    ],
    walls: [
      { p1: [1.7, 3.6], p2: [3.9, 3.6], type: 'rail' },
      { p1: [3.9, 1.7], p2: [3.9, 3.6], type: 'rail' },
      { p1: [1.7, 1.7], p2: [3.9, 1.7], type: 'glass' },
      { p1: [-3.9, -3.6], p2: [3.9, -3.6], type: 'window' },
      { p1: [3.9, -3.6], p2: [3.9, 1.7], type: 'wall' },
      { p1: [1.7, 3.6], p2: [-3.9, 3.6], type: 'door' },
      { p1: [-3.9, 3.6], p2: [-3.9, -3.6], type: 'wall' },
      { p1: [-1.4, -3.5], p2: [-1.4, 0.5], type: 'door' },
      { p1: [1.7, -3.5], p2: [1.7, 1.7], type: 'door' },
      { p1: [-3.9, 0.5], p2: [-1.4, 0.5], type: 'wall' },
      { p1: [-3.9, 2.5], p2: [-1.4, 2.5], type: 'door' }
    ],
    furniture: [
      { type: 'bed', pos: [-2.65, -1.8], rot: 0, options: { isMaster: true } },
      { type: 'sofa', pos: [0.15, -1.8], rot: 0, size: [3.2, 1.1] },
      { type: 'coffeeTable', pos: [0.15, -0.8], rot: 0 },
      { type: 'tv', pos: [0.15, 0.8], rot: 0 },
      { type: 'kitchen', pos: [3.5, -1.0], rot: -Math.PI / 2, size: [2.8, 0.7] },
      { type: 'dining', pos: [2.5, 0.7], rot: 0, options: { seats: 4 } },
      { type: 'bath', pos: [-2.65, 1.5], rot: 0, options: { hasTub: true } }
    ]
  },

  // ---------------------------------------------------------------------------
  // 12. А БЛОК · A сууц (51.45 м² 2-Room) - Matches plan_a_51_45m2.jpg
  // 1. Том өрөө, хооллох хэсэг (19.81 м²)
  // 2. Унтлагын өрөө (11.08 м²)
  // 3. Гал тогоо (9.24 м²)
  // 4. Ариун цэврийн өрөө (5.15 м²)
  // 5. Хонгил (3.63 м²)
  // 6. Үүдний өрөө (3.11 м²)
  // 7. Тагт (1/2) (3.45 м²)
  // ---------------------------------------------------------------------------
  'a-block-a-2room': {
    width: 8.6,
    depth: 7.8,
    zones: [
      { name: 'Том өрөө, хооллох хэсэг', area: 19.81, type: 'living', bounds: [-1.2, -3.6, 1.8, 1.8], anchor: [0.3, -0.9] },
      { name: 'Унтлагын өрөө', area: 11.08, type: 'bed', bounds: [1.8, -3.6, 4.0, 1.8], anchor: [2.9, -0.9] },
      { name: 'Гал тогоо', area: 9.24, type: 'kitchen', bounds: [0.0, 1.8, 1.8, 3.6], anchor: [0.9, 2.7] },
      { name: 'Ариун цэврийн өрөө', area: 5.15, type: 'bath', bounds: [-4.0, -3.6, -1.2, -1.2], anchor: [-2.6, -2.4] },
      { name: 'Хонгил', area: 3.63, type: 'hall', bounds: [-4.0, -1.2, -1.2, 1.2], anchor: [-2.6, 0.0] },
      { name: 'Үүдний өрөө', area: 3.11, type: 'hall', bounds: [-4.0, 1.2, 0.0, 3.6], anchor: [-2.0, 2.4] },
      { name: 'Тагт (1/2)', area: 3.45, type: 'balcony', bounds: [1.8, 1.8, 4.0, 3.6], anchor: [2.9, 2.7] }
    ],
    walls: [
      { p1: [1.8, 3.6], p2: [4.0, 3.6], type: 'rail' },
      { p1: [4.0, 1.8], p2: [4.0, 3.6], type: 'rail' },
      { p1: [1.8, 1.8], p2: [4.0, 1.8], type: 'glass' },
      { p1: [-4.0, -3.6], p2: [4.0, -3.6], type: 'window' },
      { p1: [4.0, -3.6], p2: [4.0, 1.8], type: 'wall' },
      { p1: [0.0, 3.6], p2: [-4.0, 3.6], type: 'door' },
      { p1: [-4.0, 3.6], p2: [-4.0, -3.6], type: 'wall' },
      { p1: [1.8, -3.6], p2: [1.8, 1.8], type: 'door' },
      { p1: [0.0, 1.8], p2: [1.8, 1.8], type: 'wall' },
      { p1: [-4.0, -1.2], p2: [-1.2, -1.2], type: 'door' },
      { p1: [-1.2, -3.6], p2: [-1.2, 1.8], type: 'wall' }
    ],
    furniture: [
      { type: 'bed', pos: [2.9, -1.4], rot: 0, options: { isMaster: true } },
      { type: 'wardrobe', pos: [3.6, 0.6], rot: -Math.PI / 2, size: [2.0, 0.6] },
      { type: 'sofa', pos: [0.3, -2.0], rot: 0, size: [3.4, 1.2] },
      { type: 'coffeeTable', pos: [0.3, -1.0], rot: 0 },
      { type: 'tv', pos: [-1.0, -1.0], rot: Math.PI / 2 },
      { type: 'dining', pos: [0.3, 0.6], rot: 0, options: { seats: 4 } },
      { type: 'kitchen', pos: [0.9, 3.2], rot: Math.PI, size: [1.8, 0.7] },
      { type: 'bath', pos: [-2.6, -2.4], rot: 0, options: { hasTub: true } },
      { type: 'wardrobe', pos: [-3.6, 2.4], rot: Math.PI / 2, size: [1.8, 0.6] },
      { type: 'plant', pos: [-1.4, -3.2] }
    ]
  },

  // ---------------------------------------------------------------------------
  // 13. А БЛОК · E сууц (56.02 м² 2-Room) - Matches plan_e_56_02m2.jpg
  // 1. Зочны өрөө (21.21 м²)
  // 2. Унтлагын өрөө (11.06 м²)
  // 3. Гал тогоо (9.11 м²)
  // 4. Үүдний өрөө (6.96 м²)
  // 5. Ариун цэврийн өрөө (4.70 м²)
  // 6. Тагт (1/2) (3.43 м²)
  // ---------------------------------------------------------------------------
  'a-block-e-2room': {
    width: 8.8,
    depth: 8.0,
    zones: [
      { name: 'Зочны өрөө', area: 21.21, type: 'living', bounds: [-1.4, -3.6, 1.8, 1.8], anchor: [0.2, -0.9] },
      { name: 'Унтлагын өрөө', area: 11.06, type: 'bed', bounds: [1.8, -3.6, 4.0, 1.8], anchor: [2.9, -0.9] },
      { name: 'Гал тогоо', area: 9.11, type: 'kitchen', bounds: [0.0, 1.8, 1.8, 3.6], anchor: [0.9, 2.7] },
      { name: 'Үүдний өрөө', area: 6.96, type: 'hall', bounds: [-4.0, -1.2, 0.0, 3.6], anchor: [-2.0, 1.2] },
      { name: 'Ариун цэврийн өрөө', area: 4.70, type: 'bath', bounds: [-4.0, -3.6, -1.4, -1.2], anchor: [-2.7, -2.4] },
      { name: 'Тагт (1/2)', area: 3.43, type: 'balcony', bounds: [1.8, 1.8, 4.0, 3.6], anchor: [2.9, 2.7] }
    ],
    walls: [
      { p1: [1.8, 3.6], p2: [4.0, 3.6], type: 'rail' },
      { p1: [4.0, 1.8], p2: [4.0, 3.6], type: 'rail' },
      { p1: [1.8, 1.8], p2: [4.0, 1.8], type: 'glass' },
      { p1: [-4.0, -3.6], p2: [4.0, -3.6], type: 'window' },
      { p1: [4.0, -3.6], p2: [4.0, 1.8], type: 'wall' },
      { p1: [0.0, 3.6], p2: [-4.0, 3.6], type: 'door' },
      { p1: [-4.0, 3.6], p2: [-4.0, -3.6], type: 'wall' },
      { p1: [1.8, -3.6], p2: [1.8, 1.8], type: 'door' },
      { p1: [-1.4, -3.6], p2: [-1.4, 1.8], type: 'wall' },
      { p1: [-4.0, -1.2], p2: [-1.4, -1.2], type: 'door' }
    ],
    furniture: [
      { type: 'bed', pos: [2.9, -1.2], rot: 0, options: { isMaster: true } },
      { type: 'sofa', pos: [0.2, -1.8], rot: 0, size: [3.4, 1.2] },
      { type: 'coffeeTable', pos: [0.2, -0.8], rot: 0 },
      { type: 'tv', pos: [-1.2, -0.8], rot: Math.PI / 2 },
      { type: 'dining', pos: [0.2, 0.8], rot: 0, options: { seats: 4 } },
      { type: 'kitchen', pos: [0.9, 3.2], rot: Math.PI, size: [1.8, 0.7] },
      { type: 'bath', pos: [-2.7, -2.4], rot: 0, options: { hasTub: true } }
    ]
  },

  // ---------------------------------------------------------------------------
  // 14. А БЛОК · C сууц (56.09 м² 2-Room) - Matches plan_c_56_09m2.jpg
  // 1. Том өрөө, хооллох хэсэг (21.82 м²)
  // 2. Унтлагын өрөө (11.06 м²)
  // 3. Гал тогоо (9.12 м²)
  // 4. Үүдний өрөө (6.71 м²)
  // 5. Ариун цэврийн өрөө (4.04 м²)
  // 6. Тагт (1/2) (3.43 м²)
  // ---------------------------------------------------------------------------
  'a-block-c-2room': {
    width: 8.8,
    depth: 8.0,
    zones: [
      { name: 'Том өрөө, хооллох хэсэг', area: 21.82, type: 'living', bounds: [-1.4, -3.6, 1.8, 1.8], anchor: [0.2, -0.9] },
      { name: 'Унтлагын өрөө', area: 11.06, type: 'bed', bounds: [1.8, -3.6, 4.0, 1.8], anchor: [2.9, -0.9] },
      { name: 'Гал тогоо', area: 9.12, type: 'kitchen', bounds: [0.0, 1.8, 1.8, 3.6], anchor: [0.9, 2.7] },
      { name: 'Үүдний өрөө', area: 6.71, type: 'hall', bounds: [-4.0, -1.2, 0.0, 3.6], anchor: [-2.0, 1.2] },
      { name: 'Ариун цэврийн өрөө', area: 4.04, type: 'bath', bounds: [-4.0, -3.6, -1.4, -1.2], anchor: [-2.7, -2.4] },
      { name: 'Тагт (1/2)', area: 3.43, type: 'balcony', bounds: [1.8, 1.8, 4.0, 3.6], anchor: [2.9, 2.7] }
    ],
    walls: [
      { p1: [1.8, 3.6], p2: [4.0, 3.6], type: 'rail' },
      { p1: [4.0, 1.8], p2: [4.0, 3.6], type: 'rail' },
      { p1: [1.8, 1.8], p2: [4.0, 1.8], type: 'glass' },
      { p1: [-4.0, -3.6], p2: [4.0, -3.6], type: 'window' },
      { p1: [4.0, -3.6], p2: [4.0, 1.8], type: 'wall' },
      { p1: [0.0, 3.6], p2: [-4.0, 3.6], type: 'door' },
      { p1: [-4.0, 3.6], p2: [-4.0, -3.6], type: 'wall' },
      { p1: [1.8, -3.6], p2: [1.8, 1.8], type: 'door' },
      { p1: [-1.4, -3.6], p2: [-1.4, 1.8], type: 'wall' },
      { p1: [-4.0, -1.2], p2: [-1.4, -1.2], type: 'door' }
    ],
    furniture: [
      { type: 'bed', pos: [2.9, -1.2], rot: 0, options: { isMaster: true } },
      { type: 'sofa', pos: [0.2, -1.8], rot: 0, size: [3.4, 1.2] },
      { type: 'coffeeTable', pos: [0.2, -0.8], rot: 0 },
      { type: 'tv', pos: [-1.2, -0.8], rot: Math.PI / 2 },
      { type: 'dining', pos: [0.2, 0.8], rot: 0, options: { seats: 4 } },
      { type: 'kitchen', pos: [0.9, 3.2], rot: Math.PI, size: [1.8, 0.7] },
      { type: 'bath', pos: [-2.7, -2.4], rot: 0, options: { hasTub: true } }
    ]
  }
};

/**
 * Fallback layout selector based on room count and block
 */
export function getApartment3DLayout(apartment: Apartment): Apartment3DLayout {
  if (RESIDENCE_LAYOUTS[apartment.id]) {
    return RESIDENCE_LAYOUTS[apartment.id];
  }
  // Fallbacks by room count
  if (apartment.rooms === 1) {
    return RESIDENCE_LAYOUTS['b-block-a-1room'];
  }
  if (apartment.rooms === 3) {
    return RESIDENCE_LAYOUTS['b-block-d-3room'];
  }
  return apartment.block === 'A блок' 
    ? RESIDENCE_LAYOUTS['a-block-a-2room'] 
    : RESIDENCE_LAYOUTS['b-block-df-2room'];
}
