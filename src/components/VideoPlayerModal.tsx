import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Tv,
  Layers,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  CheckCircle2,
  RefreshCw,
  Crown,
  Lock,
  Film,
  Download,
  Loader2,
  Heart,
} from 'lucide-react';
import { Anime, PlayerSource, AnimeEpisode, AnimeSeason } from '../types';

interface VideoPlayerModalProps {
  anime: Anime | null;
  isOpen: boolean;
  onClose: () => void;
  initialEpisode?: number;
  isPremium?: boolean;
  authToken?: string | null;
  isFavorite?: boolean;
  onToggleFavorite?: (anime: Anime) => void;
  onWatchEvent?: (anime: Anime, episode: number, secondsDelta: number) => void;
  onOpenPremium?: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  anime,
  isOpen,
  onClose,
  initialEpisode = 1,
  isPremium = false,
  authToken = null,
  isFavorite = false,
  onToggleFavorite,
  onWatchEvent,
  onOpenPremium,
}) => {
  const [activeId, setActiveId] = useState<string>('');
  const [activeShikimoriId, setActiveShikimoriId] = useState<string>('');
  const [activeTitle, setActiveTitle] = useState<string>('');
  const [activeRomaji, setActiveRomaji] = useState<string>('');
  const [activePoster, setActivePoster] = useState<string>('');
  const [currentEpisode, setCurrentEpisode] = useState(initialEpisode);
  const [selectedQuality, setSelectedQuality] = useState<'480p' | '720p'>('720p');
  const [isTheaterMode, setIsTheaterMode] = useState<boolean>(false);
  const [playerLoading, setPlayerLoading] = useState<boolean>(true);
  const [sources, setSources] = useState<PlayerSource[]>([]);
  const [episodesList, setEpisodesList] = useState<AnimeEpisode[]>([]);
  const [seasonsList, setSeasonsList] = useState<AnimeSeason[]>([]);
  const [seasonsLoading, setSeasonsLoading] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [reloadSeq, setReloadSeq] = useState<number>(0);
  const [showDownloadVipModal, setShowDownloadVipModal] = useState<boolean>(false);

  const watchCallbackRef = useRef(onWatchEvent);
  watchCallbackRef.current = onWatchEvent;

  // Initialize active anime info when modal opens or prop changes
  useEffect(() => {
    if (!anime || !isOpen) return;
    const derivedShiki =
      anime.shikimoriId ||
      (anime.id.startsWith('shiki_') ? anime.id.replace('shiki_', '') : '');
    setActiveId(anime.id);
    setActiveShikimoriId(derivedShiki);
    setActiveTitle(anime.title);
    setActiveRomaji(anime.titleRomaji || '');
    setActivePoster(anime.poster || '');
    setCurrentEpisode(initialEpisode);
    setShowDownloadVipModal(false);
  }, [anime?.id, isOpen, initialEpisode]);

  // Record watch start immediately + accumulate real active watch seconds every 10s
  useEffect(() => {
    if (!isOpen || !anime || !activeTitle) return;

    const currentSnapshot: Anime = {
      ...anime,
      id: activeId || anime.id,
      shikimoriId: activeShikimoriId || anime.shikimoriId,
      title: activeTitle,
      titleRomaji: activeRomaji || anime.titleRomaji,
      poster: activePoster || anime.poster,
    };

    watchCallbackRef.current?.(currentSnapshot, currentEpisode, 0);

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        watchCallbackRef.current?.(currentSnapshot, currentEpisode, 10);
      }
    }, 10000);

    return () => window.clearInterval(interval);
  }, [isOpen, anime?.id, activeId, activeShikimoriId, activeTitle, activeRomaji, activePoster, currentEpisode]);

  // Fetch all seasons / franchise parts for activeShikimoriId
  useEffect(() => {
    if (!isOpen || !activeShikimoriId) {
      setSeasonsList([]);
      return;
    }
    let cancelled = false;
    setSeasonsLoading(true);
    fetch(`/api/anime/${encodeURIComponent(activeShikimoriId)}/seasons`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data?.seasons)) {
          setSeasonsList(data.seasons);
        }
      })
      .catch(() => {
        if (!cancelled) setSeasonsList([]);
      })
      .finally(() => {
        if (!cancelled) setSeasonsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeShikimoriId, isOpen]);

  // Resolve video player URL from server (kept internal on backend)
  useEffect(() => {
    if (!isOpen || !activeTitle) return;

    let cancelled = false;
    setPlayerLoading(true);

    const fetchPlayerData = async () => {
      try {
        const params = new URLSearchParams({
          id: activeId,
          title: activeTitle,
          episode: String(currentEpisode),
        });
        if (activeShikimoriId) params.set('shikimoriId', activeShikimoriId);

        const res = await fetch(`/api/player/resolve?${params.toString()}`, {
          credentials: 'include',
          cache: 'no-store',
          headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        });
        if (res.ok && !cancelled) {
          const data = await res.json();
          if (data.sources && Array.isArray(data.sources)) {
            setSources(data.sources);
          }
          if (data.episodes && Array.isArray(data.episodes)) {
            setEpisodesList(data.episodes);
          }
        }
      } catch (err) {
        console.error('Player resolution error:', err);
      } finally {
        if (!cancelled) setPlayerLoading(false);
      }
    };

    fetchPlayerData();
    return () => {
      cancelled = true;
    };
  }, [activeId, activeShikimoriId, activeTitle, isOpen, authToken, reloadSeq]);

  if (!isOpen || !anime) return null;

  const currentSource = sources[0];
  const currentEpData = episodesList.find((e) => e.number === currentEpisode);

  const totalEpisodes =
    episodesList.length > 0
      ? episodesList.length
      : anime.episodesCount || anime.currentEpisodes || 12;

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3200);
  };

  const handleEpisodeChange = (ep: number) => {
    setCurrentEpisode(ep);
    setPlayerLoading(true);
    setTimeout(() => setPlayerLoading(false), 250);
  };

  const handleSelectSeason = (season: AnimeSeason) => {
    if (season.shikimoriId === activeShikimoriId) return;
    setActiveId(season.id);
    setActiveShikimoriId(season.shikimoriId);
    setActiveTitle(season.title);
    setActiveRomaji('');
    if (season.poster) setActivePoster(season.poster);
    setCurrentEpisode(1);
    setPlayerLoading(true);
    showToast(`Переключено на: ${season.seasonLabel} — ${season.title}`);
  };

  const handleGoToPremium = () => {
    setShowDownloadVipModal(false);
    onClose();
    if (onOpenPremium) onOpenPremium();
  };

  const handleQualityClick = (q: '480p' | '720p') => {
    setSelectedQuality(q);
    showToast(`Выбрано качество ${q === '720p' ? '720p HD' : '480p SD'}`);
  };

  const handleDownload = async () => {
    if (!isPremium) {
      setShowDownloadVipModal(true);
      return;
    }
    if (downloading) return;
    setDownloading(true);
    try {
      const res = await fetch('/api/player/download-link', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'MB-UNIVERSE',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({
          shikimoriId: activeShikimoriId,
          title: activeTitle,
          titleRomaji: activeRomaji,
          episode: currentEpisode,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.downloadUrl) {
        showToast(data?.error || 'Не удалось подготовить файл для скачивания.');
        return;
      }

      const link = document.createElement('a');
      link.href = data.downloadUrl;
      link.download = data.filename || `episode-${currentEpisode}-720p.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Начато скачивание видео');
    } catch {
      showToast('Ошибка сети при подготовке скачивания.');
    } finally {
      setDownloading(false);
    }
  };

  const baseUrl =
    currentSource?.embedUrl ||
    (activeShikimoriId
      ? `https://kodikplayer.com/find-player?shikimoriID=${encodeURIComponent(activeShikimoriId)}`
      : `https://kodikplayer.com/find-player?title=${encodeURIComponent(activeTitle)}`);

  const finalEmbedUrl = baseUrl.includes('?')
    ? `${baseUrl}&episode=${currentEpisode}`
    : `${baseUrl}?episode=${currentEpisode}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-1.5 sm:p-4 bg-black/95 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div
        className={`relative w-full ${
          isTheaterMode ? 'max-w-7xl' : 'max-w-5xl'
        } bg-[#0e111a] border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col my-auto transition-all duration-300`}
      >
        {notification && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-purple-600/95 text-white text-xs font-bold shadow-2xl border border-white/20 backdrop-blur-md animate-fade-in max-w-[90%] text-center">
            {notification}
          </div>
        )}

        {/* Top Header Bar */}
        <div className="p-3 sm:p-4 bg-[#131724] border-b border-white/10 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 sm:p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/20 flex-shrink-0">
              <Tv className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-purple-600 text-white text-[10px] font-black uppercase tracking-wider">
                  Серия {currentEpisode}
                </span>

                {isPremium && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-950 font-black bg-gradient-to-r from-amber-400 to-amber-500 px-2 py-0.5 rounded-md shadow-sm">
                    <Crown className="w-3 h-3 fill-slate-950" />
                    <span>VIP</span>
                  </span>
                )}

                {currentEpData?.title && (
                  <span className="hidden md:inline-block text-slate-400 text-xs truncate max-w-xs">
                    {currentEpData.title}
                  </span>
                )}
              </div>
              <h2 className="font-extrabold text-white text-sm sm:text-base line-clamp-1 mt-0.5">
                {activeTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {onToggleFavorite && (
              <button
                onClick={() => onToggleFavorite(anime)}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isFavorite
                    ? 'bg-rose-600/25 border-rose-500/50 text-rose-400'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:text-rose-400 hover:bg-white/10'
                }`}
                title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            )}

            <button
              onClick={() => setIsTheaterMode(!isTheaterMode)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isTheaterMode
                  ? 'bg-purple-600 border-purple-500 text-white'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
              title="Режим кинотеатра"
            >
              <span>Широкий</span>
            </button>

            {finalEmbedUrl && (
              <a
                href={finalEmbedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="Открыть плеер в новой вкладке"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 border border-white/10 transition-all cursor-pointer"
              title="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Season / Franchise Switcher Bar */}
        {(seasonsList.length > 1 || seasonsLoading) && (
          <div className="px-3 sm:px-4 py-2 bg-[#101320] border-b border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] text-purple-300 font-black uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
              <Film className="w-3.5 h-3.5 text-purple-400" />
              Сезоны:
            </span>
            {seasonsLoading && seasonsList.length === 0 ? (
              <span className="text-xs text-slate-500">Загрузка сезонов...</span>
            ) : (
              seasonsList.map((s) => {
                const isActive = s.shikimoriId === activeShikimoriId;
                return (
                  <button
                    key={s.shikimoriId}
                    onClick={() => handleSelectSeason(s)}
                    title={`${s.title}${s.year ? ` (${s.year})` : ''}`}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-purple-600/30 ring-1 ring-white/20'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                  >
                    {isActive && <CheckCircle2 className="w-3 h-3 text-emerald-300" />}
                    <span>{s.seasonLabel}</span>
                    {s.year && <span className="text-[10px] opacity-70">({s.year})</span>}
                  </button>
                );
              })
            )}
          </div>
        )}

        {/* Quality & Download Controls Bar (720p unlocked for all users) */}
        <div className="px-3 sm:px-4 py-2.5 bg-[#0b0e17] border-b border-white/5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30 ring-1 ring-white/20 truncate">
              ⚡ HD Плеер (Все озвучки)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400 font-semibold mr-1 hidden sm:inline">
              Качество:
            </span>
            {(['480p', '720p'] as const).map((q) => {
              const isActive = selectedQuality === q;
              return (
                <button
                  key={q}
                  onClick={() => handleQualityClick(q)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{q}</span>
                </button>
              );
            })}

            {/* VIP Video Download Button */}
            <button
              onClick={handleDownload}
              disabled={downloading}
              className={`px-3 py-1 rounded-lg text-[11px] font-black flex items-center gap-1.5 transition-all cursor-pointer ml-1 ${
                isPremium
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-sm'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
              }`}
              title={isPremium ? 'Скачать серию' : 'Скачивание видео доступно с VIP'}
            >
              {downloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isPremium ? (
                <Download className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3 h-3 text-amber-400" />
              )}
              <span>{downloading ? 'Подготовка...' : 'Скачать'}</span>
            </button>

            <button
              onClick={() => setReloadSeq((n) => n + 1)}
              className="p-1.5 ml-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs flex items-center gap-1 transition-colors cursor-pointer"
              title="Обновить плеер"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Player Display Container */}
        <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
          {playerLoading && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 gap-3">
              <div className="w-10 h-10 border-3 border-purple-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                Загрузка видеоплеера...
              </p>
            </div>
          )}

          {/* Download VIP Prompt Overlay */}
          {showDownloadVipModal && (
            <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mb-4">
                <Crown className="w-7 h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                Скачивание серий доступно с VIP
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mt-2 mb-6">
                Подключите 7 дней бесплатно или оформите VIP на 30 дней за 299 ₽, чтобы скачивать серии и видеть статистику просмотров.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleGoToPremium}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-purple-600 hover:from-amber-400 hover:to-purple-500 text-white font-black text-xs shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Crown className="w-4 h-4" />
                  <span>Перейти в VIP</span>
                </button>
                <button
                  onClick={() => setShowDownloadVipModal(false)}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-bold text-xs cursor-pointer"
                >
                  Продолжить просмотр
                </button>
              </div>
            </div>
          )}

          <iframe
            key={`player-${activeShikimoriId}-${currentEpisode}-${finalEmbedUrl}-${reloadSeq}`}
            src={finalEmbedUrl}
            title={`${activeTitle} - Серия ${currentEpisode}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Clean Player Info Banner */}
        <div className="px-4 py-2 bg-[#0d101b] border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
          <span className="truncate">
            Доступны все сезоны, серии и студии озвучки прямо внутри плеера
          </span>
          <span className="flex-shrink-0 text-emerald-400 font-medium ml-2">
            ● Онлайн
          </span>
        </div>

        {/* Controls & Episode Nav Toolbar */}
        <div className="p-3 sm:p-4 bg-[#131724] border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => currentEpisode > 1 && handleEpisodeChange(currentEpisode - 1)}
              disabled={currentEpisode <= 1}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                currentEpisode <= 1
                  ? 'bg-white/5 text-slate-600 cursor-not-allowed'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Предыдущая</span>
            </button>

            <button
              onClick={() => currentEpisode < totalEpisodes && handleEpisodeChange(currentEpisode + 1)}
              disabled={currentEpisode >= totalEpisodes}
              className={`flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentEpisode >= totalEpisodes
                  ? 'bg-white/5 text-slate-600 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/20'
              }`}
            >
              <span>Следующая</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[11px] text-slate-400 font-medium">
            Озвучка выбирается прямо внутри плеера
          </div>
        </div>

        {/* Episode Quick Selector Bar (1..N) */}
        <div className="p-3 sm:p-4 bg-[#0a0c14] border-t border-white/5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              Список серий (Всего: {totalEpisodes})
            </span>
            <span className="text-slate-400 text-[11px]">
              Выбрана: <strong className="text-purple-400">Серия {currentEpisode}</strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {Array.from({ length: Math.min(totalEpisodes, 120) }, (_, i) => i + 1).map((ep) => {
              const epInfo = episodesList.find((e) => e.number === ep);
              return (
                <button
                  key={ep}
                  onClick={() => handleEpisodeChange(ep)}
                  title={epInfo?.title || `Серия ${ep}`}
                  className={`flex-shrink-0 min-w-10 h-10 px-2 rounded-xl font-black text-xs transition-all flex items-center justify-center cursor-pointer ${
                    currentEpisode === ep
                      ? 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-600/40 ring-2 ring-purple-400 scale-105'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {ep}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
