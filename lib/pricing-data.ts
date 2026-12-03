export type PriceType = 'fix' | 'egyedi_ajanlat';

export type ContactTaskSlug = 'uj' | 'bovites' | 'javitas' | 'karbantartas';

export interface PricingItem {
  id: string;
  name: string;
  price: number | null;
  unit: string;
  type: PriceType;
  note?: string;
  /** A csomagban szereplő pontos munkafolyamatok */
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

export const VAT_LABEL = 'Lakossági bruttó árak (27% ÁFA)';

export const LABOR_ONLY_BADGE = 'Munkadíj · Eszközök és anyagok külön fizetendők';

export const MATERIALS_DISCLAIMER =
  'A feltüntetett összegek kizárólag munkadíjak. A kamerák, rögzítők (NVR), merevlemezek, kábelek, kapcsolók (PoE switch), dobozok, csatornák és egyéb szerelési anyagok külön fizetendők.';

export const PACKAGE_CATEGORY: PricingCategory = {
  id: 'telepitesi-csomagok',
  name: 'Lakossági telepítési csomagok (munkadíjak)',
  note: 'A csomagárak kizárólag telepítési munkadíjak, nem komplett kamerarendszer-árak. Átlagos hozzáférésű, normál kábelnyomvonalú lakossági telepítésekre vonatkoznak; az eszközök és anyagok külön fizetendők.',
  defaultTaskSlug: 'uj',
  items: [
    {
      id: 'csomag-1-2',
      name: '1–2 kamerás rendszer telepítése',
      price: 59900,
      unit: 'csomag',
      type: 'fix',
      note: 'Kisebb lakossági kamerarendszer alaptelepítése, felszereléssel és alapbeállítással.',
      workSteps: [
        'Legfeljebb 2 kamera felszerelése és rögzítése normál hozzáférésű helyszínen',
        'Alap kábelnyomvonal kiépítése és csatlakozók szerelése',
        'Rögzítő (NVR) alapbeállítása és felvételi próba',
        'Mobilalkalmazás alapbeállítása, közös teszt és átadás',
      ],
      taskSlug: 'uj',
      defaultCameraCount: '2',
    },
    {
      id: 'csomag-4',
      name: '4 kamerás rendszer telepítése',
      price: 119900,
      unit: 'csomag',
      type: 'fix',
      note: 'Négy kamerás rendszer telepítése, kábelezési és eszköz-elhelyezési alapfeladatokkal.',
      workSteps: [
        'Legfeljebb 4 kamera felszerelése, beállítása és látószög-finomítása',
        'Normál kábelnyomvonal kiépítése és eszközök elhelyezése',
        'NVR rögzítő alapkonfigurációja és merevlemez üzembe helyezése',
        'Mobilalkalmazás beállítása, közös próba és átadás',
      ],
      taskSlug: 'uj',
      defaultCameraCount: '4',
    },
    {
      id: 'csomag-8',
      name: '8 kamerás rendszer telepítése',
      price: 199900,
      unit: 'csomag',
      type: 'fix',
      note: 'Nyolc kamerás rendszer telepítése, alapkonfigurációval és átadással.',
      workSteps: [
        'Legfeljebb 8 kamera felszerelése és látószög-beállítása',
        'Normál kábelezési és rögzítési alapfeladatok elvégzése',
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
    id: 'telepites-es-beallitas',
    name: 'Telepítés és beállítás',
    note: 'Különálló telepítési és konfigurálási munkadíjak. Az eszközök és szerelési anyagok külön fizetendők.',
    defaultTaskSlug: 'uj',
    items: [
      {
        id: 'belteri-kamera-telepites',
        name: 'Beltéri kamera telepítése',
        price: 24900,
        unit: 'db',
        type: 'fix',
        note: 'Kamera felszerelése, csatlakoztatása és alapbeállítása normál hozzáférésű beltéri helyszínen.',
        taskSlug: 'bovites',
        defaultCameraCount: '1',
      },
      {
        id: 'kulteri-kamera-telepites',
        name: 'Kültéri kamera telepítése',
        price: 29900,
        unit: 'db',
        type: 'fix',
        note: 'Kültéri kamera felszerelése, kötődobozos csatlakoztatása és látószög-beállítása.',
        taskSlug: 'bovites',
        defaultCameraCount: '1',
      },
      {
        id: 'nvr-telepites',
        name: 'NVR rögzítő telepítése és alapbeállítása',
        price: 39900,
        unit: 'db',
        type: 'fix',
        note: 'Rögzítő üzembe helyezése, csatornák és rögzítési ütemezés alapbeállítása.',
        taskSlug: 'uj',
      },
      {
        id: 'mobil-beallitas',
        name: 'Mobilalkalmazás beállítása',
        price: 14900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Távoli elérés konfigurálása és mobilalkalmazás beállítása a meglévő hálózati feltételek mellett.',
        taskSlug: 'javitas',
      },
      {
        id: 'poe-switch',
        name: 'PoE switch telepítése és konfigurálása',
        price: 19900,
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
    note: 'Meglévő kamerarendszerek hibakeresése, eszközcseréje és bővítése. A cserealkatrészek külön fizetendők.',
    defaultTaskSlug: 'javitas',
    items: [
      {
        id: 'hibafeltaras',
        name: 'Kamerarendszer hibafeltárása',
        price: 29900,
        unit: 'alkalom',
        type: 'fix',
        note: 'Meglévő rendszer helyszíni vizsgálata, hibaok azonosítása és javítási javaslat készítése.',
        taskSlug: 'javitas',
      },
      {
        id: 'kamera-csere',
        name: 'Kamera cseréje',
        price: 19900,
        unit: 'db',
        type: 'fix',
        note: 'Hibás vagy elavult kamera cseréje meglévő, működő kábelezés mellett.',
        taskSlug: 'javitas',
        defaultCameraCount: '1',
      },
      {
        id: 'nvr-csere',
        name: 'NVR rögzítő cseréje és beállítása',
        price: 59900,
        unit: 'db',
        type: 'fix',
        note: 'Rögzítő cseréje, kamerák újracsatlakoztatása, rögzítési és mobilos beállítások átvitele.',
        taskSlug: 'javitas',
      },
      {
        id: 'hdd-csere',
        name: 'Merevlemez cseréje',
        price: 24900,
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
    note: 'Időszakos átvizsgálás, tisztítás, csatlakozók és rögzítési állapot ellenőrzése.',
    defaultTaskSlug: 'karbantartas',
    items: [
      {
        id: 'karbantartas-8',
        name: 'Kamerarendszer karbantartása 8 kameráig',
        price: 34900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Kamerák tisztítása, látószög-ellenőrzés, kötődobozok, tápegységek és rögzítés átvizsgálása.',
        taskSlug: 'karbantartas',
        defaultCameraCount: '8',
      },
      {
        id: 'karbantartas-16',
        name: 'Kamerarendszer karbantartása 9–16 kameráig',
        price: 59900,
        unit: 'rendszer',
        type: 'fix',
        note: '9–16 kamerás rendszer teljes körű átvizsgálása, tisztítása és rögzítési ellenőrzése.',
        taskSlug: 'karbantartas',
        defaultCameraCount: '12',
      },
    ],
  },
];

export const PRICING_CATEGORIES: PricingCategory[] = [PACKAGE_CATEGORY, ...SERVICE_CATEGORIES];

export const PRICING_CONDITIONS: string[] = [
  'A feltüntetett összegek lakossági bruttó forintárak (27% ÁFA-val), és kizárólag munkadíjak.',
  'A csomagárak átlagos hozzáférésű, normál kábelnyomvonalú lakossági telepítésekre vonatkoznak.',
  'A csomagár nem tartalmazza a kamerákat, rögzítőt, merevlemezt, kábeleket, csatornákat, kötődobozokat, kapcsolókat és egyéb anyagokat — ezek külön fizetendők.',
  'Hosszú vagy nehezen kivitelezhető kábelnyomvonal, jelentős faláttörés, magasban végzett munka, emelőkosár vagy különleges rögzítés esetén egyedi ajánlat szükséges.',
  'Társasházi, több lépcsőházas és nagyobb kamerarendszerek esetén minden esetben helyszíni felmérés alapján készül ajánlat.',
  'A többletmunkát csak előzetes árközlés és ügyfél-jóváhagyás után végezzük el.',
  'A helyszíni felmérés feltételeit minden esetben előre egyeztetjük.',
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
        note: 'Tájékoztató csomag munkadíj normál hozzáférhetőségű kábelút esetén. A kamerák, rögzítő, merevlemez, kábel és egyéb anyagok külön fizetendők.',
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
