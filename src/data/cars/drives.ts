export interface DriveType {
  id: string;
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
  description: {
    tm: string;
    ru: string;
    en: string;
  };
  icon: string;
}

export const driveTypes: DriveType[] = [
  {
    id: 'select',
    name: {
      tm: 'Ýetekleýji',
      ru: 'Привод',
      en: 'Drive Type'
    },
    short: {
      tm: 'Saýlaň',
      ru: 'Выберите',
      en: 'Select'
    },
    description: {
      tm: 'Ýetekleýji görnüşini saýlaň',
      ru: 'Выберите тип привода',
      en: 'Select drive type'
    },
    icon: '⚙️'
  },
  {
    id: 'rwd',
    name: {
      tm: 'RWD - yzky ýetekleýji',
      ru: 'RWD - задний привод',
      en: 'RWD - Rear Wheel Drive'
    },
    short: {
      tm: 'RWD',
      ru: 'RWD',
      en: 'RWD'
    },
    description: {
      tm: 'Güýç yzky tigirlere berilýär',
      ru: 'Мощность передается на задние колеса',
      en: 'Power is transmitted to the rear wheels'
    },
    icon: '🚗'
  },
  {
    id: 'fwd',
    name: {
      tm: 'FWD - öňki ýetekleýji',
      ru: 'FWD - передний привод',
      en: 'FWD - Front Wheel Drive'
    },
    short: {
      tm: 'FWD',
      ru: 'FWD',
      en: 'FWD'
    },
    description: {
      tm: 'Güýç öňki tigirlere berilýär',
      ru: 'Мощность передается на передние колеса',
      en: 'Power is transmitted to the front wheels'
    },
    icon: '🚙'
  },
  {
    id: 'awd',
    name: {
      tm: 'AWD - otomatik doly ýetekleýji',
      ru: 'AWD - автоматический полный привод',
      en: 'AWD - Automatic All Wheel Drive'
    },
    short: {
      tm: 'AWD',
      ru: 'AWD',
      en: 'AWD'
    },
    description: {
      tm: 'Sistemanyň talabyna görä awtomatik ýetekleýji',
      ru: 'Автоматическое подключение полного привода по требованию системы',
      en: 'Automatic all-wheel drive as needed'
    },
    icon: '🚙'
  },
  {
    id: 'awd_permanent',
    name: {
      tm: '4WD - hemişelik doly ýetekleýji',
      ru: '4WD - полный привод',
      en: '4WD - Permanent All Wheel Drive'
    },
    short: {
      tm: '4WD',
      ru: '4WD',
      en: '4WD'
    },
    description: {
      tm: 'Güýç 4 tigire hem berilýär',
      ru: 'Мощность передается на все 4 колеса постоянно',
      en: 'Power is distributed to all 4 wheels'
    },
    icon: '🚛'
  }
];

// Kömekçi funksiýalar
export const driveHelpers = {
  // Berlen dilde adyny almak
  getName: (drive: DriveType | null, lang: string = 'tm'): string => {
    if (!drive) return '';
    return drive.name[lang as keyof typeof drive.name] || drive.name.tm;
  },

  // Berlen dilde gysga adyny almak
  getShort: (drive: DriveType | null, lang: string = 'tm'): string => {
    if (!drive) return '';
    return drive.short[lang as keyof typeof drive.short] || drive.short.tm;
  },

  // Berlen dilde düşündirişini almak
  getDescription: (drive: DriveType | null, lang: string = 'tm'): string => {
    if (!drive) return '';
    return drive.description[lang as keyof typeof drive.description] || drive.description.tm;
  },

  // ID bilen ýetekleýji tapmak
  findById: (id: string): DriveType | null => {
    return driveTypes.find(d => d.id === id) || null;
  },

  // Gözleg
  search: (query: string, lang: string = 'tm'): DriveType[] => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    return driveTypes.filter(drive => {
      const name = (drive.name[lang as keyof typeof drive.name] || drive.name.tm).toLowerCase();
      const short = (drive.short[lang as keyof typeof drive.short] || drive.short.tm).toLowerCase();
      const desc = (drive.description[lang as keyof typeof drive.description] || drive.description.tm).toLowerCase();
      return name.includes(q) || short.includes(q) || desc.includes(q);
    });
  },

  // Ähli ýetekleýjileri almak (select-i çykarmak)
  getActiveDrives: (): DriveType[] => {
    return driveTypes.filter(d => d.id !== 'select');
  }
};