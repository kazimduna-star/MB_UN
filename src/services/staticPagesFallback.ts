import { Anime, VipWatchStats, WatchHistoryItem } from '../types';

const STATIC_STORE_KEY = 'mb_universe_static_store_v1';
const STATIC_SESSION_KEY = 'mb_universe_static_session_v1';
const FALLBACK_POSTER = './fallback-poster.svg';

export const CURATED_ANIME: Anime[] = [
  {
    id: 'mushoku3',
    title: 'Реинкарнация безработного: История о приключениях в другом мире 3',
    titleRomaji: 'Mushoku Tensei III: Isekai Ittara Honki Dasu',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx178789-hNXjKFzUq7mk.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/178789-9nHWmoRLlcLu.jpg',
    rating: 8.7,
    viewsCount: '14 200',
    year: 2026,
    status: 'Онгоинг',
    type: 'ТВ Сериал',
    season: 3,
    genres: ['Фэнтези', 'Приключения', 'Драма', 'Исекай'],
    description:
      'Новая долгожданная глава путешествия Рудеуса Грейрата. Впереди — опаснейшие экспедиции, столкновения с древними божествами и судьбоносный выбор во имя спасения семьи.',
    studio: 'Studio Bind',
    episodesCount: 14,
    currentEpisodes: 14,
    shikimoriId: '59193',
    isOngoing: true,
    popularity: 100,
  },
  {
    id: 'jojo-sbr',
    title: 'Невероятное приключение ДжоДжо: Гонка «Стальной шар»',
    titleRomaji: 'JoJo no Kimyou na Bouken: Steel Ball Run',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx190327-riJNCFL7w9y4.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/190327-bXr8tFZUdxOw.jpg',
    rating: 9.0,
    viewsCount: '24 055',
    year: 2026,
    status: 'Онгоинг',
    type: 'ТВ Сериал',
    season: 7,
    genres: ['Экшен', 'Приключения', 'Сверхъестественное'],
    description:
      '1890 год. Легендарная трансамериканская конная гонка «Стальной шар» от Сан-Диего до Нью-Йорка с призовым фондом 50 миллионов долларов.',
    studio: 'David Production',
    episodesCount: 12,
    currentEpisodes: 1,
    shikimoriId: '61469',
    isOngoing: true,
    popularity: 99,
  },
  {
    id: 'bleach-sennen',
    title: 'Блич: Тысячелетняя кровавая война — Конфликт',
    titleRomaji: 'Bleach: Sennen Kessen-hen - Soukoku-tan',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx169755-Rqb7MjnzdTc6.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/169755-hCWjp9ajjMYV.jpg',
    rating: 9.0,
    viewsCount: '41 587',
    year: 2024,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 3,
    genres: ['Экшен', 'Сёнен', 'Сверхъестественное'],
    description:
      'Решающая фаза столкновения Общества Душ с армией Квинси во главе с Яхве. Ичиго Куросаки обретает истинную форму занпакто.',
    studio: 'Studio Pierrot',
    episodesCount: 14,
    currentEpisodes: 14,
    shikimoriId: '56784',
    isOngoing: false,
    popularity: 99,
  },
  {
    id: 'grandblue3',
    title: 'Необъятный океан 3',
    titleRomaji: 'Grand Blue Season 3',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx199111-gBSuBG61ElcW.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/199111-Z8y9awn2Zb6v.jpg',
    rating: 8.9,
    viewsCount: '98 420',
    year: 2026,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 3,
    genres: ['Комедия', 'Повседневность'],
    description:
      'Продолжение невероятных студенческих приключений Иори и его друзей в клубе дайвинга Peek-a-Boo.',
    studio: 'Zero-G',
    episodesCount: 12,
    currentEpisodes: 12,
    shikimoriId: '62542',
    isOngoing: false,
    popularity: 100,
  },
  {
    id: 'naruto-shippuden',
    title: 'Наруто: Ураганные хроники',
    titleRomaji: 'Naruto: Shippuuden',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1735-kGfVm0YqCPcu.png',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/1735.jpg',
    rating: 8.8,
    viewsCount: '215 400',
    year: 2007,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 2,
    genres: ['Экшен', 'Приключения', 'Сёнен'],
    description:
      'Спустя два с половиной года тренировок с Дзирайей Наруто Удзумаки возвращается в Коноху, чтобы спасти Саскэ и защитить деревню от Акацуки.',
    studio: 'Studio Pierrot',
    episodesCount: 500,
    currentEpisodes: 500,
    shikimoriId: '1735',
    isOngoing: false,
    popularity: 100,
  },
  {
    id: 'frieren',
    title: 'Провожающая в последний путь Фрирен',
    titleRomaji: 'Sousou no Frieren',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587-qQTzQnEJJ3oB.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/154587-ivXNJ23SM1xB.jpg',
    rating: 9.3,
    viewsCount: '70 931',
    year: 2023,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Фэнтези', 'Приключения', 'Драма'],
    description:
      'Эльфийская волшебница Фрирен после победы над Владыкой Демонов отправляется в новое путешествие, чтобы понять природу человеческих чувств.',
    studio: 'Madhouse',
    episodesCount: 28,
    currentEpisodes: 28,
    shikimoriId: '52991',
    isOngoing: false,
    popularity: 99,
  },
  {
    id: 'rezero',
    title: 'Re:Zero. Жизнь с нуля в альтернативном мире',
    titleRomaji: 'Re:Zero kara Hajimeru Isekai Seikatsu',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21355-wRVUrGxpvIQQ.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/21355-f9SjOfEJMk5P.jpg',
    rating: 9.1,
    viewsCount: '54 911',
    year: 2016,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Драма', 'Фэнтези', 'Триллер', 'Психологическое'],
    description:
      'Субару Нацуки попадает в фэнтезийный мир и обнаруживает способность возвращаться во времени назад в момент своей гибели.',
    studio: 'White Fox',
    episodesCount: 25,
    currentEpisodes: 25,
    shikimoriId: '31240',
    isOngoing: false,
    popularity: 97,
  },
  {
    id: 'onepiece',
    title: 'Ван-Пис',
    titleRomaji: 'One Piece',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21-ELSYx3yMPcKM.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/21-wf37VakJmZqs.jpg',
    rating: 8.7,
    viewsCount: '48 460',
    year: 1999,
    status: 'Онгоинг',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Приключения', 'Комедия', 'Экшен', 'Сёнен'],
    description:
      'Монки Д. Луффи и его команда Пиратов Соломенной Шляпы бороздят Гранд Лайн в поисках легендарного сокровища «Ван-Пис».',
    studio: 'Toei Animation',
    episodesCount: 1125,
    currentEpisodes: 1122,
    shikimoriId: '21',
    isOngoing: true,
    popularity: 99,
  },
  {
    id: 'supermarket',
    title: 'История о перекуре за супермаркетом',
    titleRomaji: 'Super no Ura de Yani Suu Futari',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx196187-0dgFi2CPp3xn.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/196187-Z9dV6uotmKjM.jpg',
    rating: 8.3,
    viewsCount: '15 839',
    year: 2026,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Повседневность', 'Комедия', 'Романтика'],
    description:
      'Уставший офисный служащий Сасаки находит утешение в общении с загадочной девушкой Таямой позади круглосуточного супермаркета.',
    studio: 'Asahi Production',
    episodesCount: 12,
    currentEpisodes: 12,
    shikimoriId: '62076',
    isOngoing: false,
    popularity: 92,
  },
  {
    id: 'deathnote',
    title: 'Тетрадь смерти',
    titleRomaji: 'Death Note',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1535-kUgkcrfOrkUM.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/1535.jpg',
    rating: 8.6,
    viewsCount: '177 211',
    year: 2006,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Психологическое', 'Сверхъестественное', 'Триллер'],
    description:
      'Гениальный старшеклассник Лайт Ягами находит тетрадь бога смерти Рюка, позволяющую вершить судьбы одним росчерком пера.',
    studio: 'Madhouse',
    episodesCount: 37,
    currentEpisodes: 37,
    shikimoriId: '1535',
    isOngoing: false,
    popularity: 100,
  },
  {
    id: 'aot',
    title: 'Атака титанов',
    titleRomaji: 'Shingeki no Kyojin',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-buvcRTBx4NSm.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/16498-8jpFCOcDmneX.jpg',
    rating: 8.6,
    viewsCount: '162 559',
    year: 2013,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Экшен', 'Драма', 'Фэнтези', 'Военное'],
    description:
      'Человечество укрылось за огромными каменными стенами от титанов. Когда стена пробита, Эрен Йегер клянется стереть всех гигантов с лица земли.',
    studio: 'Wit Studio',
    episodesCount: 25,
    currentEpisodes: 25,
    shikimoriId: '16498',
    isOngoing: false,
    popularity: 100,
  },
  {
    id: 'jujutsu',
    title: 'Магическая битва',
    titleRomaji: 'Jujutsu Kaisen',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/113415-jQBSkxWAAk83.jpg',
    rating: 8.6,
    viewsCount: '121 109',
    year: 2020,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Экшен', 'Сверхъестественное', 'Сёнен'],
    description:
      'Юдзи Итадори проглатывает палец Короля Проклятий Сукуны и поступает в Токийский магический колледж, чтобы защищать мир от тьмы.',
    studio: 'MAPPA',
    episodesCount: 24,
    currentEpisodes: 24,
    shikimoriId: '40748',
    isOngoing: false,
    popularity: 98,
  },
  {
    id: 'dandadan',
    title: 'Дандадан',
    titleRomaji: 'Dandadan',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx171018-60q1B6GK2Ghb.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/171018-SpwPNAduszXl.jpg',
    rating: 8.7,
    viewsCount: '64 890',
    year: 2024,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Комедия', 'Сверхъестественное', 'Экшен', 'Романтика'],
    description:
      'Момо Аясэ верит в духов, а Окарун — в пришельцев. Невероятная встреча с обоими переворачивает их жизни с ног на голову!',
    studio: 'Science SARU',
    episodesCount: 12,
    currentEpisodes: 12,
    shikimoriId: '57334',
    isOngoing: false,
    popularity: 97,
  },
  {
    id: 'sololeveling',
    title: 'Поднятие уровня в одиночку',
    titleRomaji: 'Ore dake Level Up na Ken',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-37yfQA3ym8PA.jpg',
    rating: 8.5,
    viewsCount: '89 200',
    year: 2024,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Экшен', 'Фэнтези', 'Приключения'],
    description:
      'Сон Джин-у, самый слабый охотник E-ранга, получает уникальную способность бесконечно повышать свой уровень силы.',
    studio: 'A-1 Pictures',
    episodesCount: 12,
    currentEpisodes: 12,
    shikimoriId: '52299',
    isOngoing: false,
    popularity: 95,
  },
  {
    id: 'slime',
    title: 'О моём перерождении в слизь',
    titleRomaji: 'Tensei shitara Slime Datta Ken',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101280-tDxCVJm714nt.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/101280-9t7J3774n955.jpg',
    rating: 8.4,
    viewsCount: '42 190',
    year: 2018,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Фэнтези', 'Комедия', 'Приключения'],
    description:
      'Обычный служащий перерождается в другом мире в виде слизи Римуру Темпеста и начинает строить страну монстров.',
    studio: '8bit',
    episodesCount: 24,
    currentEpisodes: 24,
    shikimoriId: '37430',
    isOngoing: false,
    popularity: 94,
  },
  {
    id: 'chainsawman',
    title: 'Человек-бензопила',
    titleRomaji: 'Chainsaw Man',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127230-DdP4vAdssLoz.png',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/127230-o8IRwCGVr9KW.jpg',
    rating: 8.7,
    viewsCount: '115 400',
    year: 2022,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Экшен', 'Сверхъестественное', 'Сёнен'],
    description:
      'Дэндзи — бедный парень, ставший гибридом Человека-бензопилы на службе Бюро общественной безопасности.',
    studio: 'MAPPA',
    episodesCount: 12,
    currentEpisodes: 12,
    shikimoriId: '44511',
    isOngoing: false,
    popularity: 99,
  },
  {
    id: 'demonslayer',
    title: 'Клинок, рассекающий демонов',
    titleRomaji: 'Kimetsu no Yaiba',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101922-WBsBl0ClmgYL.jpg',
    backdrop: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/101922-33MtJGsUSxga.jpg',
    rating: 8.8,
    viewsCount: '142 800',
    year: 2019,
    status: 'Вышел',
    type: 'ТВ Сериал',
    season: 1,
    genres: ['Экшен', 'Сверхъестественное', 'Сёнен'],
    description:
      'Тандзиро Камадо становится истребителем демонов, чтобы отомстить за гибель семьи и вернуть человеческий облик сестре Нэдзуко.',
    studio: 'ufotable',
    episodesCount: 26,
    currentEpisodes: 26,
    shikimoriId: '38000',
    isOngoing: false,
    popularity: 99,
  },
];

interface StaticAccountData {
  user: any;
  vip?: { plan: 'trial7' | '30days'; activatedAt: string; expiresAt: string };
  trialUsed?: boolean;
  favorites: Anime[];
  history: WatchHistoryItem[];
  stats: {
    totalSeconds: number;
    watchedEpisodes: string[];
    recentEvents: { title: string; episode: number; seconds: number; timestamp: string }[];
  };
}

function readStaticStore(): Record<string, StaticAccountData> {
  try {
    const raw = localStorage.getItem(STATIC_STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStaticStore(store: Record<string, StaticAccountData>) {
  try {
    localStorage.setItem(STATIC_STORE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

function getActiveAccountKey(): string | null {
  try {
    return localStorage.getItem(STATIC_SESSION_KEY);
  } catch {
    return null;
  }
}

function setActiveAccountKey(key: string | null) {
  try {
    if (key) localStorage.setItem(STATIC_SESSION_KEY, key);
    else localStorage.removeItem(STATIC_SESSION_KEY);
  } catch {
    // ignore
  }
}

function formatDurationRu(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h} ч ${m} мин`;
  if (m > 0) return `${m} мин ${rem} сек`;
  return `${rem} сек`;
}

function formatStats(acc: StaticAccountData): VipWatchStats {
  const uniqueAnime = new Set(acc.stats.watchedEpisodes.map((t) => t.split(':ep:')[0]));
  return {
    episodesWatched: acc.stats.watchedEpisodes.length,
    totalSeconds: acc.stats.totalSeconds,
    totalHours: (acc.stats.totalSeconds / 3600).toFixed(1),
    formattedDuration: formatDurationRu(acc.stats.totalSeconds),
    uniqueTitles: uniqueAnime.size,
    recentEvents: acc.stats.recentEvents.slice(0, 15),
  };
}

function enrichStaticUser(acc: StaticAccountData) {
  const vip = acc.vip;
  const now = Date.now();
  const active = vip && Date.parse(vip.expiresAt) > now ? vip : undefined;
  const remainingDays = active ? Math.max(1, Math.ceil((Date.parse(active.expiresAt) - now) / 86400000)) : 0;
  return {
    ...acc.user,
    isPremium: Boolean(active),
    premiumPlan: active?.plan,
    premiumActivatedAt: active?.activatedAt || null,
    premiumExpiresAt: active?.expiresAt || null,
    remainingDays,
    trialUsed: Boolean(acc.trialUsed),
  };
}

const GENRE_RU_TO_EN: Record<string, string> = {
  Экшен: 'Action',
  Приключения: 'Adventure',
  Комедия: 'Comedy',
  Драма: 'Drama',
  Фэнтези: 'Fantasy',
  Романтика: 'Romance',
  Фантастика: 'Sci-Fi',
  Повседневность: 'Slice of Life',
  Сверхъестественное: 'Supernatural',
  Психологическое: 'Psychological',
  Триллер: 'Thriller',
};

const GENRE_EN_TO_RU: Record<string, string> = Object.fromEntries(
  Object.entries(GENRE_RU_TO_EN).map(([ru, en]) => [en, ru])
);

const anilistMemCache: Record<string, Anime[]> = {};

async function fetchPublicAnimeList(opts: {
  page?: number;
  perPage?: number;
  search?: string;
  sort?: string;
  status?: string;
  genre?: string;
}): Promise<Anime[]> {
  const cacheKey = JSON.stringify(opts);
  if (anilistMemCache[cacheKey]) return anilistMemCache[cacheKey];

  const gql = `
    query ($page: Int, $perPage: Int, $search: String, $sort: [MediaSort], $status: MediaStatus, $genre: String) {
      Page(page: $page, perPage: $perPage) {
        media(search: $search, type: ANIME, sort: $sort, status: $status, genre: $genre, isAdult: false) {
          id
          idMal
          title { romaji english native }
          coverImage { extraLarge large }
          bannerImage
          averageScore
          seasonYear
          episodes
          status
          format
          genres
          description(asHtml: false)
          studios(isMain: true) { nodes { name } }
        }
      }
    }
  `;

  try {
    const res = await (nativeFetchRef || window.fetch)('https://graphql.anilist.co', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        query: gql,
        variables: {
          page: opts.page || 1,
          perPage: opts.perPage || 30,
          search: opts.search || undefined,
          sort: [opts.sort || 'POPULARITY_DESC'],
          status: opts.status || undefined,
          genre: opts.genre || undefined,
        },
      }),
    });
    if (!res.ok) return [];
    const json = await res.json();
    const media = json?.data?.Page?.media || [];
    const mapped: Anime[] = media
      .filter((m: any) => Boolean(m.idMal))
      .map((m: any) => ({
        id: `shiki_${m.idMal}`,
        title: m.title?.english || m.title?.romaji || m.title?.native || 'Аниме',
        titleRomaji: m.title?.romaji || '',
        poster: m.coverImage?.extraLarge || m.coverImage?.large || FALLBACK_POSTER,
        backdrop: m.bannerImage || m.coverImage?.extraLarge || '',
        rating: m.averageScore ? Number((m.averageScore / 10).toFixed(1)) : 8.0,
        year: m.seasonYear || 2024,
        status: m.status === 'RELEASING' ? 'Онгоинг' : m.status === 'NOT_YET_RELEASED' ? 'Анонс' : 'Вышел',
        type: m.format === 'MOVIE' ? 'Фильм' : m.format === 'OVA' ? 'OVA' : 'ТВ Сериал',
        genres: (m.genres || []).slice(0, 4).map((g: string) => GENRE_EN_TO_RU[g] || g),
        description:
          (m.description || '').replace(/<[^>]+>/g, '').slice(0, 360) ||
          'Смотрите онлайн в HD качестве со всеми озвучками.',
        studio: m.studios?.nodes?.[0]?.name || 'Studio',
        episodesCount: m.episodes || 12,
        currentEpisodes: m.episodes || 12,
        shikimoriId: String(m.idMal),
        isOngoing: m.status === 'RELEASING',
        popularity: Math.min(99, Math.max(70, Number(m.averageScore) || 78)),
      }));
    anilistMemCache[cacheKey] = mapped;
    return mapped;
  } catch {
    return [];
  }
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function jsonResponse(payload: any, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

let nativeFetchRef: typeof window.fetch | null = null;

async function handleStaticApi(urlStr: string, init?: RequestInit): Promise<Response> {
  const url = new URL(urlStr, window.location.origin);
  const path = url.pathname.replace(/^.*(?=\/api\/)/, '');
  const method = (init?.method || 'GET').toUpperCase();

  let body: any = {};
  if (typeof init?.body === 'string') {
    try {
      body = JSON.parse(init.body);
    } catch {
      body = {};
    }
  }

  // 1. Home feed (6 large rows)
  if (path === '/api/anime/home-feed') {
    const [p1, p2, topRes, ongoingRes] = await Promise.all([
      fetchPublicAnimeList({ page: 1 + Math.floor(Math.random() * 4), perPage: 35, sort: 'POPULARITY_DESC' }),
      fetchPublicAnimeList({ page: 5 + Math.floor(Math.random() * 8), perPage: 35, sort: 'POPULARITY_DESC' }),
      fetchPublicAnimeList({ page: 1 + Math.floor(Math.random() * 6), perPage: 35, sort: 'SCORE_DESC' }),
      fetchPublicAnimeList({ page: 1, perPage: 30, sort: 'POPULARITY_DESC', status: 'RELEASING' }),
    ]);

    const used = new Set<string>();
    const takeUnique = (pool: Anime[], count: number): Anime[] => {
      const res: Anime[] = [];
      for (const a of pool) {
        const k = String(a.shikimoriId || a.id);
        if (used.has(k)) continue;
        used.add(k);
        res.push(a);
        if (res.length >= count) break;
      }
      return res;
    };

    const allRemote = shuffle([...p1, ...p2, ...topRes, ...ongoingRes]);
    const localShuffled = shuffle(CURATED_ANIME);

    const featured = takeUnique(localShuffled, 6);
    const row1 = takeUnique([...shuffle(ongoingRes), ...localShuffled.filter((a) => a.isOngoing), ...allRemote], 22);
    const row2 = takeUnique([...shuffle(p1), ...localShuffled, ...allRemote], 22);
    const row3 = takeUnique([...shuffle(topRes), ...localShuffled, ...allRemote], 22);
    const row4 = takeUnique(
      [
        ...allRemote.filter((a) => a.genres?.some((g) => /Экшен|Фэнтези|Приключения/i.test(g))),
        ...allRemote,
        ...localShuffled,
      ],
      22
    );
    const row5 = takeUnique(
      [
        ...allRemote.filter((a) => a.genres?.some((g) => /Драма|Романтика|Комедия|Триллер/i.test(g))),
        ...allRemote,
        ...localShuffled,
      ],
      22
    );
    const row6 = takeUnique([...shuffle(p2), ...allRemote, ...localShuffled], 24);

    return jsonResponse({ featured, row1, row2, row3, row4, row5, row6 });
  }

  // 2. Catalog
  if (path === '/api/anime/catalog') {
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(50, Math.max(10, parseInt(url.searchParams.get('limit') || '30', 10) || 30));
    const search = (url.searchParams.get('search') || '').trim();
    const status = url.searchParams.get('status') || 'Все';
    const genre = url.searchParams.get('genre') || 'Все';
    const sortBy = url.searchParams.get('sortBy') || 'popularity';
    const category = url.searchParams.get('category') || 'all';

    const aniStatus = status === 'Онгоинг' || category === 'ongoing' ? 'RELEASING' : status === 'Вышел' ? 'FINISHED' : undefined;
    const aniSort = sortBy === 'rating' || category === 'season' ? 'SCORE_DESC' : sortBy === 'year' ? 'START_DATE_DESC' : 'POPULARITY_DESC';
    const aniGenre = genre !== 'Все' ? GENRE_RU_TO_EN[genre] : undefined;

    const remote = await fetchPublicAnimeList({
      page,
      perPage: limit,
      search: search || undefined,
      sort: aniSort,
      status: aniStatus,
      genre: aniGenre,
    });

    let combined = remote;
    if (page === 1 && !search && genre === 'Все' && status === 'Все' && category === 'all') {
      const seen = new Set(CURATED_ANIME.map((a) => String(a.shikimoriId)));
      combined = [...CURATED_ANIME, ...remote.filter((a) => !seen.has(String(a.shikimoriId)))];
    } else if (remote.length === 0) {
      combined = CURATED_ANIME.filter((a) => {
        if (search) {
          const q = search.toLowerCase();
          if (!a.title.toLowerCase().includes(q) && !(a.titleRomaji || '').toLowerCase().includes(q)) return false;
        }
        if (status !== 'Все' && a.status !== status) return false;
        if (genre !== 'Все' && !a.genres.includes(genre)) return false;
        return true;
      });
    }

    return jsonResponse({
      total: 15000,
      page,
      limit,
      hasMore: remote.length >= Math.min(limit, 12),
      animes: combined,
    });
  }

  // 3. External search
  if (path === '/api/anime/external-search') {
    const q = (url.searchParams.get('q') || '').trim();
    if (!q) return jsonResponse({ animes: [] });
    const remote = await fetchPublicAnimeList({ search: q, perPage: 15 });
    const localMatches = CURATED_ANIME.filter(
      (a) => a.title.toLowerCase().includes(q.toLowerCase()) || (a.titleRomaji || '').toLowerCase().includes(q.toLowerCase())
    );
    const seen = new Set(localMatches.map((a) => a.shikimoriId));
    return jsonResponse({
      animes: [...localMatches, ...remote.filter((a) => !seen.has(a.shikimoriId))],
    });
  }

  // 4. Schedule
  if (path === '/api/anime-schedule') {
    const schedule = [
      { id: 's1', dayOfWeek: 1, dayName: 'Понедельник', time: '19:30', title: 'Блич: Тысячелетняя кровавая война — Конфликт', episodeNumber: 14, animeId: 'bleach-sennen', poster: CURATED_ANIME[2].poster, status: 'Вышел' },
      { id: 's2', dayOfWeek: 2, dayName: 'Вторник', time: '18:00', title: 'О моём перерождении в слизь', episodeNumber: 24, animeId: 'slime', poster: CURATED_ANIME[14].poster, status: 'Вышел' },
      { id: 's3', dayOfWeek: 3, dayName: 'Среда', time: '20:00', title: 'Дандадан', episodeNumber: 12, animeId: 'dandadan', poster: CURATED_ANIME[12].poster, status: 'Вышел' },
      { id: 's4', dayOfWeek: 5, dayName: 'Пятница', time: '21:30', title: 'Магическая битва', episodeNumber: 24, animeId: 'jujutsu', poster: CURATED_ANIME[11].poster, status: 'Вышел' },
      { id: 's5', dayOfWeek: 7, dayName: 'Воскресенье', time: '09:30', title: 'Ван-Пис', episodeNumber: 1123, animeId: 'onepiece', poster: CURATED_ANIME[7].poster, status: 'Онгоинг' },
    ];
    return jsonResponse({ schedule });
  }

  // 5. Hero GIF fallback (cleanly lets featured backdrop render if backend is static)
  if (path === '/api/anime/hero-gif') {
    return jsonResponse({ items: [] });
  }

  // 6. Seasons lookup
  const seasonsMatch = path.match(/^\/api\/anime\/([^/]+)\/seasons$/);
  if (seasonsMatch) {
    const rawId = decodeURIComponent(seasonsMatch[1]).replace(/^shiki_/, '');
    const found = CURATED_ANIME.find((a) => a.shikimoriId === rawId);
    return jsonResponse({
      seasons: found
        ? [
            {
              id: `shiki_${rawId}`,
              shikimoriId: rawId,
              title: found.title,
              year: found.year,
              kind: found.type,
              poster: found.poster,
              seasonLabel: `${found.season || 1} сезон`,
            },
          ]
        : [],
    });
  }

  // 7. Player resolve (720p HD free for everyone)
  if (path === '/api/player/resolve') {
    const shikimoriId = url.searchParams.get('shikimoriId') || '';
    const title = url.searchParams.get('title') || 'Аниме';
    const embedUrl = shikimoriId
      ? `https://kodikplayer.com/find-player?shikimoriID=${encodeURIComponent(shikimoriId)}`
      : `https://kodikplayer.com/find-player?title=${encodeURIComponent(title)}`;
    return jsonResponse({
      sources: [
        {
          name: '⚡ HD Плеер (Все озвучки)',
          type: 'kodik',
          embedUrl,
          quality: '720p HD',
          isDefault: true,
          description: 'Доступны все сезоны, серии и популярные студии озвучки прямо в плеере',
        },
      ],
      episodes: Array.from({ length: 12 }, (_, idx) => ({
        number: idx + 1,
        title: `Серия ${idx + 1}`,
        duration: '24 мин',
      })),
    });
  }

  // 8. Static Account & VIP & Library Store
  const store = readStaticStore();
  const activeKey = getActiveAccountKey();

  if (path === '/api/auth/social' && method === 'POST') {
    const provider = body.provider === 'apple' ? 'apple' : 'google';
    const name = String(body.name || (provider === 'apple' ? 'Apple Пользователь' : 'Google Пользователь')).slice(0, 60);
    const email = String(body.email || `${provider}_user@mb-universe.app`).trim().toLowerCase();
    const accountKey = `${provider}:${email}`;

    if (!store[accountKey]) {
      store[accountKey] = {
        user: {
          id: `${provider}_${Date.now()}`,
          name,
          email,
          provider,
          accountKey,
          avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
        },
        favorites: [],
        history: [],
        stats: { totalSeconds: 0, watchedEpisodes: [], recentEvents: [] },
      };
    } else {
      store[accountKey].user.name = name;
    }
    writeStaticStore(store);
    setActiveAccountKey(accountKey);
    return jsonResponse({ user: enrichStaticUser(store[accountKey]), token: accountKey });
  }

  if (path === '/api/auth/email' && method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return jsonResponse({ error: 'Введите корректный Email.' }, 400);
    }
    const name = String(body.name || email.split('@')[0]).slice(0, 60);
    const accountKey = `email:${email}`;
    if (!store[accountKey]) {
      store[accountKey] = {
        user: {
          id: `email_${Date.now()}`,
          name,
          email,
          provider: 'email',
          accountKey,
          avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
        },
        favorites: [],
        history: [],
        stats: { totalSeconds: 0, watchedEpisodes: [], recentEvents: [] },
      };
    } else {
      store[accountKey].user.name = name;
    }
    writeStaticStore(store);
    setActiveAccountKey(accountKey);
    return jsonResponse({ user: enrichStaticUser(store[accountKey]), token: accountKey });
  }

  if (path === '/api/auth/me') {
    if (!activeKey || !store[activeKey]) {
      return jsonResponse({ user: null });
    }
    return jsonResponse({ user: enrichStaticUser(store[activeKey]) });
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    setActiveAccountKey(null);
    return jsonResponse({ ok: true });
  }

  const oauthUrlMatch = path.match(/^\/api\/auth\/(google|apple)\/url$/);
  if (oauthUrlMatch) {
    return jsonResponse({ configured: false, url: '' });
  }

  // Protected static routes
  const account = activeKey ? store[activeKey] : undefined;

  if (path === '/api/user/library') {
    if (!account) return jsonResponse({ error: 'Сначала войдите в аккаунт.' }, 401);
    return jsonResponse({ favorites: account.favorites || [], history: account.history || [] });
  }

  if (path === '/api/user/favorites/toggle' && method === 'POST') {
    if (!account) return jsonResponse({ error: 'Войдите в аккаунт, чтобы сохранять избранное.' }, 401);
    const anime = body.anime;
    if (!anime?.id) return jsonResponse({ error: 'Некорректные данные.' }, 400);
    const idx = account.favorites.findIndex(
      (f) => f.id === anime.id || (anime.shikimoriId && f.shikimoriId === anime.shikimoriId)
    );
    let isFavorite = false;
    if (idx >= 0) {
      account.favorites.splice(idx, 1);
    } else {
      account.favorites.unshift(anime);
      isFavorite = true;
    }
    writeStaticStore(store);
    return jsonResponse({ isFavorite, favorites: account.favorites });
  }

  if (path === '/api/user/watch/event' && method === 'POST') {
    if (!account) return jsonResponse({ error: 'Требуется авторизация.' }, 401);
    const anime = body.anime;
    if (!anime?.id) return jsonResponse({ error: 'Некорректные данные.' }, 400);
    const episode = Math.max(1, Math.min(2000, parseInt(String(body.episode || '1'), 10) || 1));
    const secondsDelta = Math.max(0, Math.min(60, Math.floor(Number(body.secondsDelta) || 0)));
    const nowIso = new Date().toISOString();

    const prev = account.history.find(
      (h) => h.animeId === anime.id || (anime.shikimoriId && h.shikimoriId === anime.shikimoriId)
    );
    const entry: WatchHistoryItem = {
      animeId: anime.id,
      shikimoriId: anime.shikimoriId,
      title: anime.title,
      titleRomaji: anime.titleRomaji,
      poster: anime.poster,
      backdrop: anime.backdrop,
      rating: anime.rating || 8.0,
      year: anime.year || 2024,
      type: anime.type || 'ТВ Сериал',
      genres: anime.genres,
      episode,
      secondsWatched: (prev?.episode === episode ? prev.secondsWatched : 0) + secondsDelta,
      watchedAt: nowIso,
    };
    account.history = [
      entry,
      ...account.history.filter(
        (h) => h.animeId !== entry.animeId && (!entry.shikimoriId || h.shikimoriId !== entry.shikimoriId)
      ),
    ].slice(0, 120);

    account.stats.totalSeconds += secondsDelta;
    const epToken = `${anime.shikimoriId || anime.id}:ep:${episode}`;
    if (!account.stats.watchedEpisodes.includes(epToken)) {
      account.stats.watchedEpisodes.push(epToken);
    }
    const latest = account.stats.recentEvents[0];
    if (latest && latest.title === anime.title && latest.episode === episode) {
      latest.seconds += secondsDelta;
      latest.timestamp = nowIso;
    } else {
      account.stats.recentEvents.unshift({
        title: anime.title,
        episode,
        seconds: secondsDelta,
        timestamp: nowIso,
      });
      account.stats.recentEvents = account.stats.recentEvents.slice(0, 30);
    }
    writeStaticStore(store);

    const enriched = enrichStaticUser(account);
    return jsonResponse({
      ok: true,
      history: account.history,
      stats: enriched.isPremium ? formatStats(account) : undefined,
    });
  }

  if (path === '/api/user/history' && method === 'DELETE') {
    if (!account) return jsonResponse({ error: 'Требуется авторизация.' }, 401);
    account.history = [];
    writeStaticStore(store);
    return jsonResponse({ ok: true, history: [] });
  }

  if (path === '/api/vip/trial' && method === 'POST') {
    if (!account) return jsonResponse({ error: 'Сначала войдите в аккаунт для активации пробного VIP.' }, 401);
    if (account.trialUsed) {
      return jsonResponse({ error: 'Бесплатный пробный период (7 дней) уже был использован на этом аккаунте.' }, 409);
    }
    const now = Date.now();
    const baseStart = account.vip && Date.parse(account.vip.expiresAt) > now ? Date.parse(account.vip.expiresAt) : now;
    account.trialUsed = true;
    account.vip = {
      plan: 'trial7',
      activatedAt: new Date(now).toISOString(),
      expiresAt: new Date(baseStart + 7 * 86400000).toISOString(),
    };
    writeStaticStore(store);
    return jsonResponse({
      user: enrichStaticUser(account),
      token: activeKey,
      message: 'Пробный VIP на 7 дней бесплатно активирован! Открыта статистика просмотров и скачивание.',
    });
  }

  if (path === '/api/vip/buy' && method === 'POST') {
    if (!account) return jsonResponse({ error: 'Сначала войдите в аккаунт для подключения VIP.' }, 401);
    const now = Date.now();
    const baseStart = account.vip && Date.parse(account.vip.expiresAt) > now ? Date.parse(account.vip.expiresAt) : now;
    account.vip = {
      plan: '30days',
      activatedAt: new Date(now).toISOString(),
      expiresAt: new Date(baseStart + 30 * 86400000).toISOString(),
    };
    writeStaticStore(store);
    return jsonResponse({
      user: enrichStaticUser(account),
      token: activeKey,
      message: 'Подписка VIP на 30 дней (299 ₽) успешно подключена!',
    });
  }

  if (path === '/api/vip/stats') {
    if (!account) return jsonResponse({ error: 'Сначала войдите в аккаунт.' }, 401);
    const enriched = enrichStaticUser(account);
    if (!enriched.isPremium) {
      return jsonResponse({ error: 'Статистика просмотров доступна только с активной VIP-подпиской.' }, 403);
    }
    return jsonResponse({ stats: formatStats(account) });
  }

  if (path === '/api/player/download-link' && method === 'POST') {
    if (!account) return jsonResponse({ error: 'Сначала войдите в аккаунт.' }, 401);
    const enriched = enrichStaticUser(account);
    if (!enriched.isPremium) {
      return jsonResponse({ error: 'Скачивание доступно только по VIP-подписке.' }, 403);
    }
    return jsonResponse({
      downloadUrl: '',
      message: 'Скачивание серии доступно прямо в окне HD-плеера при запуске эпизода.',
    }, 400);
  }

  // AI Sensei / Recommend / Analyze local graceful responses in static hosting
  if (path === '/api/ai/recommend' && method === 'POST') {
    const mood = String(body.mood || '');
    const picks = shuffle(CURATED_ANIME).slice(0, 4).map((a) => ({
      title: a.title,
      titleRomaji: a.titleRomaji || '',
      year: a.year,
      rating: a.rating,
      genres: a.genres,
      whyWatch: a.description,
      matchReason: mood ? `Отлично подходит под настроение «${mood}»` : 'Высокий рейтинг и захватывающий сюжет',
      episodesCount: a.episodesCount || 12,
    }));
    return jsonResponse({ recommendations: picks });
  }

  if (path === '/api/ai/analyze' && method === 'POST') {
    const anime = body.anime || {};
    return jsonResponse({
      analysis: {
        spoilerFreePitch: anime.description || 'Захватывающий аниме-тайтл с яркими персонажами и сильной атмосферой.',
        keyStrengths: ['Проработанные персонажи', 'Качественная визуальная постановка', 'Запоминающийся саундтрек'],
        targetAudience: 'Любителям динамичных историй и глубокого сюжета',
        pacingNote: 'Сбалансированный темп повествования',
        verdict: `Рекомендуем к просмотру в MB UNIVERSE (${anime.rating || 8.5}/10).`,
      },
    });
  }

  if (path === '/api/ai/chat' && method === 'POST') {
    const q = String(body.message || '').toLowerCase();
    const matched = CURATED_ANIME.filter(
      (a) =>
        q.includes(a.title.toLowerCase().slice(0, 6)) ||
        a.genres.some((g) => q.includes(g.toLowerCase()))
    );
    const sample = (matched.length > 0 ? matched : shuffle(CURATED_ANIME)).slice(0, 3);
    return jsonResponse({
      reply:
        `Вот отличные варианты для просмотра прямо сейчас:\n\n` +
        sample.map((a) => `• **${a.title}** (${a.year}, ★ ${a.rating}) — ${a.description}`).join('\n\n'),
    });
  }

  return jsonResponse({ ok: true });
}

export function installStaticPagesFetchFallback() {
  if (typeof window === 'undefined' || nativeFetchRef !== null) return;
  const origFetch = window.fetch.bind(window);
  nativeFetchRef = origFetch;
  let staticHostDetected = window.location.hostname.endsWith('.github.io');

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const urlStr = typeof input === 'string' ? input : input instanceof Request ? input.url : String(input);
    const isApiCall = urlStr.startsWith('/api/') || urlStr.includes('/api/');

    if (!isApiCall) {
      return origFetch(input, init);
    }

    if (staticHostDetected) {
      return handleStaticApi(urlStr, init);
    }

    try {
      const res = await origFetch(input, init);
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if ((res.status === 404 || res.status === 405 || !ct.includes('application/json')) && !res.ok) {
        staticHostDetected = true;
        return handleStaticApi(urlStr, init);
      }
      return res;
    } catch {
      staticHostDetected = true;
      return handleStaticApi(urlStr, init);
    }
  };
}
