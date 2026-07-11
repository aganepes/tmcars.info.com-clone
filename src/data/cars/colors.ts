export interface CarColor {
  id: string;
  name: {
    tm: string;
    ru: string;
    en: string;
  };
  hex: string;
  category: 'white' | 'silver' | 'black' | 'gray' | 'red' | 'blue' | 'green' | 'yellow' | 'orange' | 'brown' | 'other';
}

export const carColors: CarColor[] = [
  // Ak we açyk reňkler
  {
    id: 'white',
    name: {
      tm: 'Ak',
      ru: 'Белый',
      en: 'White'
    },
    hex: '#FFFFFF',
    category: 'white'
  },
  {
    id: 'silver',
    name: {
      tm: 'Kümüş',
      ru: 'Серебристый',
      en: 'Silver'
    },
    hex: '#C0C0C0',
    category: 'silver'
  },
  {
    id: 'beige',
    name: {
      tm: 'Bej',
      ru: 'Бежевый',
      en: 'Beige'
    },
    hex: '#F5F5DC',
    category: 'white'
  },
  {
    id: 'bronze',
    name: {
      tm: 'Bürünç',
      ru: 'Бронзовый',
      en: 'Bronze'
    },
    hex: '#CD7F32',
    category: 'brown'
  },
  {
    id: 'gold',
    name: {
      tm: 'Altyn',
      ru: 'Золотой',
      en: 'Gold'
    },
    hex: '#FFD700',
    category: 'yellow'
  },
  {
    id: 'metallic',
    name: {
      tm: 'Metallik',
      ru: 'Металлик',
      en: 'Metallic'
    },
    hex: '#A9A9A9',
    category: 'gray'
  },

  // Gara we goýy reňkler
  {
    id: 'black',
    name: {
      tm: 'Gara',
      ru: 'Черный',
      en: 'Black'
    },
    hex: '#000000',
    category: 'black'
  },
  {
    id: 'dark_blue',
    name: {
      tm: 'Täze mawy',
      ru: 'Темно синий',
      en: 'Dark Blue'
    },
    hex: '#00008B',
    category: 'blue'
  },
  {
    id: 'dark_gray',
    name: {
      tm: 'Goýy çal',
      ru: 'Темно серый',
      en: 'Dark Gray'
    },
    hex: '#404040',
    category: 'gray'
  },
  {
    id: 'wet_asphalt',
    name: {
      tm: 'Ýyggyl asfalt',
      ru: 'Мокрый асфальт',
      en: 'Wet Asphalt'
    },
    hex: '#2C3E50',
    category: 'gray'
  },
  {
    id: 'burgundy',
    name: {
      tm: 'Burgundy',
      ru: 'Бордовый',
      en: 'Burgundy'
    },
    hex: '#800020',
    category: 'red'
  },
  {
    id: 'cherry',
    name: {
      tm: 'Alýa',
      ru: 'Вишневый',
      en: 'Cherry'
    },
    hex: '#8B0000',
    category: 'red'
  },

  // Gyzyl reňkler
  {
    id: 'red',
    name: {
      tm: 'Gyzyl',
      ru: 'Красный',
      en: 'Red'
    },
    hex: '#FF0000',
    category: 'red'
  },
  {
    id: 'orange',
    name: {
      tm: 'Mämişi',
      ru: 'Оранжевый',
      en: 'Orange'
    },
    hex: '#FFA500',
    category: 'orange'
  },

  // Mawy we gök reňkler
  {
    id: 'blue',
    name: {
      tm: 'Gök',
      ru: 'Синий',
      en: 'Blue'
    },
    hex: '#0000FF',
    category: 'blue'
  },
  {
    id: 'bright_blue',
    name: {
      tm: 'Açyk gök',
      ru: 'Ярко синий',
      en: 'Bright Blue'
    },
    hex: '#1E90FF',
    category: 'blue'
  },
  {
    id: 'light_blue',
    name: {
      tm: 'Gökçe',
      ru: 'Голубой',
      en: 'Light Blue'
    },
    hex: '#87CEEB',
    category: 'blue'
  },

  // Ýaşyl reňkler
  {
    id: 'green',
    name: {
      tm: 'Ýaşyl',
      ru: 'Зеленый',
      en: 'Green'
    },
    hex: '#008000',
    category: 'green'
  },

  // Sary reňkler
  {
    id: 'yellow',
    name: {
      tm: 'Sary',
      ru: 'Желтый',
      en: 'Yellow'
    },
    hex: '#FFFF00',
    category: 'yellow'
  },

  // Goňur reňkler
  {
    id: 'brown',
    name: {
      tm: 'Goňur',
      ru: 'Коричневый',
      en: 'Brown'
    },
    hex: '#8B4513',
    category: 'brown'
  },

  // Çal reňkler
  {
    id: 'gray',
    name: {
      tm: 'Çal',
      ru: 'Серый',
      en: 'Gray'
    },
    hex: '#808080',
    category: 'gray'
  }
];

// Default selection placeholder
export const defaultColor: CarColor = {
  id: 'select',
  name: {
    tm: 'Reňk saýlaň',
    ru: 'Выберите цвет',
    en: 'Select Color'
  },
  hex: '',
  category: 'other'
};

// Color category groups
export const colorCategories = [
  { id: 'white', label: { tm: 'Ak reňkler', ru: 'Белые цвета', en: 'White Colors' } },
  { id: 'black', label: { tm: 'Gara reňkler', ru: 'Черные цвета', en: 'Black Colors' } },
  { id: 'gray', label: { tm: 'Çal reňkler', ru: 'Серые цвета', en: 'Gray Colors' } },
  { id: 'red', label: { tm: 'Gyzyl reňkler', ru: 'Красные цвета', en: 'Red Colors' } },
  { id: 'blue', label: { tm: 'Gök reňkler', ru: 'Синие цвета', en: 'Blue Colors' } },
  { id: 'green', label: { tm: 'Ýaşyl reňkler', ru: 'Зеленые цвета', en: 'Green Colors' } },
  { id: 'yellow', label: { tm: 'Sary reňkler', ru: 'Желтые цвета', en: 'Yellow Colors' } },
  { id: 'orange', label: { tm: 'Mämişi reňkler', ru: 'Оранжевые цвета', en: 'Orange Colors' } },
  { id: 'brown', label: { tm: 'Goňur reňkler', ru: 'Коричневые цвета', en: 'Brown Colors' } },
  { id: 'other', label: { tm: 'Beýleki reňkler', ru: 'Другие цвета', en: 'Other Colors' } }
];

// Kömekçi funksiýalar
export const colorHelpers = {
  // Berlen dilde reňk adyny almak
  getName: (color: CarColor | null, lang: string = 'tm'): string => {
    if (!color) return '';
    return color.name[lang as keyof typeof color.name] || color.name.tm;
  },

  // ID bilen reňk tapmak
  findById: (id: string): CarColor | null => {
    return carColors.find(c => c.id === id) || null;
  },

  // Kategoriýa boýunça reňkleri almak
  getByCategory: (category: string): CarColor[] => {
    return carColors.filter(c => c.category === category);
  },

  // Gözleg
  search: (query: string, lang: string = 'tm'): CarColor[] => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    return carColors.filter(color => {
      const name = (color.name[lang as keyof typeof color.name] || color.name.tm).toLowerCase();
      return name.includes(q);
    });
  },

  // Kategoriýalar bilen gruppirlenen reňkler
  getGrouped: (lang: string = 'tm'): { category: string; label: string; colors: CarColor[] }[] => {
    return colorCategories.map(cat => ({
      category: cat.id,
      label: cat.label[lang as keyof typeof cat.label] || cat.label.tm,
      colors: carColors.filter(c => c.category === cat.id)
    })).filter(group => group.colors.length > 0);
  }
};