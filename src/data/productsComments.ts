export interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: {
    tm: string;
    ru: string;
    en: string;
  };
  date: Date;
  likes: number;
  isLiked: boolean;
  replies: Comment[];
  isEdited: boolean;
}

export interface CommentInput {
  content: string;
  author?: string;
  parentId?: string;
}

export const commentLabels = {
  title: {
    tm: 'Teswirler',
    ru: 'Комментарии',
    en: 'Comments'
  },
  new_comment: {
    tm: 'Täze teswir',
    ru: 'Новый комментарий',
    en: 'New Comment'
  },
  placeholder: {
    tm: 'Teswiriňizi ýazyň...',
    ru: 'Напишите ваш комментарий...',
    en: 'Write your comment...'
  },
  send: {
    tm: 'Iber',
    ru: 'Отправить',
    en: 'Send'
  },
  no_comments: {
    tm: 'Hiç teswir ýok',
    ru: 'Нет комментариев',
    en: 'No comments yet'
  },
  login_to_comment: {
    tm: 'Teswir ýazmak üçin ulgama giriň',
    ru: 'Войдите, чтобы оставить комментарий',
    en: 'Login to leave a comment'
  },
  reply: {
    tm: 'Jogap ber',
    ru: 'Ответить',
    en: 'Reply'
  },
  edit: {
    tm: 'Üýtget',
    ru: 'Редактировать',
    en: 'Edit'
  },
  delete: {
    tm: 'Poz',
    ru: 'Удалить',
    en: 'Delete'
  },
  like: {
    tm: 'Haladyň',
    ru: 'Нравится',
    en: 'Like'
  },
  unlike: {
    tm: 'Haladyň däl',
    ru: 'Не нравится',
    en: 'Unlike'
  },
  cancel: {
    tm: 'Ýatyryp',
    ru: 'Отмена',
    en: 'Cancel'
  },
  save: {
    tm: 'Ýatda sakla',
    ru: 'Сохранить',
    en: 'Save'
  },
  reply_placeholder: {
    tm: 'Jogabyňyzy ýazyň...',
    ru: 'Напишите ваш ответ...',
    en: 'Write your reply...'
  },
  comments_count: {
    tm: 'teswir',
    ru: 'комментариев',
    en: 'comments'
  },
  show_more: {
    tm: 'Köpräk görkez',
    ru: 'Показать больше',
    en: 'Show more'
  },
  show_less: {
    tm: 'Azrak görkez',
    ru: 'Показать меньше',
    en: 'Show less'
  },
  edited: {
    tm: 'üýtgedildi',
    ru: 'отредактировано',
    en: 'edited'
  }
};

export type Commentmey = keyof typeof commentLabels;

export const getCommentLabel = (key: Commentmey, lang: string = 'tm'): string => {
  const label = commentLabels[key];
  if (!label) return key;
  return label[lang as keyof typeof label] || label.tm;
};

// Sample comments data
export const sampleComments: Comment[] = [
  {
    id: '1',
    author: 'Bagtyyar',
    avatar: 'https://i.pravatar.cc/150?img=1',
    content: {
      tm: 'Bu kapresor hakyndan-da işleýärmi? Toyota Sienna 2021 üçin oturýarmy?',
      ru: 'Этот компрессор действительно работает? Подходит для Toyota Sienna 2021?',
      en: 'Does this compressor really work? Does it fit Toyota Sienna 2021?'
    },
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 3,
    isLiked: false,
    replies: [
      {
        id: '1-1',
        author: 'Satyjy',
        avatar: 'https://i.pravatar.cc/150?img=2',
        content: {
          tm: 'Hawa, işleýär we dogruçyl oturýar. Özümmiň ulagymda barladym.',
          ru: 'Да, работает и подходит правильно. Проверил на своей машине.',
          en: 'Yes, it works and fits perfectly. I tested it on my own car.'
        },
        date: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 2,
        isLiked: false,
        replies: [],
        isEdited: false
      }
    ],
    isEdited: false
  },
  {
    id: '2',
    author: 'Aýgül',
    avatar: 'https://i.pravatar.cc/150?img=3',
    content: {
      tm: 'Nähili kepillik berýärsiňiz?',
      ru: 'Какую гарантию вы даете?',
      en: 'What warranty do you provide?'
    },
    date: new Date(Date.now() - 5 * 60 * 60 * 1000),
    likes: 0,
    isLiked: false,
    replies: [],
    isEdited: false
  }
];

// Kömekçi funksiýalar
export const commentHelpers = {
  getContent: (comment: Comment, lang: string = 'tm'): string => {
    return comment.content[lang as keyof typeof comment.content] || comment.content.tm;
  },

  getRelativeTime: (date: Date, lang: string = 'tm'): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const translations: Record<string, Record<string, string>> = {
      tm: {
        just_now: 'Häzir',
        minutes_ago: 'minut öň',
        hours_ago: 'sag öň',
        days_ago: 'gün öň',
        yesterday: 'Düýn'
      },
      ru: {
        just_now: 'Только что',
        minutes_ago: 'мин назад',
        hours_ago: 'ч назад',
        days_ago: 'дней назад',
        yesterday: 'Вчера'
      },
      en: {
        just_now: 'Just now',
        minutes_ago: 'minutes ago',
        hours_ago: 'hours ago',
        days_ago: 'days ago',
        yesterday: 'Yesterday'
      }
    };

    const t = translations[lang] || translations.tm;

    if (seconds < 60) return t.just_now;
    if (minutes < 60) return `${minutes} ${t.minutes_ago}`;
    if (hours < 24) return `${hours} ${t.hours_ago}`;
    if (days === 0) return t.yesterday;
    return `${days} ${t.days_ago}`;
  },

  countReplies: (comment: Comment): number => {
    let count = comment.replies.length;
    for (const reply of comment.replies) {
      count += commentHelpers.countReplies(reply);
    }
    return count;
  },

  sortByDate: (comments: Comment[], ascending: boolean = false): Comment[] => {
    return [...comments].sort((a, b) => {
      return ascending ? a.date.getTime() - b.date.getTime() : b.date.getTime() - a.date.getTime();
    });
  }
};