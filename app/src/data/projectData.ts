export interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface TechSpec {
  id: string;
  title: string;
  metric: string;
  description: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'details' | 'interior' | 'green';
  categoryLabel: string;
  src: string;
  caption: string;
  isProjectRender: boolean;
}

export const PROJECT_INFO = {
  name: 'URTU TOWN',
  subname: 'ӨРНӨХ АМЬДРАЛЫН ӨРГӨӨ',
  headline: 'Таны амьдралын шинэ орон зай',
  aboutTitle: 'URTU TOWN – Орчин үеийн амьдралын шинэ сонголт',
  locationBrief: 'Баянзүрх дүүрэг, 12-р хороо, Амгалан өртөөний хойд талд',
  facebook: 'https://www.facebook.com/urtutown',
  instagram: 'https://www.instagram.com/urtutown/',
  blocks: ['A блок', 'B блок', 'C блок', 'D блок'],
  roomTypes: ['1 өрөө (24.78 - 28.75 м²)', '2 өрөө (43.81 - 56.09 м²)', '3 өрөө (72.70 - 79.50 м²)']
};

export const FEATURES: FeatureItem[] = [
  {
    id: 'planning',
    title: 'Орон зайн оновчтой төлөвлөлт',
    subtitle: 'Ашиггүй талбайгүй эргономик шийдэл',
    description: 'Өрөө бүрийн хуваалт, байгалийн гэрэл тусах цонхны байршил, тавилга суурилуулалтыг айл өрхийн тав тухтай амьдралд нийцүүлэн төлөвлөв.',
    iconName: 'Layout'
  },
  {
    id: 'eco-friendly',
    title: 'Байгальд ээлтэй, санхүүд хэмнэлттэй ногоон шийдэл',
    subtitle: 'Эрчим хүчний хэмнэлттэй ухаалаг дулаалга',
    description: 'Өвлийн улиралд дулаанаа бүрэн хадгалж, зундаа сэрүүн байх орчин үеийн технологиор ашиглалтын зардлыг бодитоор бууруулна.',
    iconName: 'Leaf'
  },
  {
    id: 'payment',
    title: 'Төлбөрийн уян хатан нөхцөл',
    subtitle: 'Таны боломжид нийцэх хувилбарууд',
    description: 'Урьдчилгаа төлбөр болон хувь лизингийн олон талт уян хатан нөхцөлүүдийг захиалагчдадаа санал болгож байна.',
    iconName: 'CreditCard'
  },
  {
    id: 'location-hub',
    title: 'Шаардлагатай бүх үйлчилгээ төвлөрсөн байршил',
    subtitle: 'Амгалан өртөө ба дэд бүтцийн зангилаа',
    description: 'Ерөнхий боловсролын сургууль, цэцэрлэг, худалдаа үйлчилгээний төвүүд болон нийтийн тээврийн буудалтай зэрэгцэн байрлана.',
    iconName: 'MapPin'
  },
  {
    id: 'construction',
    title: 'Бүрэн цутгамал хийцлэл',
    subtitle: 'Өндөр бат бэх төмөр бетон араг бүтээц',
    description: 'Газар хөдлөлтийн өндөр баллыг найдвартай даах стандартын бүрэн цутгамал төмөр бетон бүтээцтэй.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'investment',
    title: 'Үнэ цэнээ хадгалах хөрөнгө оруулалт',
    subtitle: 'Цаг хугацаа өнгөрөх тусам өсөх баталгаа',
    description: 'Баянзүрх дүүргийн хамгийн ирээдүйтэй, дэд бүтэц эрчимтэй тэлж буй бүсэд байрлах нь таны хөрөнгийн үнэ цэнийг үргэлж хамгаална.',
    iconName: 'TrendingUp'
  }
];

export const TECHNICAL_SPECS: TechSpec[] = [
  {
    id: 'concrete',
    title: 'Бүрэн цутгамал төмөр бетон хийцлэл',
    metric: 'Бүрэн цутгамал',
    description: 'Барилгын үндсэн даацын хана, хучилт, баганууд нь чанарын стандартын төмөр бетон цутгамал хийцтэй бөгөөд газар хөдлөлтийн тэсвэрт чанар өндөр.',
    detail: 'Стандартын баталгаатай брэнд цемент, арматур ашигласан бүрэн монолит хийц'
  },
  {
    id: 'insulation',
    title: 'Галд тэсвэртэй чулуун хөвөн дулаалга',
    metric: 'А ангилал',
    description: 'Гал тархалтаас сэргийлдэг байгалийн эрдэст чулуун хөвөн нь дулаан алдагдлыг хамгийн бага төвшинд барьж, дуу чимээг үр дүнтэй тусгаарлана.',
    detail: 'Галд шатдаггүй, 100% экологийн цэвэр базальт чулуун эрдэст дулаалга'
  },
  {
    id: 'facade',
    title: 'Металл фасад',
    metric: 'Дээд зэрэглэл',
    description: 'Эрс тэс уур амьсгал, салхи шороо, нарны хэт ягаан туяанд өнгө үзэмжээ үл алдах орчин үеийн архитектурын металл хавтан фасад.',
    detail: 'Халуун, хүйтэнд тэсвэртэй, ус чийг үл нэвтрэх салхижуулалттай технологи'
  },
  {
    id: 'balcony',
    title: 'Шилэн хашлагатай тагт',
    metric: 'Цэлгэр харагдац',
    description: 'Аюулгүй байдлыг бүрэн хангасан давхар хатаасан хамгаалалтын шилэн хашлага бүхий минимал тансаг дизайнтай цэлгэр тагтнууд.',
    detail: 'Өнгө үзэмжтэй цэлгэр цонх, өргөн өнцгийн хүрээлэн буй орчны харагдац'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'URTU TOWN – Төслийн ерөнхий харагдац',
    category: 'exterior',
    categoryLabel: 'Экстерьер',
    src: '/images/hero_building_render.jpg',
    caption: 'Орчин үеийн металл фасад, шар өнгийн акцент болон шилэн хашлага бүхий 4 блок хотхоны төлөвлөлт.',
    isProjectRender: true
  },
  {
    id: 'gal-2',
    title: 'Амгалан өртөө ба байршлын панорама',
    category: 'exterior',
    categoryLabel: 'Экстерьер',
    src: '/images/sunset_aerial_amgalan.jpg',
    caption: 'БЗД, Амгалан өртөөний хойд талд байгалийн үзэсгэлэнт уулсын бэл дэх алтан шаргал нар жаргах харагдац.',
    isProjectRender: true
  },
  {
    id: 'gal-3',
    title: 'Хотхоны эх зохион байгуулалт (Дээрээс)',
    category: 'exterior',
    categoryLabel: 'Экстерьер',
    src: '/images/topdown_masterplan.jpg',
    caption: 'A, B, C, D 4 блокийн дунд байрлах хүүхдийн тоглоомын талбай, спорт бүс, ил зогсоолын дээрээс харах ерөнхий төлөвлөлт.',
    isProjectRender: true
  },
  {
    id: 'gal-4',
    title: 'A Блок – Давхрын ерөнхий төлөвлөлт (Floor Master Plan)',
    category: 'details',
    categoryLabel: 'Хийц & Төлөвлөлт',
    src: '/images/floor_master_plan.jpg',
    caption: 'A блокийн нэг давхарт 7 айл байрлах бөгөөд 44.0 м²-аас 56.09 м² хүртэлх 2 өрөө орон сууцны зохион байгуулалт.',
    isProjectRender: true
  },
  {
    id: 'gal-5',
    title: 'B Блок – 3 өрөө (79.50 м²) 3D загвар',
    category: 'interior',
    categoryLabel: 'Интерьер төлөвлөлт',
    src: '/images/plan_b_block_d_79_50m2.jpg',
    caption: 'B блокийн 2 унтлагын өрөө, 2 ариун цэврийн өрөө, тусдаа гал тогооны бүс, тагт бүхий тансаг 3 өрөөний 3D интерьер загвар.',
    isProjectRender: true
  },
  {
    id: 'gal-6',
    title: 'B Блок – 2 өрөө (55.53 м²) 3D загвар',
    category: 'interior',
    categoryLabel: 'Интерьер төлөвлөлт',
    src: '/images/plan_b_block_df_55_53m2.jpg',
    caption: 'B блокийн гэр бүлийн амьдралын тав тухыг хангасан уужим зочны өрөө, цэлгэр тагттай 2 өрөө зохион байгуулалт.',
    isProjectRender: true
  },
  {
    id: 'gal-7',
    title: 'Металл фасад & Шилэн тагтны деталь',
    category: 'details',
    categoryLabel: 'Барилгын деталь',
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    caption: 'Концепт сэдэл: Цаг агаарт тэсвэртэй металл хавтан болон шилэн хашлагатай тагтны архитектурын хийцлэл.',
    isProjectRender: false
  },
  {
    id: 'gal-8',
    title: 'Орчин үеийн цэлгэр зочны танхим',
    category: 'interior',
    categoryLabel: 'Интерьер санаа',
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    caption: 'Интерьер санаа: Байгалийн дулаан өнгө аяс, цэлгэр цонх, минимал тансаг тавилга байршуулах боломж.',
    isProjectRender: false
  },
  {
    id: 'gal-9',
    title: 'Хүүхдийн тоглоомын талбай & Ногоон төгөл',
    category: 'green',
    categoryLabel: 'Ногоон орчин',
    src: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80',
    caption: 'Орчны төлөвлөлт: Машин замгүй аюулгүй тоглоомын бүс, гэр бүлээрээ салхилах ногоон төгөл.',
    isProjectRender: false
  }
];

export const SURROUNDINGS = [
  { name: 'Амгалан өртөө (Төмөр замын өртөө)', distance: 'Явган 3-5 минут', icon: 'Train' },
  { name: 'Төв зам & Нийтийн тээврийн буудал', distance: 'Явган 3 минут', icon: 'Bus' },
  { name: 'Ерөнхий боловсролын 142, 53-р сургууль', distance: 'Машинаар 4-7 минут', icon: 'GraduationCap' },
  { name: 'Хүүхдийн цэцэрлэгүүд', distance: 'Ойр орчимд 3-5 минут', icon: 'Baby' },
  { name: 'Худалдаа, супермаркет, эмийн сангууд', distance: 'Хотхон дотор болон дэргэд', icon: 'ShoppingBag' },
  { name: 'Эмнэлэг, эрүүл мэндийн төвүүд', distance: 'Машинаар 5-8 минут', icon: 'Cross' }
];
