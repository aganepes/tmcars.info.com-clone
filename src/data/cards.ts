import postImageURL1 from "@/assets/post-img.webp";
import postImageURL2 from "@/assets/post-img-1.webp";
import busnissProfileImageURL1 from "@/assets/business-profile-1.webp";
import busnissProfileImageURL2 from "@/assets/business-profile-2.webp";
import carImageURL1 from "@/assets/cars.jpg";

export interface Post {
  id: string | number;
  image: string;
  dateText: string;
  title: string;
  category: "politics" | "culture" | "science" | "tourism" | "sport" | "incidents";
  link: string;
}

export const postsData: Post[] = [
  {
    id: "p1",
    image: postImageURL1,
    dateText: "şu gün 10:56",
    title: "Kandidat w prezidenty Brazilii poobeşçal wydat zenşçinam besplatnyje...",
    category: "politics",
    link: "/news/politics/kandidat-v-prezidenty-brazilii-1",
  },
  {
    id: "p2",
    image: postImageURL2,
    dateText: "şu gün 08:30",
    title: "Dünýä ykdysadyýetinde täze maýa goşum trendleri: Bütindünýä bankynyň hasabaty",
    category: "politics",
    link: "/news/politics/dunya-ykdysadyyeti-trendler-2",
  },
  {
    id: "p3",
    image: postImageURL1,
    dateText: "düýn 17:45",
    title: "Mälim edilen täze halkara söwda ylalaşyklary we olaryň sebite täsiri",
    category: "politics",
    link: "/news/politics/halkara-sowda-ylalasyklary-3",
  },
  {
    id: "p4",
    image: postImageURL2,
    dateText: "21 iyul 14:10",
    title: "Merkezi Aziýa ýurtlarynyň ykdysady hyzmatdaşlyk maslahaty geçirildi",
    category: "politics",
    link: "/news/politics/merkezi-aziya-ykdysady-maslahat-4",
  },

  {
    id: "c1",
    image: postImageURL1,
    dateText: "şu gün 11:20",
    title: "Aşgabatda halkara medeniýet we sungat festiwaly öz işine başlady",
    category: "culture",
    link: "/news/culture/asgabatda-sungat-festiwaly-5",
  },
  {
    id: "c2",
    image: postImageURL2,
    dateText: "düýn 19:00",
    title: "Milli teatrda täze sahna eseriniň uly ilkinji görkezilişi (premýera) boldy",
    category: "culture",
    link: "/news/culture/milli-teatrda-premyera-6",
  },
  {
    id: "c3",
    image: postImageURL1,
    dateText: "düýn 12:15",
    title: "Milli halyçylyk sungaty barada täze dokumental film surata düşürildi",
    category: "culture",
    link: "/news/culture/halycylyk-sungaty-dokumental-film-7",
  },
  {
    id: "c4",
    image: postImageURL2,
    dateText: "20 iyul 16:40",
    title: "Ýaş suratkeşleriň sergisinde döwrebap sungat eserleri görkezildi",
    category: "culture",
    link: "/news/culture/yas-suratkeslerin-sergisi-8",
  },

  {
    id: "s1",
    image: postImageURL2,
    dateText: "şu gün 09:15",
    title: "Täze Chevrolet Corvette Z06 Aşgabadyň awtosalonlaryna getirildi",
    category: "science",
    link: "/news/science/chevrolet-corvette-z06-asgabatda-9",
  },
  {
    id: "s2",
    image: postImageURL1,
    dateText: "düýn 18:30",
    title: "Porsche elektrikli ulaglaryň önümçiligini iki esse artdyrmagy meýilleşdirýär",
    category: "science",
    link: "/news/science/porsche-elektrikli-ulaglar-10",
  },
  {
    id: "s3",
    image: postImageURL1,
    dateText: "düýn 14:20",
    title: "Awtoulag ätiýaçlandyryşynda täze düzgünler güýje girdi: Nämelere üns bermeli?",
    category: "science",
    link: "/news/science/atiyaclandyrys-taze-dugunler-11",
  },
  {
    id: "s4",
    image: postImageURL2,
    dateText: "21 iyul 11:00",
    title: "Ýewropada benzinli awtoulaglaryň satylyşy rekord derejede azaldy",
    category: "science",
    link: "/news/science/yewropada-benzinli-awtoulaglar-12",
  },

  {
    id: "t1",
    image: postImageURL1,
    dateText: "şu gün 12:00",
    title: "Awaza milli syýahatçylyk zolagynda tomusky möwsüm gyzgalaňly dowam edýär",
    category: "tourism",
    link: "/news/tourism/awazada-tomusky-mowsum-13",
  },
  {
    id: "t2",
    image: postImageURL2,
    dateText: "düýn 15:30",
    title: "Dünýäniň iň meşhur syýahatçylyk ugurlary: 2026-njy ýylyň reýtingi",
    category: "tourism",
    link: "/news/tourism/syyahatcylyk-reytingi-2026-14",
  },
  {
    id: "t3",
    image: postImageURL1,
    dateText: "21 iyul 09:45",
    title: "Taryhy ýadygärliklere syýahat edýän daşary ýurtly syýahatçylaryň sany artdy",
    category: "tourism",
    link: "/news/tourism/taryhy-yadygarlikler-syyahat-15",
  },
  {
    id: "t4",
    image: postImageURL2,
    dateText: "20 iyul 18:20",
    title: "Eko-syýahatçylyk: Tebigata zyýan ýetirmezden dynç almagyň 5 altyn düzgüni",
    category: "tourism",
    link: "/news/tourism/eko-syyahatcylyk-dugunleri-16",
  },

  {
    id: "sp1",
    image: postImageURL2,
    dateText: "şu gün 13:10",
    title: "Milli ýygyndymyz halkara ýaryşda nobatdaky altyn medaly gazandy",
    category: "sport",
    link: "/news/sport/milli-yygyndy-altyn-medal-17",
  },
  {
    id: "sp2",
    image: postImageURL1,
    dateText: "düýn 21:00",
    title: "Çempionlar ligasynyň bije çekişlik dabarasy geçirildi: Kim kim bilen duşuşýar?",
    category: "sport",
    link: "/news/sport/cempionlar-ligasy-bije-cekislik-18",
  },
  {
    id: "sp3",
    image: postImageURL2,
    dateText: "düýn 10:30",
    title: "Aşgabatda ýaşlaryň arasynda tennist boýunça açyk çempionat başlandy",
    category: "sport",
    link: "/news/sport/tennis-boyunca-cempionat-19",
  },
  {
    id: "sp4",
    image: postImageURL1,
    dateText: "21 iyul 16:15",
    title: "Formula-1: Gelejekki möwsüm üçin komandalaryň täze pilotlary yglan edildi",
    category: "sport",
    link: "/news/sport/formula-1-taze-pilotlar-20",
  },

  {
    id: "i1",
    image: postImageURL1,
    dateText: "şu gün 07:45",
    title: "Ýollarda howpsuzlyk düzgünleri: Ýol gözegçilik gullugy sürüjilere ýüzlendi",
    category: "incidents",
    link: "/news/incidents/yollarda-howpsuzlyk-duzgunleri-21",
  },
  {
    id: "i2",
    image: postImageURL2,
    dateText: "düýn 16:50",
    title: "Aşyrgyç ýollarynda güýçli ýagyn sebäpli awtoulag tölägi wagtlaýyn çäklendirildi",
    category: "incidents",
    link: "/news/incidents/asyrgyc-yollarda-yagyn-22",
  },
  {
    id: "i3",
    image: postImageURL1,
    dateText: "21 iyul 20:10",
    title: "Aňzakly we çygly howa sebäpli elektrik geçirijilerde dörän näsazlyk düzedildi",
    category: "incidents",
    link: "/news/incidents/elektrik-gecirijiler-nasazlyk-23",
  },
  {
    id: "i4",
    image: postImageURL2,
    dateText: "20 iyul 11:30",
    title: "Deňiz çäginde halas ediş gullugynyň geçiren üstünlikli amaly barada",
    category: "incidents",
    link: "/news/incidents/halas-edis-gullugy-amaly-24",
  },
];

export interface BusinessProfile {
  id: string | number;
  logo: string;
  title: string;
  description: string;
  link: string;
}

export const businessProfilesData: BusinessProfile[] = [
  {
    id: 1,
    logo: busnissProfileImageURL1,
    title: "DÖWLETLI AWTOULAGLAR",
    description: "Dünýä belli bolan BMW, MERCEDES-BENZ, LEXUS, TOYOTA..",
    link: "/business/dowletli-awtoulaglar",
  },
  {
    id: 2,
    logo: busnissProfileImageURL2,
    title: "PREMIUM AUTO ASGABAT",
    description: "Ýokary hilli nemes awtoulaglary we resmi kepillikli ätiýaçlyk şaýlary",
    link: "/business/premium-auto-asgabat",
  },
  {
    id: 3,
    logo: busnissProfileImageURL1,
    title: "TOYOTA CENTRUM TM",
    description: "Ýaponiýanyň iň ygtybarly markalarynyň täze modelleri arzan bahadan",
    link: "/business/toyota-centrum-tm",
  },
  {
    id: 4,
    logo: busnissProfileImageURL2,
    title: "HYUNDAI HYZMAT BARKARAR",
    description: "Koreýa awtoulaglarynyň sargyt boýunça eltip bermek hyzmaty",
    link: "/business/hyundai-hyzmat-barkarar",
  },
  {
    id: 5,
    logo: busnissProfileImageURL1,
    title: "BOSCH CAR SERVICE",
    description: "Ähli kysymly maşynlar üçin professional kompýuter diagnostikasy we bejergi",
    link: "/business/bosch-car-service",
  },
];

export interface Car {
  id: string | number;
  image: string;
  price: string | number;
  currency?: string;
  title: string;
  location: string;
  dateText: string;
  isVip?: boolean;
  brand?: string;
  link: string;
}

export const carsData: Car[] = [
  {
    id: 1,
    image: carImageURL1,
    price: "600.000",
    currency: "TMT",
    title: "Jetour T2 2026",
    location: "Ашхабад",
    dateText: "2 gün öň",
    isVip: true,
    brand: "JETOUR TURKMENISTAN",
    link: "/cars/jetour-t2-2026-1",
  },
  {
    id: 2,
    image: carImageURL1,
    price: "450.000",
    currency: "TMT",
    title: "Toyota Camry 2024",
    location: "Aşgabat",
    dateText: "şu gün",
    isVip: false,
    brand: "TOYOTA CENTRUM",
    link: "/cars/toyota-camry-2024-2",
  },
  {
    id: 3,
    image: carImageURL1,
    price: "1.200.000",
    currency: "TMT",
    title: "Mercedes-Benz G 63 AMG 2025",
    location: "Aşgabat",
    dateText: "3 сагат öň",
    isVip: true,
    link: "/cars/mercedes-g63-2025-3",
  },
  {
    id: 4,
    image: carImageURL1,
    price: "380.000",
    currency: "TMT",
    title: "BMW 530i M Sport 2023",
    location: "Mary",
    dateText: "düýn",
    isVip: false,
    brand: "BMW POWER",
    link: "/cars/bmw-530i-2023-4",
  },
  {
    id: 5,
    image: carImageURL1,
    price: "520.000",
    currency: "TMT",
    title: "Lexus RX 350 2024",
    location: "Türkmenbaşy",
    dateText: "5 gün öň",
    isVip: false,
    link: "/cars/lexus-rx350-2024-5",
  },
];
