export interface Apartment {
  id: string;
  code: string;
  title: string;
  block: 'A блок' | 'B блок';
  floorLevel?: string;
  rooms: 1 | 2 | 3;
  area: number; // in m2
  image: string;
  orientation: string;
  badge?: string;
  description: string;
  breakdown: { name: string; area: number }[];
}

export const APARTMENTS: Apartment[] = [
  // =========================================================================
  // Б БЛОК (Цагаан дэвсгэртэй өрөөний төлөвлөлтүүд)
  // =========================================================================
  
  // 1 өрөө - B Блок
  {
    id: 'b-block-a-1room',
    code: 'A загвар',
    title: '1 өрөө · A загвар (24.78 м²)',
    block: 'B блок',
    rooms: 1,
    area: 24.78,
    image: '/images/plan_b_block_a_24_78m2.jpg',
    orientation: 'Баруун / Зүүн',
    description: 'B блокийн орон зайн оновчтой төлөвлөлттэй, авсаархан тохилог 1 өрөө орон сууц.',
    breakdown: [
      { name: 'Зочны өрөө, гал тогоо', area: 17.08 },
      { name: 'Ариун цэврийн өрөө', area: 2.37 },
      { name: 'Үүдний хэсэг', area: 2.54 },
      { name: 'Тагт (1/2 эзлэхүүн)', area: 2.83 }
    ]
  },
  {
    id: 'b-block-hb-1room',
    code: 'H / B загвар',
    title: '1 өрөө · H / B загвар (28.75 м²)',
    block: 'B блок',
    rooms: 1,
    area: 28.75,
    image: '/images/plan_b_block_hb_28_75m2.jpg',
    orientation: 'Баруун / Зүүн',
    description: 'B блокийн өргөн уужим зочны хэсэг, тусгаарлагдсан гал тогоо бүхий цэлгэр 1 өрөө сууц.',
    breakdown: [
      { name: 'Зочны өрөө', area: 14.16 },
      { name: 'Гал тогоо', area: 5.00 },
      { name: 'Ариун цэврийн өрөө', area: 2.24 },
      { name: 'Үүдний хэсэг', area: 3.90 },
      { name: 'Тагт', area: 3.45 }
    ]
  },

  // 2 өрөө - B Блок
  {
    id: 'b-block-e-2room',
    code: 'E загвар',
    title: '2 өрөө · E загвар (43.81 м²)',
    block: 'B блок',
    rooms: 2,
    area: 43.81,
    image: '/images/plan_b_block_e_43_81m2.jpg',
    orientation: 'Урд / Зүүн',
    description: 'B блокийн байгалийн гэрэл сайн тусах цэлгэр цонхтой, тусдаа унтлагын өрөөтэй 2 өрөө зохион байгуулалт.',
    breakdown: [
      { name: 'Зочны өрөө, гал тогоо', area: 22.32 },
      { name: 'Унтлагын өрөө', area: 9.40 },
      { name: 'Ариун цэврийн өрөө', area: 3.47 },
      { name: 'Үүдний хэсэг', area: 5.15 },
      { name: 'Тагт', area: 3.47 }
    ]
  },
  {
    id: 'b-block-cg-2room',
    code: 'C / G загвар',
    title: '2 өрөө · C / G загвар (44.32 м²)',
    block: 'B блок',
    rooms: 2,
    area: 44.32,
    image: '/images/plan_b_block_cg_44_32m2.jpg',
    orientation: 'Зүүн / Баруун',
    description: 'B блокийн эргономик зохион байгуулалттай, үүдний өлгүүрийн багтаамж сайн шийдэгдсэн 2 өрөө.',
    breakdown: [
      { name: 'Зочны өрөө', area: 15.84 },
      { name: 'Гал тогоо', area: 8.09 },
      { name: 'Унтлагын өрөө', area: 8.70 },
      { name: 'Ариун цэврийн өрөө', area: 4.25 },
      { name: 'Үүдний хэсэг', area: 3.24 },
      { name: 'Тагт', area: 4.21 }
    ]
  },
  {
    id: 'b-block-df-2room',
    code: 'D / F загвар',
    title: '2 өрөө · D / F загвар (55.53 м²)',
    block: 'B блок',
    rooms: 2,
    area: 55.53,
    image: '/images/plan_b_block_df_55_53m2.jpg',
    orientation: 'Урд / Зүүн',
    description: 'B блокийн өргөн уужим зочны болон хооллох заалтай, гэр бүлийн тав тухыг хангасан 2 өрөө сууц.',
    breakdown: [
      { name: 'Зочны өрөө', area: 21.05 },
      { name: 'Унтлагын өрөө', area: 10.06 },
      { name: 'Гал тогоо', area: 9.12 },
      { name: 'Үүдний хэсэг', area: 6.71 },
      { name: 'Ариун цэврийн өрөө', area: 4.04 },
      { name: 'Тагт', area: 3.45 }
    ]
  },

  // 3 өрөө - B Блок
  {
    id: 'b-block-f-3room',
    code: 'F загвар',
    title: '3 өрөө · F загвар (72.70 м²)',
    block: 'B блок',
    floorLevel: '6-8 давхар',
    rooms: 3,
    area: 72.70,
    image: '/images/plan_b_block_f_72_70m2.jpg',
    orientation: 'Баруун / Урд',
    badge: 'Тансаг зэрэглэл',
    description: 'B блокийн мастер унтлагын өрөө, хүүхдийн өрөө, өргөн зочны танхим бүхий дээд зэргийн 3 өрөө төлөвлөлт.',
    breakdown: [
      { name: 'Зочны өрөө', area: 21.05 },
      { name: 'Унтлагын өрөө 1 (Мастер)', area: 13.38 },
      { name: 'Унтлагын өрөө 2', area: 9.60 },
      { name: 'Гал тогоо', area: 9.12 },
      { name: 'Үүдний хэсэг', area: 6.71 },
      { name: 'Ариун цэврийн өрөө 1', area: 4.74 },
      { name: 'Ариун цэврийн өрөө 2', area: 3.45 },
      { name: 'Тагт', area: 3.45 }
    ]
  },
  {
    id: 'b-block-d-3room',
    code: 'D загвар',
    title: '3 өрөө · D загвар (79.50 м²)',
    block: 'B блок',
    floorLevel: '6-8 давхар',
    rooms: 3,
    area: 79.50,
    image: '/images/plan_b_block_d_79_50m2.jpg',
    orientation: 'Урд / Зүүн',
    badge: 'Тэргүүн сонголт',
    description: 'B блокийн хамгийн том, хоёр ариун цэврийн өрөө, 2 унтлагын өрөө, уужим заалтай тансаг сууц.',
    breakdown: [
      { name: 'Зочны өрөө', area: 21.05 },
      { name: 'Унтлагын өрөө 1', area: 13.38 },
      { name: 'Унтлагын өрөө 2', area: 11.20 },
      { name: 'Гал тогоо', area: 9.12 },
      { name: 'Үүдний хэсэг', area: 6.71 },
      { name: 'Ариун цэврийн өрөө 1', area: 4.74 },
      { name: 'Ариун цэврийн өрөө 2', area: 3.45 },
      { name: 'Тагт', area: 3.45 }
    ]
  },

  // =========================================================================
  // А БЛОК (Цэнхэр дэвсгэртэй өрөөний төлөвлөлтүүд)
  // =========================================================================
  {
    id: 'a-block-d-2room',
    code: 'D сууц',
    title: '2 өрөө · D сууц (44.00 м²)',
    block: 'A блок',
    rooms: 2,
    area: 44.00,
    image: '/images/plan_d_44_00m2.jpg',
    orientation: 'Урд',
    description: 'A блокийн урагшаа харсан цонхнуудтай, нарны тусгал өдрийн турш үзэгдэх шийдэлтэй 2 өрөө сууц.',
    breakdown: [
      { name: 'Зочны өрөө, гал тогоо', area: 22.51 },
      { name: 'Унтлагын өрөө', area: 9.40 },
      { name: 'Ариун цэврийн өрөө', area: 3.47 },
      { name: 'Үүдний өрөө', area: 3.19 },
      { name: 'Тагт (1/2)', area: 3.47 }
    ]
  },
  {
    id: 'a-block-b-2room',
    code: 'B сууц',
    title: '2 өрөө · B сууц (49.64 м²)',
    block: 'A блок',
    rooms: 2,
    area: 49.64,
    image: '/images/plan_b_49_64m2.jpg',
    orientation: 'Зүүн',
    description: 'A блокийн зүүн харсан цонхтой, тухтай зочны хэсэг болон цэлгэр гал тогоо бүхий төлөвлөлт.',
    breakdown: [
      { name: 'Том өрөө', area: 17.42 },
      { name: 'Гал тогоо', area: 11.28 },
      { name: 'Унтлагын өрөө', area: 9.76 },
      { name: 'Ариун цэврийн өрөө', area: 4.31 },
      { name: 'Үүдний өрөө', area: 3.80 },
      { name: 'Тагт', area: 3.11 }
    ]
  },
  {
    id: 'a-block-f-2room',
    code: 'F сууц',
    title: '2 өрөө · F сууц (49.78 м²)',
    block: 'A блок',
    rooms: 2,
    area: 49.78,
    image: '/images/plan_f_49_78m2.jpg',
    orientation: 'Баруун',
    description: 'A блокийн баруун харсан байгалийн үзэгдэх орчин сайтай, өргөн унтлагын өрөөтэй 2 өрөө.',
    breakdown: [
      { name: 'Зочны өрөө', area: 17.42 },
      { name: 'Гал тогоо', area: 11.39 },
      { name: 'Унтлагын өрөө', area: 13.01 },
      { name: 'Ариун цэврийн өрөө', area: 4.31 },
      { name: 'Үүдний өрөө', area: 3.65 }
    ]
  },
  {
    id: 'a-block-g-2room',
    code: 'G сууц',
    title: '2 өрөө · G сууц (50.89 м²)',
    block: 'A блок',
    rooms: 2,
    area: 50.89,
    image: '/images/plan_g_50_89m2.jpg',
    orientation: 'Баруун / Хойд',
    description: 'A блокийн хонгил болон үүдний өрөө салангид, зочны өрөө болон хооллох хэсэг уужим талбайтай 2 өрөө.',
    breakdown: [
      { name: 'Зочны өрөө, хооллох хэсэг', area: 19.81 },
      { name: 'Унтлагын өрөө', area: 11.08 },
      { name: 'Гал тогоо', area: 9.24 },
      { name: 'Ариун цэврийн өрөө', area: 4.05 },
      { name: 'Хонгил', area: 3.63 },
      { name: 'Үүдний өрөө', area: 3.11 },
      { name: 'Тагт (1/2)', area: 3.45 }
    ]
  },
  {
    id: 'a-block-a-2room',
    code: 'A сууц',
    title: '2 өрөө · A сууц (51.45 м²)',
    block: 'A блок',
    rooms: 2,
    area: 51.45,
    image: '/images/plan_a_51_45m2.jpg',
    orientation: 'Зүүн / Хойд',
    description: 'A блокийн шилэн хашлагатай тагттай, тав тухыг дээд зэргээр хангасан мастер 2 өрөө төлөвлөлт.',
    breakdown: [
      { name: 'Том өрөө, хооллох хэсэг', area: 19.81 },
      { name: 'Унтлагын өрөө', area: 11.08 },
      { name: 'Гал тогоо', area: 9.24 },
      { name: 'Ариун цэврийн өрөө', area: 5.15 },
      { name: 'Хонгил', area: 3.63 },
      { name: 'Үүдний өрөө', area: 3.11 },
      { name: 'Тагт (1/2)', area: 3.45 }
    ]
  },
  {
    id: 'a-block-e-2room',
    code: 'E сууц',
    title: '2 өрөө · E сууц (56.02 м²)',
    block: 'A блок',
    rooms: 2,
    area: 56.02,
    image: '/images/plan_e_56_02m2.jpg',
    orientation: 'Баруун / Урд',
    description: 'A блокийн урагшаа болон баруун тийш харсан цонхнуудтай, цэлгэр 2 өрөө сууцны загвар.',
    breakdown: [
      { name: 'Зочны өрөө', area: 21.21 },
      { name: 'Унтлагын өрөө', area: 11.06 },
      { name: 'Гал тогоо', area: 9.11 },
      { name: 'Үүдний өрөө', area: 6.96 },
      { name: 'Ариун цэврийн өрөө', area: 4.70 },
      { name: 'Тагт (1/2)', area: 3.43 }
    ]
  },
  {
    id: 'a-block-c-2room',
    code: 'C сууц',
    title: '2 өрөө · C сууц (56.09 м²)',
    block: 'A блок',
    rooms: 2,
    area: 56.09,
    image: '/images/plan_c_56_09m2.jpg',
    orientation: 'Зүүн / Урд',
    description: 'A блокийн урагшаа болон зүүн тийш харсан нарны тусгал төгс, 2 өрөө байрны шилдэг сонголт.',
    breakdown: [
      { name: 'Том өрөө, хооллох хэсэг', area: 21.82 },
      { name: 'Унтлагын өрөө', area: 11.06 },
      { name: 'Гал тогоо', area: 9.12 },
      { name: 'Үүдний өрөө', area: 6.71 },
      { name: 'Ариун цэврийн өрөө', area: 4.04 },
      { name: 'Тагт (1/2)', area: 3.43 }
    ]
  }
];
