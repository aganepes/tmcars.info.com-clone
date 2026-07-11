export interface Location {
  id: string;
  name: {
    tm: string;
    ru: string;
    en: string;
  };
  type: 'region' | 'district';
  regionId?: string;
  districts?: Location[];
}

export const locationData: Location[] = [
  {
    id: 'ashgabat',
    name: {
      tm: 'Aşgabat',
      ru: 'Ашхабад',
      en: 'Ashgabat'
    },
    type: 'region',
    districts: [
      { id: 'arzuw', name: { tm: 'Arzuw', ru: 'Арзув', en: 'Arzuw' }, type: 'district', regionId: 'ashgabat' },
      { id: 'ataturk', name: { tm: 'Atatürk köç.', ru: 'Улица Ататурка', en: 'Ataturk St.' }, type: 'district', regionId: 'ashgabat' },
      { id: 'altyn_asyr', name: { tm: '"Altyn Asyr" Gündogar bazary', ru: '"Алтын Асыр" Гундогар базары', en: '"Altyn Asyr" Eastern Market' }, type: 'district', regionId: 'ashgabat' },
      { id: 'archabil', name: { tm: 'Arçabil şaýoly', ru: 'Арчабиль шаёлы', en: 'Archabil Highway' }, type: 'district', regionId: 'ashgabat' },
      { id: 'bagyr', name: { tm: 'Bagyr', ru: 'Багир', en: 'Bagyr' }, type: 'district', regionId: 'ashgabat' },
      { id: 'berzen', name: { tm: 'Berzeňňi', ru: 'Берзенги', en: 'Berzengi' }, type: 'district', regionId: 'ashgabat' },
      { id: 'bekrewe', name: { tm: 'Bekrewe', ru: 'Бекреве', en: 'Bekrewe' }, type: 'district', regionId: 'ashgabat' },
      { id: 'bedew', name: { tm: 'Bedew', ru: 'Бедев', en: 'Bedew' }, type: 'district', regionId: 'ashgabat' },
      { id: 'podwoyski', name: { tm: 'Podwoýski köç.', ru: 'ул. Подвойского', en: 'Podwoyski St.' }, type: 'district', regionId: 'ashgabat' },
      { id: 'buzmeyin', name: { tm: 'Büzmeýin', ru: 'Бузмеин', en: 'Buzmeyin' }, type: 'district', regionId: 'ashgabat' },
      { id: 'buzmeyin_gres', name: { tm: 'Büzmeýin GRES', ru: 'Бузмеин ГРЭС', en: 'Buzmeyin GRES' }, type: 'district', regionId: 'ashgabat' },
      { id: 'candybil', name: { tm: 'Çandybil şaýoly', ru: 'Чандыбиль шаёлы', en: 'Candybil Highway' }, type: 'district', regionId: 'ashgabat' },
      { id: 'vdnh', name: { tm: 'WDNH Söwda Merkezi', ru: 'ВДНХ торговый центр', en: 'VDNH Trade Center' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr1', name: { tm: '1 mkr', ru: '1 мкр', en: '1st Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr2', name: { tm: '2 mkr', ru: '2 мкр', en: '2nd Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr3', name: { tm: '3 mkr', ru: '3 мкр', en: '3rd Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr4', name: { tm: '4 mkr', ru: '4 мкр', en: '4th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr5', name: { tm: '5 mkr', ru: '5 мкр', en: '5th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr6', name: { tm: '6 mkr', ru: '6 мкр', en: '6th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr8', name: { tm: '8 mkr', ru: '8 мкр', en: '8th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr9', name: { tm: '9 mkr', ru: '9 мкр', en: '9th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr10', name: { tm: '10 mkr', ru: '10 мкр', en: '10th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr11', name: { tm: '11 mkr', ru: '11 мкр', en: '11th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'mkr30', name: { tm: '30 mkr', ru: '30 мкр', en: '30th Microdistrict' }, type: 'district', regionId: 'ashgabat' },
      { id: 'howdan_a', name: { tm: 'Howdan "A"', ru: 'Гаудан "А"', en: 'Howdan "A"' }, type: 'district', regionId: 'ashgabat' },
      { id: 'howdan_b', name: { tm: 'Howdan "B"', ru: 'Гаудан "Б"', en: 'Howdan "B"' }, type: 'district', regionId: 'ashgabat' },
      { id: 'howdan_w', name: { tm: 'Howdan "W"', ru: 'Гаудан "В"', en: 'Howdan "W"' }, type: 'district', regionId: 'ashgabat' },
      { id: 'turkmenbashi', name: { tm: 'Türkmenbaşy şaýoly', ru: 'ул. Туркменбаши', en: 'Turkmenbashi Highway' }, type: 'district', regionId: 'ashgabat' },
      { id: 'aytakow', name: { tm: 'Aýtakow (Oguzhan köç.)', ru: 'Айтакова (ул. Огузхана)', en: 'Aytakow (Oguzhan St.)' }, type: 'district', regionId: 'ashgabat' },
      { id: 'tapgyr14', name: { tm: '14-nji tapgyr', ru: '14 этап', en: '14th Stage' }, type: 'district', regionId: 'ashgabat' },
      { id: 'tapgyr15', name: { tm: '15-nji tapgyr', ru: '15-й этап', en: '15th Stage' }, type: 'district', regionId: 'ashgabat' },
      { id: 'moskowsky', name: { tm: 'Moskowskiý köç.', ru: 'ул. Московская', en: 'Moskovsky St.' }, type: 'district', regionId: 'ashgabat' },
      { id: 'nebitgaz', name: { tm: 'Nebitgaz', ru: 'Нефтегаз', en: 'Nebitgaz' }, type: 'district', regionId: 'ashgabat' },
      { id: 'olimpiya', name: { tm: 'Olimpiýa şäherçesi', ru: 'Олимпийский городок', en: 'Olympic Village' }, type: 'district', regionId: 'ashgabat' },
      { id: 'sowetsky', name: { tm: 'Sowetskiý köç.', ru: 'ул. Советская', en: 'Sovetsky St.' }, type: 'district', regionId: 'ashgabat' },
      { id: 'garadamak', name: { tm: 'Garadamak', ru: 'Гарадамак', en: 'Garadamak' }, type: 'district', regionId: 'ashgabat' },
      { id: 'garadamak_shor', name: { tm: 'Garadamak Şor', ru: 'Гарадамак Шор', en: 'Garadamak Shor' }, type: 'district', regionId: 'ashgabat' },
      { id: 'gokje', name: { tm: 'Gökje', ru: 'Гёкдже', en: 'Gokje' }, type: 'district', regionId: 'ashgabat' },
      { id: 'gkuliyew', name: { tm: 'G.Kuliýew köç.', ru: 'Улица Г. Кулиева', en: 'G.Kuliyev St.' }, type: 'district', regionId: 'ashgabat' },
      { id: 'gurtly', name: { tm: 'Gurtly', ru: 'Гуртли', en: 'Gurtly' }, type: 'district', regionId: 'ashgabat' },
      { id: 'dosaaf', name: { tm: 'Dosaaf', ru: 'Досааф', en: 'Dosaaf' }, type: 'district', regionId: 'ashgabat' },
      { id: 'kim', name: { tm: 'Kim raýon', ru: 'Ким район', en: 'Kim District' }, type: 'district', regionId: 'ashgabat' },
      { id: 'kopetdag', name: { tm: 'Köpetdag şaýoly', ru: 'Кёпетдаг шаёлы', en: 'Kopetdag Highway' }, type: 'district', regionId: 'ashgabat' },
      { id: 'koshi', name: { tm: 'Köşi', ru: 'Кëши', en: 'Koshi' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat1', name: { tm: 'Parahat 1', ru: 'Мир 1', en: 'Parahat 1' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat2', name: { tm: 'Parahat 2', ru: 'Мир 2', en: 'Parahat 2' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat3', name: { tm: 'Parahat 3', ru: 'Мир 3', en: 'Parahat 3' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat4', name: { tm: 'Parahat 4', ru: 'Мир 4', en: 'Parahat 4' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat5', name: { tm: 'Parahat 5', ru: 'Мир 5', en: 'Parahat 5' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat6', name: { tm: 'Parahat 6', ru: 'Мир 6', en: 'Parahat 6' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat7', name: { tm: 'Parahat 7', ru: 'Мир 7', en: 'Parahat 7' }, type: 'district', regionId: 'ashgabat' },
      { id: 'parahat8', name: { tm: 'Parahat 8', ru: 'Мир 8', en: 'Parahat 8' }, type: 'district', regionId: 'ashgabat' },
      { id: 'gagarin', name: { tm: 'Gagarin köç, Howa menzili', ru: 'ул. Гагарина, Аэропорт', en: 'Gagarin St., Airport' }, type: 'district', regionId: 'ashgabat' },
      { id: 'gypjak', name: { tm: 'Gypjak', ru: 'Кипджак', en: 'Gypjak' }, type: 'district', regionId: 'ashgabat' },
      { id: 'ruhabat', name: { tm: 'Ruhabat (90-njy razýezd)', ru: 'Рухабат (90-й разьезд)', en: 'Ruhabat' }, type: 'district', regionId: 'ashgabat' },
      { id: 'taze_zaman', name: { tm: 'Täze zaman', ru: 'Тязе заман', en: 'Taze Zaman' }, type: 'district', regionId: 'ashgabat' },
      { id: 'berkarar', name: { tm: '"Berkarar" SDAM', ru: 'ТРЦ "Беркарар"', en: '"Berkarar" Mall' }, type: 'district', regionId: 'ashgabat' },
      { id: 'tc15', name: { tm: 'Garaşsyzlygyň 15 ýyllygy Söwda Merkezi', ru: 'ТЦ "15 лет Независимости"', en: '15 Years Independence Mall' }, type: 'district', regionId: 'ashgabat' },
      { id: 'coganly', name: { tm: 'Çoganly', ru: 'Чоганлы', en: 'Coganly' }, type: 'district', regionId: 'ashgabat' },
      { id: 'hitrowka', name: { tm: 'Hitrowka', ru: 'Хитровка', en: 'Hitrowka' }, type: 'district', regionId: 'ashgabat' },
      { id: 'herrikgala', name: { tm: 'Herrikgala', ru: 'Херрикгала', en: 'Herrikgala' }, type: 'district', regionId: 'ashgabat' },
      { id: 'shor_dacha', name: { tm: 'Şor daça', ru: 'Шор дача', en: 'Shor Dacha' }, type: 'district', regionId: 'ashgabat' },
      { id: 'yalkym', name: { tm: 'Ýalkym', ru: 'Ялкым', en: 'Yalkym' }, type: 'district', regionId: 'ashgabat' },
      { id: 'yanbash', name: { tm: 'Ýanbaş', ru: 'Янбаш', en: 'Yanbash' }, type: 'district', regionId: 'ashgabat' },
      { id: 'chehow', name: { tm: 'Çehow köç.', ru: 'ул. Чехова', en: 'Chehow St.' }, type: 'district', regionId: 'ashgabat' },
      { id: 'tapgyr13', name: { tm: '13-nji tapgyr', ru: '13-й этап', en: '13th Stage' }, type: 'district', regionId: 'ashgabat' },
      { id: 'tapgyr16', name: { tm: '16-njy tapgyr', ru: '16-й этап', en: '16th Stage' }, type: 'district', regionId: 'ashgabat' }
    ]
  },
  {
    id: 'arkadag',
    name: { tm: 'Arkadag', ru: 'Аркадаг', en: 'Arkadag' },
    type: 'region',
    districts: []
  },
  {
    id: 'ahal',
    name: { tm: 'Ahal welaýaty', ru: 'Ахалский велаят', en: 'Ahal Province' },
    type: 'region',
    districts: [
      { id: 'yashlyk', name: { tm: 'Ýaşlyk', ru: 'Яшлык', en: 'Yashlyk' }, type: 'district', regionId: 'ahal' },
      { id: 'ak_bugday', name: { tm: 'Ak bugdaý etraby', ru: 'Ак-Бугдайский этрап', en: 'Ak Bugday' }, type: 'district', regionId: 'ahal' },
      { id: 'baherden', name: { tm: 'Bäherden', ru: 'Бахарден', en: 'Baherden' }, type: 'district', regionId: 'ahal' },
      { id: 'babadayhan', name: { tm: 'Babadaýhan', ru: 'Бабадайхан', en: 'Babadayhan' }, type: 'district', regionId: 'ahal' },
      { id: 'gokdepe', name: { tm: 'Gökdepe', ru: 'Гёкдепе', en: 'Gokdepe' }, type: 'district', regionId: 'ahal' },
      { id: 'kaka', name: { tm: 'Kaka', ru: 'Кака', en: 'Kaka' }, type: 'district', regionId: 'ahal' },
      { id: 'anew', name: { tm: 'Änew', ru: 'Анев', en: 'Anew' }, type: 'district', regionId: 'ahal' },
      { id: 'tejen', name: { tm: 'Tejen', ru: 'Теджен', en: 'Tejen' }, type: 'district', regionId: 'ahal' },
      { id: 'sarahs', name: { tm: 'Sarahs', ru: 'Серахс', en: 'Sarahs' }, type: 'district', regionId: 'ahal' }
    ]
  },
  {
    id: 'balkan',
    name: { tm: 'Balkan welaýaty', ru: 'Балканский велаят', en: 'Balkan Province' },
    type: 'region',
    districts: [
      { id: 'magtymguly', name: { tm: 'Magtymguly', ru: 'Махтумкули', en: 'Magtymguly' }, type: 'district', regionId: 'balkan' },
      { id: 'bereket', name: { tm: 'Bereket', ru: 'Берекет', en: 'Bereket' }, type: 'district', regionId: 'balkan' },
      { id: 'etrek', name: { tm: 'Etrek', ru: 'Этрек', en: 'Etrek' }, type: 'district', regionId: 'balkan' },
      { id: 'esenguly', name: { tm: 'Esenguly', ru: 'Эсенгулы', en: 'Esenguly' }, type: 'district', regionId: 'balkan' },
      { id: 'gumdag', name: { tm: 'Gumdag', ru: 'Гумдаг', en: 'Gumdag' }, type: 'district', regionId: 'balkan' },
      { id: 'garabogaz', name: { tm: 'Garabogaz', ru: 'Карабогаз', en: 'Garabogaz' }, type: 'district', regionId: 'balkan' },
      { id: 'balkanabat', name: { tm: 'Balkanabat', ru: 'Балканабат', en: 'Balkanabat' }, type: 'district', regionId: 'balkan' },
      { id: 'hazar', name: { tm: 'Hazar', ru: 'Хазар', en: 'Hazar' }, type: 'district', regionId: 'balkan' },
      { id: 'gyzylarbat', name: { tm: 'Gyzylarbat', ru: 'Гызыларбат', en: 'Gyzylarbat' }, type: 'district', regionId: 'balkan' },
      { id: 'turkmenbashi_city', name: { tm: 'Türkmenbaşy', ru: 'Туркменбаши', en: 'Turkmenbashi' }, type: 'district', regionId: 'balkan' },
      { id: 'jebel', name: { tm: 'Jebel', ru: 'Джебел', en: 'Jebel' }, type: 'district', regionId: 'balkan' }
    ]
  },
  {
    id: 'mary',
    name: { tm: 'Mary welaýaty', ru: 'Марыйский велаят', en: 'Mary Province' },
    type: 'region',
    districts: [
      { id: 'yoloten', name: { tm: 'Ýolöten', ru: 'Ёлётен', en: 'Yoloten' }, type: 'district', regionId: 'mary' },
      { id: 'murgap', name: { tm: 'Murgap', ru: 'Мургап', en: 'Murgap' }, type: 'district', regionId: 'mary' },
      { id: 'mary_city', name: { tm: 'Mary', ru: 'Мары', en: 'Mary' }, type: 'district', regionId: 'mary' },
      { id: 'sakarchage', name: { tm: 'Sakarçäge', ru: 'Сакарчага', en: 'Sakarchage' }, type: 'district', regionId: 'mary' },
      { id: 'serhetabat', name: { tm: 'Serhetabat (Guşgy)', ru: 'Серхетабат (Кушка)', en: 'Serhetabat' }, type: 'district', regionId: 'mary' },
      { id: 'tagtabazar', name: { tm: 'Tagtabazar', ru: 'Тагтабазар', en: 'Tagtabazar' }, type: 'district', regionId: 'mary' },
      { id: 'turkmen_gala', name: { tm: 'Türkmengala', ru: 'Туркменгала', en: 'Turkmen Gala' }, type: 'district', regionId: 'mary' },
      { id: 'oguz_han', name: { tm: 'Oguz han', ru: 'Огуз хан', en: 'Oguz Han' }, type: 'district', regionId: 'mary' },
      { id: 'bayramaly', name: { tm: 'Baýramaly', ru: 'Байрамали', en: 'Bayramaly' }, type: 'district', regionId: 'mary' },
      { id: 'shatlyk', name: { tm: 'Şatlyk', ru: 'Шатлык', en: 'Shatlyk' }, type: 'district', regionId: 'mary' },
      { id: 'wekilbazar', name: { tm: 'Wekilbazar', ru: 'Векильбазар', en: 'Wekilbazar' }, type: 'district', regionId: 'mary' },
      { id: 'garagum', name: { tm: 'Garagum etraby', ru: 'Каракумский этрап', en: 'Garagum' }, type: 'district', regionId: 'mary' }
    ]
  },
  {
    id: 'lebap',
    name: { tm: 'Lebap welaýaty', ru: 'Лебапский велаят', en: 'Lebap Province' },
    type: 'region',
    districts: [
      { id: 'darganata', name: { tm: 'Darganata', ru: 'Дарганата', en: 'Darganata' }, type: 'district', regionId: 'lebap' },
      { id: 'farap', name: { tm: 'Farap', ru: 'Фарап', en: 'Farap' }, type: 'district', regionId: 'lebap' },
      { id: 'gazojak', name: { tm: 'Gazojak', ru: 'Газаджак', en: 'Gazojak' }, type: 'district', regionId: 'lebap' },
      { id: 'danew', name: { tm: 'Dänew', ru: 'Дянев', en: 'Danew' }, type: 'district', regionId: 'lebap' },
      { id: 'garabekewul', name: { tm: 'Garabekewül', ru: 'Гарабекевюл', en: 'Garabekewul' }, type: 'district', regionId: 'lebap' },
      { id: 'turkmenabat', name: { tm: 'Türkmenabat', ru: 'Туркменабат', en: 'Turkmenabat' }, type: 'district', regionId: 'lebap' },
      { id: 'dostluk', name: { tm: 'Dostluk', ru: 'Достлук', en: 'Dostluk' }, type: 'district', regionId: 'lebap' },
      { id: 'hojambaz', name: { tm: 'Hojambaz', ru: 'Ходжамбаз', en: 'Hojambaz' }, type: 'district', regionId: 'lebap' },
      { id: 'koytendag', name: { tm: 'Köýtendag', ru: 'Койтендаг', en: 'Koytendag' }, type: 'district', regionId: 'lebap' },
      { id: 'magdanly', name: { tm: 'Magdanly', ru: 'Магданлы', en: 'Magdanly' }, type: 'district', regionId: 'lebap' },
      { id: 'kerki', name: { tm: 'Kerki', ru: 'Керки', en: 'Kerki' }, type: 'district', regionId: 'lebap' },
      { id: 'sakar', name: { tm: 'Sakar', ru: 'Сакар', en: 'Sakar' }, type: 'district', regionId: 'lebap' },
      { id: 'sayat', name: { tm: 'Saýat', ru: 'Саят', en: 'Sayat' }, type: 'district', regionId: 'lebap' },
      { id: 'seydi', name: { tm: 'Seýdi', ru: 'Сейди', en: 'Seydi' }, type: 'district', regionId: 'lebap' },
      { id: 'charjew', name: { tm: 'Çärjew', ru: 'Чарджоу', en: 'Charjew' }, type: 'district', regionId: 'lebap' },
      { id: 'halac', name: { tm: 'Halaç', ru: 'Халач', en: 'Halac' }, type: 'district', regionId: 'lebap' }
    ]
  },
  {
    id: 'dashoguz',
    name: { tm: 'Daşoguz welaýaty', ru: 'Дашогузский велаят', en: 'Dashoguz Province' },
    type: 'region',
    districts: [
      { id: 'akdepe', name: { tm: 'Akdepe', ru: 'Акдепе', en: 'Akdepe' }, type: 'district', regionId: 'dashoguz' },
      { id: 'gurbansoltan', name: { tm: 'Gurbansoltan Eje', ru: 'Гурбансолтан Едже', en: 'Gurbansoltan' }, type: 'district', regionId: 'dashoguz' },
      { id: 'boldumsaz', name: { tm: 'Boldumsaz', ru: 'Болдумсаз', en: 'Boldumsaz' }, type: 'district', regionId: 'dashoguz' },
      { id: 'gubadag', name: { tm: 'Gubadag', ru: 'Губадаг', en: 'Gubadag' }, type: 'district', regionId: 'dashoguz' },
      { id: 'dashoguz_city', name: { tm: 'Daşoguz', ru: 'Дашогуз', en: 'Dashoguz' }, type: 'district', regionId: 'dashoguz' },
      { id: 'gorogly', name: { tm: 'Görogly (Tagta)', ru: 'Гороглы (Тагта)', en: 'Gorogly' }, type: 'district', regionId: 'dashoguz' },
      { id: 'turkmenbashi_etrap', name: { tm: 'Türkmenbaşy etr.', ru: 'етр. Туркменбаши', en: 'Turkmenbashi District' }, type: 'district', regionId: 'dashoguz' },
      { id: 'ruhubelent', name: { tm: 'Ruhubelent etraby', ru: 'Рухубелентский этрап', en: 'Ruhubelent' }, type: 'district', regionId: 'dashoguz' },
      { id: 'koneurgench', name: { tm: 'Köneürgenç', ru: 'Кёнеургенч', en: 'Koneurgench' }, type: 'district', regionId: 'dashoguz' },
      { id: 'shabat', name: { tm: 'Şabat etr.', ru: 'Шабатский этрап', en: 'Shabat' }, type: 'district', regionId: 'dashoguz' }
    ]
  }
];

// Kömekçi funksiýalar
export const locationHelpers = {
  // Berlen dilde adyny almak
  getName: (location: Location | null, lang: string = 'tm'): string => {
    if (!location) return '';
    return location.name[lang as keyof typeof location.name] || location.name.tm;
  },

  // ID bilen lokasiýa tapmak
  findById: (id: string): Location | null => {
    for (const region of locationData) {
      if (region.id === id) return region;
      if (region.districts) {
        const found = region.districts.find(d => d.id === id);
        if (found) return found;
      }
    }
    return null;
  },

  // Gözleg
  search: (query: string, lang: string = 'tm'): Location[] => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const results: Location[] = [];
    for (const region of locationData) {
      const regionName = (region.name[lang as keyof typeof region.name] || region.name.tm).toLowerCase();
      if (regionName.includes(q)) {
        results.push(region);
      }
      if (region.districts) {
        for (const district of region.districts) {
          const districtName = (district.name[lang as keyof typeof district.name] || district.name.tm).toLowerCase();
          if (districtName.includes(q)) {
            results.push(district);
          }
        }
      }
    }
    return results;
  },

  // Ähli lokasiýalary flat list görnüşinde almak
  getFlatList: (lang: string = 'tm'): { id: string; name: string; type: string; region?: string }[] => {
    const list: { id: string; name: string; type: string; region?: string }[] = [];
    for (const region of locationData) {
      list.push({
        id: region.id,
        name: region.name[lang as keyof typeof region.name] || region.name.tm,
        type: 'region'
      });
      if (region.districts) {
        for (const district of region.districts) {
          list.push({
            id: district.id,
            name: district.name[lang as keyof typeof district.name] || district.name.tm,
            type: 'district',
            region: region.name[lang as keyof typeof region.name] || region.name.tm
          });
        }
      }
    }
    return list;
  }
};