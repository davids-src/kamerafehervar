export type ReferenceCategory = 'Lakóingatlan' | 'Üzlet' | 'Ipari létesítmény';

export type ReferenceIcon = 'home' | 'store' | 'building' | 'warehouse';

export interface ReferenceProject {
  id: string;
  category: ReferenceCategory;
  title: string;
  summary: string;
  details: string[];
  tags: string[];
  icon: ReferenceIcon;
}

export const REFERENCE_FILTERS = ['Összes', 'Lakóingatlan', 'Üzlet', 'Ipari létesítmény'] as const;

export const REFERENCE_PROJECTS: ReferenceProject[] = [
  {
    id: 'ref-01',
    category: 'Lakóingatlan',
    title: 'Nyaraló – Fejér Vármegye',
    summary: '15 db kültéri IP kamera',
    details: [
      '15 db kültéri HD IP kamera',
      'NVR rögzítő, 30 napos felvételtárolás',
      'Mobilalkalmazásos távoli elérés',
    ],
    tags: ['IP kamera', 'NVR'],
    icon: 'home',
  },
  {
    id: 'ref-02',
    category: 'Üzlet',
    title: 'Üzlet – Székesfehérvár',
    summary: '8 kamerás analóg rendszer',
    details: [
      '8 db beltéri analóg kamera',
      'Analóg DVR, üzleti igényekre optimalizálva',
      'Mobilalkalmazásos távoli elérés',
    ],
    tags: ['Analóg kamera', 'DVR'],
    icon: 'store',
  },
  {
    id: 'ref-03',
    category: 'Lakóingatlan',
    title: 'Családi ház – Velencei-tó',
    summary: '4 db kültéri IP kamera',
    details: [
      '4 db kültéri HD IP kamera',
      'NVR rögzítő, 15 napos felvételtárolás',
      'Mobilalkalmazásos távoli elérés',
    ],
    tags: ['IP kamera', 'NVR'],
    icon: 'home',
  },
  {
    id: 'ref-04',
    category: 'Üzlet',
    title: 'Üzlet – Székesfehérvár',
    summary: '6 kamerás IP rendszer',
    details: [
      '6 kamerás rendszer: 2 db kültéri és 4 db beltéri kamera',
      'NVR rögzítő, üzleti igényekre optimalizálva',
    ],
    tags: ['IP kamera', 'NVR'],
    icon: 'store',
  },
  {
    id: 'ref-05',
    category: 'Ipari létesítmény',
    title: 'Gyártó cég – Székesfehérvár',
    summary: '32 kamerás ipari rendszer',
    details: [
      '32 kamerás IP rendszer',
      'NVR rögzítő, ipari igényekre optimalizálva',
      'Biztonságos távoli elérés',
      '30 napos felvételtárolás',
    ],
    tags: ['IP kamera', 'NVR', 'Ipari rendszer'],
    icon: 'building',
  },
  {
    id: 'ref-06',
    category: 'Ipari létesítmény',
    title: 'Gyártó cég – Székesfehérvár',
    summary: '50 kamerás rendszer rendszámfelismeréssel',
    details: [
      '50 kamerás IP rendszer',
      '2 db NVR rögzítő',
      'Rendszámfelismerő kapunyitás',
      'Mobilalkalmazásos távoli elérés',
    ],
    tags: ['IP kamera', 'Rendszámfelismerés', 'NVR'],
    icon: 'warehouse',
  },
  {
    id: 'ref-07',
    category: 'Lakóingatlan',
    title: 'Családi ház – Móri járás',
    summary: '5 kamerás analóg HD rendszer',
    details: [
      '5 db kültéri analóg HD kamera',
      '30 napos felvételmegőrzés',
      'Mobilalkalmazásos távoli elérés',
    ],
    tags: ['Analóg HD kamera', 'DVR'],
    icon: 'home',
  },
];
