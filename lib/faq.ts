export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Mennyibe kerül egy kamerarendszer telepítése?',
    answer:
      'A telepítési munkadíjakat előre meghatározott, fix tételek alapján számoljuk (bruttó árak, 27% ÁFA). A kamerák, rögzítők (NVR), merevlemezek, PoE switchek és szerelési anyagok minden esetben külön tételként szerepelnek az ajánlatban a helyszíni igények alapján.',
  },
  {
    question: 'Hány kamerára van szükségem?',
    answer:
      'A kamerák száma a helyszín adottságaitól, a megfigyelni kívánt területektől és a látómezőtől függ. A tervezés során a helyszín alapján javasoljuk az elhelyezést és a szükséges darabszámot.',
  },
  {
    question: 'Megnézhetem a kameraképet telefonról?',
    answer:
      'A rendszer és az internetkapcsolat képességeitől függően telefonról vagy számítógépről is ellenőrizhető a kamerakép.',
  },
  {
    question: 'Mennyi ideig tárolhatók a felvételek?',
    answer:
      'A tárolási idő a rögzítő kapacitásától, a kamerák számától, a képbeállításoktól és a rögzítési igénytől függ. A felvételmegőrzést a helyszínnel és a rendszerrel együtt egyeztetjük.',
  },
  {
    question: 'Meglévő kamerarendszert is javítanak?',
    answer:
      'Igen. Nincs kép, hibás kamera, rögzítési vagy elérési probléma esetén először azonosítjuk a rendszert és a hiba körét.',
  },
  {
    question: 'Bővíthető a meglévő rendszer?',
    answer:
      'Új kamera vagy rögzítési kapacitás hozzáadása előtt ellenőrizzük a meglévő rendszer kompatibilitását. Hikvision, Dahua és VideoSec rendszereknél először azonosítjuk a pontos típust.',
  },
  {
    question: 'Mennyi ideig tart a telepítés?',
    answer:
      'A kivitelezés ideje a helyszín méretétől, a kábelezéstől, a kamerák számától és a rendszer összetettségétől függ. A várható ütemet az ajánlat egyeztetésekor ismertetjük – nincs univerzális telepítési idő.',
  },
  {
    question: 'Milyen területen vállalnak kivitelezést?',
    answer: 'Székesfehérváron és Fejér vármegyében.',
  },
];
