export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  lang?: string;
}

export interface PaginationResult {
  startItem: number;
  endItem: number;
  pages: (number | string)[];
  hasPrevious: boolean;
  hasNext: boolean;
  previousPage: number | null;
  nextPage: number | null;
}

export const paginationHelpers = {
  // Pagination info
  getPaginationInfo: (props: PaginationProps): PaginationResult => {
    const { currentPage, totalPages, totalItems, itemsPerPage } = props;

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    // Generate page numbers with ellipsis
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return {
      startItem,
      endItem,
      pages,
      hasPrevious: currentPage > 1,
      hasNext: currentPage < totalPages,
      previousPage: currentPage > 1 ? currentPage - 1 : null,
      nextPage: currentPage < totalPages ? currentPage + 1 : null
    };
  },

  // Get translation for pagination
  getTranslation: (key: string, lang: string = 'tr'): string => {
    const translations: Record<string, Record<string, string>> = {
      tr: {
        previous: 'Öňki',
        next: 'Indiki',
        page: 'Sahypa',
        of: 'dan',
        first: 'Ilkinji',
        last: 'Soňky',
        showing: 'Görkezilýär',
        to: '-',
        results: 'netije',
        go_to_page: 'Sahypa git',
        items_per_page: 'Sahypada görkez'
      },
      ru: {
        previous: 'Предыдущая',
        next: 'Следующая',
        page: 'Страница',
        of: 'из',
        first: 'Первая',
        last: 'Последняя',
        showing: 'Показано',
        to: '-',
        results: 'результатов',
        go_to_page: 'Перейти на страницу',
        items_per_page: 'Показать на странице'
      },
      en: {
        previous: 'Previous',
        next: 'Next',
        page: 'Page',
        of: 'of',
        first: 'First',
        last: 'Last',
        showing: 'Showing',
        to: '-',
        results: 'results',
        go_to_page: 'Go to page',
        items_per_page: 'Items per page'
      }
    };

    return translations[lang]?.[key] || translations.tr[key] || key;
  },

  // Generate page numbers for dropdown
  getPageOptions: (totalPages: number): { value: number; label: string }[] => {
    const options: { value: number; label: string }[] = [];
    for (let i = 1; i <= totalPages; i++) {
      options.push({ value: i, label: `${i}` });
    }
    return options;
  },

  // Get items per page options
  getItemsPerPageOptions: (lang: string = 'tr'): { value: number; label: string }[] => {
    const options = [10, 20, 50, 100];
    const label = paginationHelpers.getTranslation('items_per_page', lang);
    return options.map(value => ({
      value,
      label: `${value} ${label}`
    }));
  }
};