export type PriceType = 'fix' | 'fm_indulo' | 'fix_indulo' | 'egyedi_fix_ajanlat';

export type ContactTaskSlug = 'uj' | 'bovites' | 'javitas' | 'karbantartas';

export interface PricingItem {
  id: string;
  name: string;
  price: number | null;
  unit: string;
  type: PriceType;
  note?: string;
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

export const VAT_LABEL = 'Bruttó árak, 27% ÁFA';

export const MATERIALS_DISCLAIMER =
  'Minden eszköz (kamerák, NVR, HDD, PoE switch, kábelek, dobozok, csatornák, tápegységek és szerelési anyagok) külön tétel az ajánlatban.';

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'telepitesi-csomagok',
    name: 'Kamerarendszer telepítési csomagok',
    note: 'A csomagok kizárólag munkadíjak. A hardver és az anyagköltség külön fizetendő.',
    defaultTaskSlug: 'uj',
    items: [
      {
        id: 'csomag-1-2',
        name: '1–2 kamerás rendszer telepítési munkadíja',
        price: 89900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Legfeljebb 2 kamera felszerelése, alap kábelezési munkadíj, rögzítő alapbeállítás és próba.',
        taskSlug: 'uj',
        defaultCameraCount: '2',
      },
      {
        id: 'csomag-4',
        name: '4 kamerás rendszer telepítési munkadíja',
        price: 149900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Legfeljebb 4 kamera felszerelése, NVR alapbeállítás, mobilos elérés, teszt és átadás.',
        taskSlug: 'uj',
        defaultCameraCount: '4',
      },
      {
        id: 'csomag-8',
        name: '8 kamerás rendszer telepítési munkadíja',
        price: 269900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Legfeljebb 8 kamera felszerelése, NVR, mobilos elérés, teszt és átadás.',
        taskSlug: 'uj',
        defaultCameraCount: '8',
      },
    ],
  },
  {
    id: 'kamera-telepites-bovites',
    name: 'Kamera telepítése és bővítés',
    defaultTaskSlug: 'bovites',
    items: [
      {
        id: 'belteri-kamera-bovites',
        name: 'Beltéri kamera felszerelése meglévő rendszerhez',
        price: 29900,
        unit: 'db',
        type: 'fix',
        taskSlug: 'bovites',
        defaultCameraCount: '1',
      },
      {
        id: 'kulteri-kamera-bovites',
        name: 'Kültéri kamera felszerelése meglévő rendszerhez',
        price: 34900,
        unit: 'db',
        type: 'fix',
        taskSlug: 'bovites',
        defaultCameraCount: '1',
      },
    ],
  },
  {
    id: 'rogzitok-halozat',
    name: 'Rögzítők és hálózati eszközök',
    defaultTaskSlug: 'uj',
    items: [
      {
        id: 'nvr-telepites',
        name: 'NVR rögzítő telepítése és alapbeállítása',
        price: 49900,
        unit: 'db',
        type: 'fix',
        taskSlug: 'uj',
      },
      {
        id: 'mobil-tavoli-eleres',
        name: 'Mobilalkalmazás és távoli elérés beállítása',
        price: 14900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Egy rendszer és legfeljebb 2 felhasználói eszköz.',
        taskSlug: 'javitas',
      },
      {
        id: 'poe-switch',
        name: 'PoE switch telepítése és konfigurálása',
        price: 19900,
        unit: 'db',
        type: 'fix',
        taskSlug: 'uj',
      },
    ],
  },
  {
    id: 'javitas-karbantartas',
    name: 'Javítás és karbantartás',
    defaultTaskSlug: 'javitas',
    items: [
      {
        id: 'hibafeltaras',
        name: 'Meglévő kamerarendszer hibafeltárása',
        price: 29900,
        unit: 'rendszer',
        type: 'fix',
        note: 'Egy rendszer, legfeljebb 8 kamera alapvizsgálata. Javítás és alkatrész külön.',
        taskSlug: 'javitas',
      },
      {
        id: 'kamera-csere',
        name: 'Egy kamera cseréje meglévő kábelezéssel',
        price: 19900,
        unit: 'db',
        type: 'fix',
        taskSlug: 'javitas',
        defaultCameraCount: '1',
      },
      {
        id: 'nvr-csere',
        name: 'NVR cseréje és rendszerbeállítása',
        price: 59900,
        unit: 'rendszer',
        type: 'fix',
        taskSlug: 'javitas',
      },
      {
        id: 'hdd-csere',
        name: 'HDD csere vagy bővítés rögzítőben',
        price: 24900,
        unit: 'db',
        type: 'fix',
        taskSlug: 'javitas',
      },
      {
        id: 'karbantartas-8',
        name: 'Kamerarendszer karbantartása 8 kameráig',
        price: 39900,
        unit: 'alkalom',
        type: 'fix',
        taskSlug: 'karbantartas',
        defaultCameraCount: '8',
      },
      {
        id: 'karbantartas-16',
        name: 'Kamerarendszer karbantartása 9–16 kameráig',
        price: 59900,
        unit: 'alkalom',
        type: 'fix',
        taskSlug: 'karbantartas',
        defaultCameraCount: '12',
      },
    ],
  },
  {
    id: 'tervezes-kabelezes',
    name: 'Tervezés és kábelezés',
    defaultTaskSlug: 'uj',
    items: [
      {
        id: 'kabelnyomvonal',
        name: 'Kábelnyomvonal kiépítésének munkadíja',
        price: 2500,
        unit: 'fm',
        type: 'fm_indulo',
        note: 'Normál, hozzáférhető kábelút esetén.',
        taskSlug: 'uj',
      },
      {
        id: 'tervezes-dokumentalt',
        name: 'Kamerarendszer tervezése és dokumentált kamerakiosztás',
        price: 39900,
        unit: 'projekt',
        type: 'fix_indulo',
        taskSlug: 'uj',
      },
    ],
  },
  {
    id: 'nagyobb-rendszerek',
    name: 'Nagyobb rendszerek',
    defaultTaskSlug: 'uj',
    items: [
      {
        id: 'tarsashaz-telephely',
        name: 'Társasházi, üzleti és telephelyi kamerarendszer',
        price: null,
        unit: 'projekt',
        type: 'egyedi_fix_ajanlat',
        note: 'Kameraszám, kábelút, hálózat, rögzítési idő és műszaki igény alapján.',
        taskSlug: 'uj',
      },
    ],
  },
];

export const PRICING_CONDITIONS: string[] = [
  'Minden ár bruttó, 27% ÁFÁ-val.',
  'A közzétett árak munkadíjak.',
  'Kamerák, NVR, HDD, PoE switch, kábelek, dobozok, csatornák, tápegységek és minden egyéb anyag külön fizetendő.',
  'A csomagárak a megadott kameradarabszámig érvényesek.',
  'A csomagár normál hozzáférhetőségű, átlagos kábelnyomvonalat feltételez.',
  'Falvésés, földmunka, emelőkosaras munka, különleges rögzítés és rendkívüli kábelnyomvonal külön ajánlat.',
  'A meglévő rendszerhez történő bővítés előtt a kompatibilitást ellenőrizni kell.',
  'A javítási ár a feltárás díját tartalmazza, a cserealkatrészt és a további javítási munkát nem.',
  'Többletmunka csak előzetesen elfogadott fix ajánlat alapján végezhető.',
];

export const FEATURED_PRICING_IDS = [
  'csomag-1-2',
  'csomag-4',
  'csomag-8',
  'hibafeltaras',
  'kulteri-kamera-bovites',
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
    return 'Egyedi fix ajánlat';
  }
  const formatted = formatHuf(item.price);
  if (item.type === 'fm_indulo' || item.type === 'fix_indulo') {
    return `${formatted}-tól / ${item.unit}`;
  }
  return `${formatted} / ${item.unit}`;
}

export function getPriceTypeLabel(type: PriceType): string {
  switch (type) {
    case 'fix':
      return 'Fix munkadíj';
    case 'fm_indulo':
      return 'Induló fm díj';
    case 'fix_indulo':
      return 'Induló fix díj';
    case 'egyedi_fix_ajanlat':
      return 'Egyedi fix ajánlat';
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
 * kizárólag a fenti munkadíjakból számolva (hardverárak nélkül).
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
    const extCam = findItem('kulteri-kamera-bovites');
    const intCam = findItem('belteri-kamera-bovites');
    if (cameras === '1–4 kamera') {
      return {
        label: 'Meglévő rendszer bővítése (1–4 kamera)',
        amount: extCam.price,
        priceText: `Beltéri: ${formatHuf(intCam.price!)} / db · Kültéri: ${formatHuf(extCam.price!)} / db`,
        note: 'A pontos munkadíj a bővítésre kerülő kamerák számától, elhelyezésétől és a kompatibilitás ellenőrzésétől függ. Eszköz- és anyagköltség külön tétel.',
        taskSlug: 'bovites',
        cameraCountParam: '2',
      };
    }
    return {
      label: 'Meglévő rendszer nagyobb bővítése',
      amount: null,
      priceText: `Egyedi fix ajánlat (kamera felszerelés ${formatHuf(intCam.price!)}–${formatHuf(extCam.price!)} / db-tól)`,
      note: 'Nagyobb bővítésnél a meglévő NVR/DVR csatornaszámát, PoE kapacitását és a kábelnyomvonalat előzetesen felmérjük. Eszközök és anyagok külön tétel.',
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
        note: 'Tájékoztató csomag munkadíj normál hozzáférhetőségű kábelút esetén. A kamerák, NVR, HDD, kábel és egyéb anyagok külön tételként szerepelnek az ajánlatban.',
        taskSlug: 'uj',
        cameraCountParam: '4',
      };
    }
    case '5–8 kamera': {
      const pkg8 = findItem('csomag-8');
      return {
        label: pkg8.name,
        amount: pkg8.price,
        priceText: `${formatHuf(pkg8.price!)} (${pkg8.unit})`,
        note: 'Tájékoztató csomag munkadíj legfeljebb 8 kameráig, normál kábelnyomvonal esetén. A hardver és az anyagköltség külön fizetendő.',
        taskSlug: 'uj',
        cameraCountParam: '8',
      };
    }
    case '9–16 kamera':
    case '17–32 kamera':
    case '32 kamera felett': {
      const big = findItem('tarsashaz-telephely');
      return {
        label: big.name,
        amount: null,
        priceText: 'Egyedi fix ajánlat',
        note: '8 kamera feletti rendszereknél a kameraszám, kábelnyomvonal, PoE hálózat és rögzítési idő alapján készítünk tételes, fix összegű ajánlatot. Eszközök külön tétel.',
        taskSlug: 'uj',
        cameraCountParam: cameras === '9–16 kamera' ? '12' : cameras === '17–32 kamera' ? '24' : '32',
      };
    }
    default: {
      const design = findItem('tervezes-dokumentalt');
      return {
        label: 'Helyszíni felmérés és méretezés alapján',
        amount: null,
        priceText: `Tervezés ${formatHuf(design.price!)}-tól / vagy csomagár 1–8 kameráig`,
        note: 'A kameraszám pontosítása után az 1–2, 4 vagy 8 kamerás fix csomag munkadíjaink, illetve nagyobb rendszernél egyedi fix ajánlat alapján dolgozunk. Hardver külön tétel.',
        taskSlug: 'uj',
      };
    }
  }
}
