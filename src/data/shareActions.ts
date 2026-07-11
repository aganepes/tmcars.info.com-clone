export interface ActionItem {
  id: string;
  label: {
    tr: string;
    ru: string;
    en: string;
  };
  icon: string;
  type: 'favorite' | 'share' | 'report' | 'print';
  action: () => void;
}

export const actionLabels = {
  favorite: {
    tr: 'Saýlananlara goş',
    ru: 'В избранное',
    en: 'Add to Favorites'
  },
  remove_favorite: {
    tr: 'Saýlananlardan çykar',
    ru: 'Убрать из избранного',
    en: 'Remove from Favorites'
  },
  share: {
    tr: 'Paýlaş',
    ru: 'Поделиться',
    en: 'Share'
  },
  share_link: {
    tr: 'Link paýlaş',
    ru: 'Поделиться ссылкой',
    en: 'Share Link'
  },
  share_whatsapp: {
    tr: 'WhatsApp-da paýlaş',
    ru: 'Поделиться в WhatsApp',
    en: 'Share on WhatsApp'
  },
  share_telegram: {
    tr: 'Telegram-da paýlaş',
    ru: 'Поделиться в Telegram',
    en: 'Share on Telegram'
  },
  share_facebook: {
    tr: 'Facebook-da paýlaş',
    ru: 'Поделиться в Facebook',
    en: 'Share on Facebook'
  },
  share_twitter: {
    tr: 'Twitter-de paýlaş',
    ru: 'Поделиться в Twitter',
    en: 'Share on Twitter'
  },
  copy_link: {
    tr: 'Link göçürip al',
    ru: 'Скопировать ссылку',
    en: 'Copy Link'
  },
  link_copied: {
    tr: 'Link göçürildi!',
    ru: 'Ссылка скопирована!',
    en: 'Link Copied!'
  },
  report: {
    tr: 'Arz et',
    ru: 'Пожаловаться',
    en: 'Report'
  },
  print: {
    tr: 'Çap et',
    ru: 'Распечатать',
    en: 'Print'
  }
};

export type ActionKey = keyof typeof actionLabels;

export const getActionLabel = (key: ActionKey, lang: string = 'tr'): string => {
  const label = actionLabels[key];
  if (!label) return key;
  return label[lang as keyof typeof label] || label.tr;
};

export const getShareActions = (lang: string = 'tr'): ActionItem[] => {
  return [
    {
      id: 'share_whatsapp',
      label: {
        tr: actionLabels.share_whatsapp.tr,
        ru: actionLabels.share_whatsapp.ru,
        en: actionLabels.share_whatsapp.en
      },
      icon: '💬',
      type: 'share',
      action: () => window.open('https://wa.me/?text=' + encodeURIComponent(window.location.href), '_blank')
    },
    {
      id: 'share_telegram',
      label: {
        tr: actionLabels.share_telegram.tr,
        ru: actionLabels.share_telegram.ru,
        en: actionLabels.share_telegram.en
      },
      icon: '✈️',
      type: 'share',
      action: () => window.open('https://t.me/share/url?url=' + encodeURIComponent(window.location.href), '_blank')
    },
    {
      id: 'share_facebook',
      label: {
        tr: actionLabels.share_facebook.tr,
        ru: actionLabels.share_facebook.ru,
        en: actionLabels.share_facebook.en
      },
      icon: '📘',
      type: 'share',
      action: () => window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href), '_blank')
    },
    {
      id: 'share_twitter',
      label: {
        tr: actionLabels.share_twitter.tr,
        ru: actionLabels.share_twitter.ru,
        en: actionLabels.share_twitter.en
      },
      icon: '🐦',
      type: 'share',
      action: () => window.open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(window.location.href), '_blank')
    },
    {
      id: 'copy_link',
      label: {
        tr: actionLabels.copy_link.tr,
        ru: actionLabels.copy_link.ru,
        en: actionLabels.copy_link.en
      },
      icon: '📋',
      type: 'share',
      action: () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
          alert(getActionLabel('link_copied', lang));
        });
      }
    }
  ];
};

export const getFavoriteAction = (isFavorite: boolean, lang: string = 'tr'): ActionItem => {
  return {
    id: 'favorite',
    label: {
      tr: isFavorite ? actionLabels.remove_favorite.tr : actionLabels.favorite.tr,
      ru: isFavorite ? actionLabels.remove_favorite.ru : actionLabels.favorite.ru,
      en: isFavorite ? actionLabels.remove_favorite.en : actionLabels.favorite.en
    },
    icon: isFavorite ? '❤️' : '🤍',
    type: 'favorite',
    action: () => {
      // Toggle favorite logic
      console.log('Favorite toggled');
    }
  };
};

export const getReportAction = (lang: string = 'tr'): ActionItem => {
  return {
    id: 'report',
    label: {
      tr: actionLabels.report.tr,
      ru: actionLabels.report.ru,
      en: actionLabels.report.en
    },
    icon: '🚨',
    type: 'report',
    action: () => {
      // Report logic
      console.log('Report clicked');
    }
  };
};

export const getPrintAction = (lang: string = 'tr'): ActionItem => {
  return {
    id: 'print',
    label: {
      tr: actionLabels.print.tr,
      ru: actionLabels.print.ru,
      en: actionLabels.print.en
    },
    icon: '🖨️',
    type: 'print',
    action: () => {
      window.print();
    }
  };
};

export const getAllActions = (isFavorite: boolean, lang: string = 'tr'): ActionItem[] => {
  return [
    getFavoriteAction(isFavorite, lang),
    ...getShareActions(lang),
    getReportAction(lang),
    getPrintAction(lang)
  ];
};