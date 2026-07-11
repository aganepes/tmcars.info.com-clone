// Aýlar
export interface Month {
  id: number;
  name: {
    tm: string;
    ru: string;
    en: string;
  };
  short: {
    tm: string;
    ru: string;
    en: string;
  };
  number: number;
  days: number;
  season: 'winter' | 'spring' | 'summer' | 'autumn';
}

export const months: Month[] = [
  {
    id: 1,
    name: { tm: 'Ýanwar', ru: 'Январь', en: 'January' },
    short: { tm: 'Ýan', ru: 'Янв', en: 'Jan' },
    number: 1,
    days: 31,
    season: 'winter'
  },
  {
    id: 2,
    name: { tm: 'Fewral', ru: 'Февраль', en: 'February' },
    short: { tm: 'Few', ru: 'Фев', en: 'Feb' },
    number: 2,
    days: 28,
    season: 'winter'
  },
  {
    id: 3,
    name: { tm: 'Mart', ru: 'Март', en: 'March' },
    short: { tm: 'Mar', ru: 'Мар', en: 'Mar' },
    number: 3,
    days: 31,
    season: 'spring'
  },
  {
    id: 4,
    name: { tm: 'Aprel', ru: 'Апрель', en: 'April' },
    short: { tm: 'Apr', ru: 'Апр', en: 'Apr' },
    number: 4,
    days: 30,
    season: 'spring'
  },
  {
    id: 5,
    name: { tm: 'Maý', ru: 'Май', en: 'May' },
    short: { tm: 'Maý', ru: 'Май', en: 'May' },
    number: 5,
    days: 31,
    season: 'spring'
  },
  {
    id: 6,
    name: { tm: 'Iýun', ru: 'Июнь', en: 'June' },
    short: { tm: 'Iýun', ru: 'Июн', en: 'Jun' },
    number: 6,
    days: 30,
    season: 'summer'
  },
  {
    id: 7,
    name: { tm: 'Iýul', ru: 'Июль', en: 'July' },
    short: { tm: 'Iýul', ru: 'Июл', en: 'Jul' },
    number: 7,
    days: 31,
    season: 'summer'
  },
  {
    id: 8,
    name: { tm: 'Awgust', ru: 'Август', en: 'August' },
    short: { tm: 'Awg', ru: 'Авг', en: 'Aug' },
    number: 8,
    days: 31,
    season: 'summer'
  },
  {
    id: 9,
    name: { tm: 'Sentýabr', ru: 'Сентябрь', en: 'September' },
    short: { tm: 'Sen', ru: 'Сен', en: 'Sep' },
    number: 9,
    days: 30,
    season: 'autumn'
  },
  {
    id: 10,
    name: { tm: 'Oktýabr', ru: 'Октябрь', en: 'October' },
    short: { tm: 'Okt', ru: 'Окт', en: 'Oct' },
    number: 10,
    days: 31,
    season: 'autumn'
  },
  {
    id: 11,
    name: { tm: 'Noýabr', ru: 'Ноябрь', en: 'November' },
    short: { tm: 'Noý', ru: 'Ноя', en: 'Nov' },
    number: 11,
    days: 30,
    season: 'autumn'
  },
  {
    id: 12,
    name: { tm: 'Dekabr', ru: 'Декабрь', en: 'December' },
    short: { tm: 'Dek', ru: 'Дек', en: 'Dec' },
    number: 12,
    days: 31,
    season: 'winter'
  }
];

// Hefteler
export interface WeekDay {
  id: number;
  name: {
    tm: string;
    ru: string;
    en: string;
  };
  short: {
    tm: string;
    ru: string;
    en: string;
  };
  veryShort: {
    tm: string;
    ru: string;
    en: string;
  };
}

export const weekDays: WeekDay[] = [
  {
    id: 1,
    name: { tm: 'Duşenbe', ru: 'Понедельник', en: 'Monday' },
    short: { tm: 'Duş', ru: 'Пон', en: 'Mon' },
    veryShort: { tm: 'D', ru: 'П', en: 'M' }
  },
  {
    id: 2,
    name: { tm: 'Sişenbe', ru: 'Вторник', en: 'Tuesday' },
    short: { tm: 'Siş', ru: 'Вто', en: 'Tue' },
    veryShort: { tm: 'S', ru: 'В', en: 'T' }
  },
  {
    id: 3,
    name: { tm: 'Çarşenbe', ru: 'Среда', en: 'Wednesday' },
    short: { tm: 'Çar', ru: 'Сре', en: 'Wed' },
    veryShort: { tm: 'Ç', ru: 'С', en: 'W' }
  },
  {
    id: 4,
    name: { tm: 'Penşenbe', ru: 'Четверг', en: 'Thursday' },
    short: { tm: 'Pen', ru: 'Чет', en: 'Thu' },
    veryShort: { tm: 'P', ru: 'Ч', en: 'T' }
  },
  {
    id: 5,
    name: { tm: 'Anna', ru: 'Пятница', en: 'Friday' },
    short: { tm: 'Ann', ru: 'Пят', en: 'Fri' },
    veryShort: { tm: 'A', ru: 'П', en: 'F' }
  },
  {
    id: 6,
    name: { tm: 'Şenbe', ru: 'Суббота', en: 'Saturday' },
    short: { tm: 'Şen', ru: 'Суб', en: 'Sat' },
    veryShort: { tm: 'Ş', ru: 'С', en: 'S' }
  },
  {
    id: 0,
    name: { tm: 'Ýekşenbe', ru: 'Воскресенье', en: 'Sunday' },
    short: { tm: 'Ýek', ru: 'Вос', en: 'Sun' },
    veryShort: { tm: 'Ý', ru: 'В', en: 'S' }
  }
];

// Ýyllar
export interface Year {
  id: number;
  value: number;
  label: string;
}

// Soňky 50 ýyl
export const getYears = (startYear?: number, endYear?: number): Year[] => {
  const currentYear = new Date().getFullYear();
  const start = startYear || currentYear - 30;
  const end = endYear || currentYear + 20;
  const years: Year[] = [];

  for (let year = end; year >= start; year--) {
    years.push({
      id: year,
      value: year,
      label: `${year}`
    });
  }

  return years;
};

// Kömekçi funksiýalar
export const timeHelpers = {
  // Aý adyny almak
  getMonthName: (monthNumber: number, lang: string = 'tm', short: boolean = false): string => {
    const month = months.find(m => m.id === monthNumber);
    if (!month) return '';
    return short ? month.short[lang as keyof typeof month.short] || month.short.tm :
      month.name[lang as keyof typeof month.name] || month.name.tm;
  },

  // Aýy tapmak
  getMonth: (monthNumber: number): Month | null => {
    return months.find(m => m.id === monthNumber) || null;
  },

  // Hepde adyny almak
  getWeekDayName: (dayNumber: number, lang: string = 'tm', short: boolean = false, veryShort: boolean = false): string => {
    const day = weekDays.find(d => d.id === dayNumber);
    if (!day) return '';
    if (veryShort) return day.veryShort[lang as keyof typeof day.veryShort] || day.veryShort.tm;
    if (short) return day.short[lang as keyof typeof day.short] || day.short.tm;
    return day.name[lang as keyof typeof day.name] || day.name.tm;
  },

  // Hepde gününi tapmak
  getWeekDay: (dayNumber: number): WeekDay | null => {
    return weekDays.find(d => d.id === dayNumber) || null;
  },

  // Sene formatlamak
  formatDate: (date: Date | string | number, lang: string = 'tm', format: 'full' | 'short' | 'numeric' = 'full'): string => {
    const d = typeof date === 'string' ? new Date(date) :
      typeof date === 'number' ? new Date(date) : date;

    if (isNaN(d.getTime())) return '';

    const day = d.getDate();
    const month = d.getMonth() + 1;
    const year = d.getFullYear();
    const monthName = timeHelpers.getMonthName(month, lang, format === 'short');

    if (format === 'numeric') {
      return `${day}.${String(month).padStart(2, '0')}.${year}`;
    }

    if (format === 'short') {
      return `${day} ${monthName} ${year}`;
    }

    return `${day} ${monthName} ${year}`;
  },
  // Aýly sene formatlamak
  formatWithMonthUnit: function (lang: string = 'tm', date: Date | string | number = Date.now()): string {
    const d = typeof date === 'string' ? new Date(date) :
      typeof date === 'number' ? new Date(date) : date;

    if (isNaN(d.getTime())) return '';

    const day = d.getDate();
    const month = d.getMonth() + 1;
    const year = d.getFullYear();

    const monthName = this.getMonthName(month, lang, false);

    let suffix = 'ý.';
    if(lang=='ru'){
      suffix = 'г.'
    }else if(lang=='en'){
      suffix=''
    }

    return `${day} ${monthName} ${year} ${suffix}`;
  },
  // ! aşagyny gereklidigini bilmeýan
  // Wagty formatlamak
  formatTime: (date: Date | string | number, lang: string = 'tm', includeSeconds: boolean = false): string => {
    const d = typeof date === 'string' ? new Date(date) :
      typeof date === 'number' ? new Date(date) : date;

    if (isNaN(d.getTime())) return '';

    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');

    return includeSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
  },

  // Täzelik wagty (today, yesterday, hours ago)
  getRelativeTime: (date: Date | string | number, lang: string = 'tm'): string => {
    const d = typeof date === 'string' ? new Date(date) :
      typeof date === 'number' ? new Date(date) : date;

    if (isNaN(d.getTime())) return '';

    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const translations: Record<string, Record<string, string>> = {
      tm: {
        today: 'Şu gün',
        yesterday: 'Düýn',
        hours_ago: 'sag öň',
        minutes_ago: 'minut öň',
        just_now: 'Häzir'
      },
      ru: {
        today: 'сегодня',
        yesterday: 'вчера',
        hours_ago: 'ч назад',
        minutes_ago: 'мин назад',
        just_now: 'Только что'
      },
      en: {
        today: 'Today',
        yesterday: 'Yesterday',
        hours_ago: 'hours ago',
        minutes_ago: 'minutes ago',
        just_now: 'Just now'
      }
    };

    const t = translations[lang] || translations.tm;

    if (seconds < 60) return t.just_now;
    if (minutes < 60) return `${minutes} ${t.minutes_ago}`;
    if (hours < 24) return `${hours} ${t.hours_ago}`;
    if (days === 0) return t.today;
    if (days === 1) return t.yesterday;
    if (days < 7) return `${days} gün öň`;

    return timeHelpers.formatDate(d, lang, 'short');
  },

  // Ýaşy hasaplamak (ýyllar bilen)
  getAge: (birthDate: Date | string | number): number => {
    const d = typeof birthDate === 'string' ? new Date(birthDate) :
      typeof birthDate === 'number' ? new Date(birthDate) : birthDate;

    if (isNaN(d.getTime())) return 0;

    const now = new Date();
    let age = now.getFullYear() - d.getFullYear();
    const monthDiff = now.getMonth() - d.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d.getDate())) {
      age--;
    }

    return age;
  },

  // Iki sene aralygyndaky günler
  getDaysBetween: (start: Date | string | number, end: Date | string | number): number => {
    const s = typeof start === 'string' ? new Date(start) :
      typeof start === 'number' ? new Date(start) : start;
    const e = typeof end === 'string' ? new Date(end) :
      typeof end === 'number' ? new Date(end) : end;

    if (isNaN(s.getTime()) || isNaN(e.getTime())) return 0;

    const diff = e.getTime() - s.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  },

  // Ýylyň hepdesini almak
  getWeekNumber: (date: Date | string | number): number => {
    const d = typeof date === 'string' ? new Date(date) :
      typeof date === 'number' ? new Date(date) : date;

    if (isNaN(d.getTime())) return 0;

    const startOfYear = new Date(d.getFullYear(), 0, 1);
    const diff = d.getTime() - startOfYear.getTime();
    return Math.ceil((diff / (1000 * 60 * 60 * 24) + startOfYear.getDay() + 1) / 7);
  },

  // Sene barlamak (bellenen aralykda)
  isDateInRange: (date: Date | string | number, start: Date | string | number, end: Date | string | number): boolean => {
    const d = typeof date === 'string' ? new Date(date) :
      typeof date === 'number' ? new Date(date) : date;
    const s = typeof start === 'string' ? new Date(start) :
      typeof start === 'number' ? new Date(start) : start;
    const e = typeof end === 'string' ? new Date(end) :
      typeof end === 'number' ? new Date(end) : end;

    if (isNaN(d.getTime()) || isNaN(s.getTime()) || isNaN(e.getTime())) return false;

    return d >= s && d <= e;
  }
};