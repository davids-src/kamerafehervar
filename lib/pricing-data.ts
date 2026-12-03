export type PriceType = 'fix' | 'egyedi_ajanlat';

export type ContactTaskSlug = 'uj' | 'bovites' | 'javitas' | 'karbantartas';

export interface PricingItem {
  id: string;
  name: string;
  price: number | null;
  unit: string;
  type: PriceType;
  note?: string;
  /** A csomagban vagy szolgáltatásban szereplő pontos munkafolyamatok */
  workSteps?: string[];
  /** Pre-fill parameters for /kapcsolat */
  taskSlug: ContactTaskSlug;
  defaultCameraCount?: string;
}

export interface PricingCategory {
  id: string;
  name: string;
  note?: string;
  defaultTaskSlug: ContactTaskSlug;
  items: PricingItem[];
}

export const VAT_LABEL = 'Bruttó lakossági árak (27% ÁFA)';

export const LABOR_ONLY_BADGE = 'Munkadíj · Eszközök és anyagok külön fizetendők';

export const MATERIALS_DISCLAIMER =
  'A feltüntetett összegek kizárólag telepítési és szolgáltatási munkadíjak. A kamerák, NVR-ek, HDD-k, kábelek, kapcsolók (PoE switch), dobozok, csatornák és egyéb szerelési anyagok külön fizetendők.';

export const PACKAGE_CATEGORY: PricingCategory = {
  id: 'telepitesi-csomagok',
  name: 'Lakossági telepítési csomagok (munkadíjak)',
  note: 'A csomagárak kizárólag munkadíjak, nem komplett rendszerárak. Normál hozzáférésű, átlagos lakossági telepítésekre érvényesek; a kamerák, rögzítők és anyagok külön fizetendők.',
  defaultTaskSlug: 'uj',
  items: [
    {
      id: 'csomag-1-2',
      name: '1–2 kamerás rendszer telepítése',
      price: 49900,
      unit: 'csomag',
      type: 'fix',
      note: 'Kisebb lakossági rendszer alaptelepítése, felszereléssel és alapbeállítással.',
      workSteps: [
        '1–2 kamera felszerelése és rögzítése normál hozzáférésű helyszínen',
        'Normál kábelvezetés és csatlakozók szerelése',
        'Rögzítő (NVR) alapbeállítása és képteszt',
        'Mobilalkalmazás alapbeállítása, közös próba és átadás',
      ],
      taskSlug: 'uj',
      defaultCameraCount: '2',
    },
    {
      id: 'csomag-4',
      name: '4 kamerás rendszer telepítése',
      price: 99900,
      unit: 'csomag',
      type: 'fix',
      note: 'Négy kamerás rendszer normál lakossági telepítése, alapkonfigurációval.',
      workSteps: [
        '4 kamera felszerelése, beállítása és látószög-finomítása',
        'Normál kábelvezetés és eszközök elhelyezése',
        'NVR rögzítő alapkonfigurációja és merevlemez inicializálása',
        'Mobilalkalmazás beállítása, közös próba és átadás',
      ],
      taskSlug: 'uj',
      defaultCameraCount: '4',
    },
    {
      id: 'csomag-8',
      name: '8 kamerás rendszer telepítése',
      price: 179900,
      unit: 'csomag',
      type: 'fix',
      note: 'Nyolc kamerás rendszer normál lakossági telepítése, alapkonfigurációval és átadással.',
      workSteps: [
        '8 kamera felszerelése és látószög-beállítása',
        'Normál kábelvezetési és rögzítési alapfeladatok elvégzése',
        'NVR rögzítő és PoE hálózati eszközök alapkonfigurációja',
        'Mobilalkalmazás beállítása, teljes körű teszt és átadás',
      ],
      taskSlug: 'uj',
      defaultCameraCount: '8',
    },
  ],
};

export const SERVICE_CATEGORIES: PricingCategory[] = [
  {
    id: 'kamerak-telepitese',
    name: 'Kamerák telepítése',
    note: 'Egyedi kameratelepítési munkadíjak normál hozzáférés mellett. A kamerák és szerelési anyagok külön fizetendők.',
    defaultTaskSlug: 'bovites',
    items: [
      {
        id: 'belteri-kamera-telepites',
        name: 'Beltéri kamera telepítése',
        price: 19900,
        unit: 'db',
        type: 'fix',
        note: 'Beltéri kamera felszerelése, csatlakoztatása és alapbeállítása normál hozzáférésű helyszínen.',
        taskSlug: 'bovites',
        defaultCameraCount: '1',
      },
      {
        id: 'kulteri-kamera-telepites',
        name: 'Kültéri kamera telepítése',
        price: 22900,
        unit: 'db',
        type: 'fix',
        note: 'Kültéri kamera felszerelése, kötődobozos csatlakoztatása és látószög-beállítása.',
        taskSlug: 'bovites',
        defaultCameraCount: '1',
      },
    ],
  },
  {
    id: 'rogzitok-es-beallitasok',
    name: 'Rögzítők és beállítások',
    note: 'Rögzítő-, hálózati és mobilalkalmazás-beállítási munkadíjak. Az eszközök külön fizetendők.',
    defaultTaskSlug: 'uj',
    items: [
      {
        id: 'nvr-telepites',
        name: 'NVR rögzítő telepítése és alapbeállítása',
        price: 34900,
        unit: 'db',
        type: 'fix',
        note: 'Rögzítő üzembe helyezése, csatornák és rögzítési ütemezés alapbeállítása.',
        taskSlug: 'uj',
      },
      {
        id: 'mobil-beallitas',
        name: 'Mobilalkalmazás beállítása',
        price: 11900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Távoli elérés konfigurálása és mobilalkalmazás beállítása a meglévő hálózati feltételek mellett.',
        taskSlug: 'javitas',
      },
      {
        id: 'poe-switch',
        name: 'PoE switch telepítése és konfigurálása',
        price: 22900,
        unit: 'db',
        type: 'fix',
        note: 'PoE hálózati kapcsoló bekötése, portok ellenőrzése és alapkonfiguráció.',
        taskSlug: 'uj',
      },
    ],
  },
  {
    id: 'javitas-es-bovites',
    name: 'Javítás és bővítés',
    note: 'Meglévő kamerarendszerek hibafeltárása és eszközcseréje. A cserealkatrészek külön fizetendők.',
    defaultTaskSlug: 'javitas',
    items: [
      {
        id: 'hibafeltaras',
        name: 'Kamerarendszer hibafeltárása',
        price: 22900,
        unit: 'alkalom',
        type: 'fix',
        note: 'Meglévő rendszer helyszíni vizsgálata, hibaok azonosítása és javítási javaslat készítése.',
        taskSlug: 'javitas',
      },
      {
        id: 'kamera-csere',
        name: 'Kamera cseréje meglévő kábelezés esetén',
        price: 16900,
        unit: 'db',
        type: 'fix',
        note: 'Csak meglévő, használható kábelezés mellett érvényes.',
        taskSlug: 'javitas',
        defaultCameraCount: '1',
      },
      {
        id: 'nvr-csere',
        name: 'NVR rögzítő cseréje és beállítása',
        price: 49900,
        unit: 'db',
        type: 'fix',
        note: 'Rögzítő cseréje, kamerák újracsatlakoztatása, rögzítési és mobilos beállítások átvitele.',
        taskSlug: 'javitas',
      },
      {
        id: 'hdd-csere',
        name: 'Merevlemez cseréje',
        price: 19900,
        unit: 'db',
        type: 'fix',
        note: 'Rögzítőben lévő merevlemez cseréje, inicializálása és rögzítési teszt.',
        taskSlug: 'javitas',
      },
    ],
  },
  {
    id: 'karbantartas',
    name: 'Karbantartás',
    note: 'Tartalma: eszközök ellenőrzése, képi működés ellenőrzése, rögzítés és alapbeállítások vizsgálata. A javítás és alkatrészcsere nem része a karbantartási díjnak.',
    defaultTaskSlug: 'karbantartas',
    items: [
      {
        id: 'karbantartas-8',
        name: 'Kamerarendszer karbantartása 8 kameráig',
        price: 31900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Eszközök ellenőrzése, képi működés ellenőrzése, rögzítés és alapbeállítások vizsgálata (javítás és alkatrészcsere külön).',
        taskSlug: 'karbantartas',
        defaultCameraCount: '8',
      },
      {
        id: 'karbantartas-16',
        name: 'Kamerarendszer karbantartása 9–16 kameráig',
        price: 49900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Eszközök ellenőrzése, képi működés ellenőrzése, rögzítés és alapbeállítások vizsgálata 9–16 kameránál (javítás és alkatrészcsere külön).',
        taskSlug: 'karbantartas',
        defaultCameraCount: '12',
      },
    ],
  },
];

export const PRICING_CATEGORIES: PricingCategory[] = [PACKAGE_CATEGORY, ...SERVICE_CATEGORIES];

export const PRICING_CONDITIONS: string[] = [
  'A feltüntetett árak bruttó lakossági munkadíjak (27% ÁFA-val).',
  'A csomagárak normál hozzáférésű, átlagos lakossági telepítésekre érvényesek, és tartalmazzák a kamerák felszerelésének, a normál kábelvezetésnek és az alapbeállításnak a munkadíját a meghatározott műszaki tartalom szerint.',
  'A csomagok és szolgáltatások nem tartalmazzák a kamerák, NVR-ek, HDD-k, kábelek, kapcsolók, dobozok, csatornák és egyéb anyagok árát — ezek külön fizetendők.',
  'A hosszú kábelnyomvonal, nagy mennyiségű faláttörés, emelőkosár, különleges rögzítés és nehéz hozzáférés külön ajánlatot igényel.',
  'Társasházi, több lépcsőházas és nagyobb rendszereknél helyszíni felmérés alapján készül ajánlat.',
  'A kamera csere ára csak meglévő, használható kábelezés mellett érvényes.',
  'A karbantartási díj az eszközök ellenőrzését, a képi működés ellenőrzését, valamint a rögzítés és alapbeállítások vizsgálatát tartalmazza; a javítás és az alkatrészcsere nem része a karbantartási díjnak.',
];

export const FEATURED_PRICING_IDS = [
  'csomag-1-2',
  'csomag-4',
  'csomag-8',
  'kulteri-kamera-telepites',
  'hibafeltaras',
  'karbantartas-8',
] as const;

export function getAllPricingItems(): PricingItem[] {
  return PRICING_CATEGORIES.flatMap((cat) => cat.items);
}

export function getFeaturedPricingItems(): PricingItem[] {
  const all = getAllPricingItems();
  return FEATURED_PRICING_IDS.map((id) => all.find((item) => item.id === id)).filter(
    (item): item is PricingItem => Boolean(item)
  );
}

export function formatHuf(amount: number): string {
  return `${amount.toLocaleString('hu-HU')} Ft`;
}

export function formatPricingDisplay(item: PricingItem): string {
  if (item.price === null) {
    return 'Egyedi ajánlat';
  }
  return `${formatHuf(item.price)} / ${item.unit}`;
}

export function getPriceTypeLabel(type: PriceType): string {
  switch (type) {
    case 'fix':
      return 'Munkadíj';
    case 'egyedi_ajanlat':
      return 'Egyedi ajánlat';
  }
}

export function buildQuoteHref(item: PricingItem): string {
  const params = new URLSearchParams();
  params.set('tipus', item.taskSlug);
  params.set('szolgaltatas', item.name);
  if (item.defaultCameraCount) {
    params.set('kameraszam', item.defaultCameraCount);
  }
  return `/kapcsolat?${params.toString()}`;
}

export interface LaborEstimate {
  label: string;
  amount: number | null;
  priceText: string;
  note: string;
  taskSlug: ContactTaskSlug;
  cameraCountParam?: string;
}

/**
 * Tájékoztató munkadíj-becslés a kalkulátor választásai alapján,
 * kizárólag a fenti munkadíjakból számolva (eszköz- és anyagárak nélkül).
 */
export function estimateLaborFromWizard(params: {
  system?: string;
  cameras?: string;
  existing?: string;
}): LaborEstimate {
  const { system, cameras } = params;
  const all = getAllPricingItems();
  const findItem = (id: string) => all.find((i) => i.id === id)!;

  if (system === 'Meglévő rendszer bővítése') {
    const extCam = findItem('kulteri-kamera-telepites');
    const intCam = findItem('belteri-kamera-telepites');
    if (cameras === '1–4 kamera') {
      return {
        label: 'Meglévő rendszer bővítése (1–4 kamera)',
        amount: extCam.price,
        priceText: `Beltéri: ${formatHuf(intCam.price!)} / db · Kültéri: ${formatHuf(extCam.price!)} / db`,
        note: 'A pontos munkadíj a bővítésre kerülő kamerák számától, elhelyezésétől és a kompatibilitás ellenőrzésétől függ. A kamerák és anyagok külön fizetendők.',
        taskSlug: 'bovites',
        cameraCountParam: '2',
      };
    }
    return {
      label: 'Meglévő rendszer nagyobb bővítése',
      amount: null,
      priceText: `Egyedi ajánlat (kamera telepítés: ${formatHuf(intCam.price!)}–${formatHuf(extCam.price!)} / db)`,
      note: 'Nagyobb bővítésnél a meglévő NVR/DVR csatornaszámát, PoE kapacitását és a kábelnyomvonalat előzetesen felmérjük. Eszközök és anyagok külön fizetendők.',
      taskSlug: 'bovites',
      cameraCountParam: cameras === '5–8 kamera' ? '6' : undefined,
    };
  }

  switch (cameras) {
    case '1–4 kamera': {
      const pkg12 = findItem('csomag-1-2');
      const pkg4 = findItem('csomag-4');
      return {
        label: `${pkg12.name} vagy ${pkg4.name}`,
        amount: pkg4.price,
        priceText: `${formatHuf(pkg12.price!)} (1–2 kamera) – ${formatHuf(pkg4.price!)} (4 kameráig)`,
        note: 'Tájékoztató csomag munkadíj normál hozzáférésű kábelút esetén. A kamerák, rögzítő, merevlemez, kábel és egyéb anyagok külön fizetendők.',
        taskSlug: 'uj',
        cameraCountParam: '4',
      };
    }
    case '5–8 kamera': {
      const pkg8 = findItem('csomag-8');
      return {
        label: pkg8.name,
        amount: pkg8.price,
        priceText: `${formatHuf(pkg8.price!)} / ${pkg8.unit}`,
        note: 'Tájékoztató csomag munkadíj legfeljebb 8 kameráig, normál kábelnyomvonal esetén. A kamerák, rögzítő és anyagköltség külön fizetendő.',
        taskSlug: 'uj',
        cameraCountParam: '8',
      };
    }
    case '9–16 kamera':
    case '17–32 kamera':
    case '32 kamera felett': {
      return {
        label: 'Nagyobb vagy társasházi kamerarendszer',
        amount: null,
        priceText: 'Egyedi ajánlat helyszíni felmérés alapján',
        note: '8 kamera feletti vagy társasházi rendszereknél minden esetben helyszíni felmérés alapján, a kameraszám, kábelnyomvonal és hálózati igények szerint adunk ajánlatot.',
        taskSlug: 'uj',
        cameraCountParam: cameras === '9–16 kamera' ? '12' : cameras === '17–32 kamera' ? '24' : '32',
      };
    }
    default: {
      const pkg12 = findItem('csomag-1-2');
      const pkg8 = findItem('csomag-8');
      return {
        label: 'Helyszíni egyeztetés alapján',
        amount: null,
        priceText: `${formatHuf(pkg12.price!)} – ${formatHuf(pkg8.price!)} (1–8 kamerás csomag munkadíjak)`,
        note: 'A kameraszám pontosítása után az 1–2, 4 vagy 8 kamerás csomag munkadíjaink, illetve nagyobb rendszernél egyedi ajánlat alapján dolgozunk. Eszközök és anyagok külön fizetendők.',
        taskSlug: 'uj',
      };
    }
  }
}
