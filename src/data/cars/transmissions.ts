export interface TransmissionType {
  id: string;
  name: {
    tk: string;
    ru: string;
    en: string;
  };
  short: {
    tk: string;
    ru: string;
    en: string;
  };
  description: {
    tk: string;
    ru: string;
    en: string;
  };
  icon: string;
  speeds?: number;
}

export const transmissionTypes: TransmissionType[] = [
  {
    id: 'select',
    name: {
      tk: 'Geçiriş',
      ru: 'Коробка',
      en: 'Transmission'
    },
    short: {
      tk: 'Saýlaň',
      ru: 'Выберите',
      en: 'Select'
    },
    description: {
      tk: 'Geçiriş görnüşini saýlaň',
      ru: 'Выберите тип коробки передач',
      en: 'Select transmission type'
    },
    icon: '⚙️'
  },
  {
    id: 'manual',
    name: {
      tk: 'Mehaniki',
      ru: 'Механика',
      en: 'Manual'
    },
    short: {
      tk: 'MT',
      ru: 'МКПП',
      en: 'MT'
    },
    description: {
      tk: 'El bilen üýtgedilýän geçiriş',
      ru: 'Механическая коробка передач',
      en: 'Manual transmission'
    },
    icon: '🔄',
    speeds: 5
  },
  {
    id: 'automatic',
    name: {
      tk: 'Awtomatik',
      ru: 'Автомат',
      en: 'Automatic'
    },
    short: {
      tk: 'AT',
      ru: 'АКПП',
      en: 'AT'
    },
    description: {
      tk: 'Awtomatik üýtgedilýän geçiriş',
      ru: 'Автоматическая коробка передач',
      en: 'Automatic transmission'
    },
    icon: '⚡',
    speeds: 6
  },
  {
    id: 'tiptronic',
    name: {
      tk: 'Tiptronik',
      ru: 'Типтроник',
      en: 'Tiptronic'
    },
    short: {
      tk: 'TIP',
      ru: 'ТИП',
      en: 'TIP'
    },
    description: {
      tk: 'El bilen çalşyp bolýan awtomatik',
      ru: 'Автоматическая коробка с ручным режимом',
      en: 'Automatic with manual mode'
    },
    icon: '🎮',
    speeds: 8
  },
  {
    id: 'cvt',
    name: {
      tk: 'Wariator (CVT)',
      ru: 'Вариатор (CVT)',
      en: 'CVT (Continuously Variable)'
    },
    short: {
      tk: 'CVT',
      ru: 'CVT',
      en: 'CVT'
    },
    description: {
      tk: 'Üznüksiz üýtgedilýän geçiriş',
      ru: 'Бесступенчатая коробка передач',
      en: 'Continuously variable transmission'
    },
    icon: '🔁'
  },
  {
    id: 'dct',
    name: {
      tk: 'Iki muftaly (DCT)',
      ru: 'Робот (DCT)',
      en: 'Dual-Clutch (DCT)'
    },
    short: {
      tk: 'DCT',
      ru: 'DCT',
      en: 'DCT'
    },
    description: {
      tk: 'Iki muftaly robot geçiriş',
      ru: 'Роботизированная коробка с двумя сцеплениями',
      en: 'Dual-clutch transmission'
    },
    icon: '🔧',
    speeds: 7
  }
];

// Kömekçi funksiýalar
export const transmissionHelpers = {
  // Berlen dilde adyny almak
  getName: (transmission: TransmissionType | null, lang: string = 'tk'): string => {
    if (!transmission) return '';
    return transmission.name[lang as keyof typeof transmission.name] || transmission.name.tk;
  },

  // Berlen dilde gysga adyny almak
  getShort: (transmission: TransmissionType | null, lang: string = 'tk'): string => {
    if (!transmission) return '';
    return transmission.short[lang as keyof typeof transmission.short] || transmission.short.tk;
  },

  // Berlen dilde düşündirişini almak
  getDescription: (transmission: TransmissionType | null, lang: string = 'tk'): string => {
    if (!transmission) return '';
    return transmission.description[lang as keyof typeof transmission.description] || transmission.description.tk;
  },

  // ID bilen geçiriş tapmak
  findById: (id: string): TransmissionType | null => {
    return transmissionTypes.find(t => t.id === id) || null;
  },

  // Gözleg
  search: (query: string, lang: string = 'tk'): TransmissionType[] => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    return transmissionTypes.filter(transmission => {
      const name = (transmission.name[lang as keyof typeof transmission.name] || transmission.name.tk).toLowerCase();
      const short = (transmission.short[lang as keyof typeof transmission.short] || transmission.short.tk).toLowerCase();
      const desc = (transmission.description[lang as keyof typeof transmission.description] || transmission.description.tk).toLowerCase();
      return name.includes(q) || short.includes(q) || desc.includes(q);
    });
  },

  // Ähli geçirişleri almak (select-i çykarmak)
  getActiveTransmissions: (): TransmissionType[] => {
    return transmissionTypes.filter(t => t.id !== 'select');
  },

  // Tizlik sanyna görä
  getBySpeeds: (speeds: number): TransmissionType[] => {
    return transmissionTypes.filter(t => t.speeds === speeds);
  }
};