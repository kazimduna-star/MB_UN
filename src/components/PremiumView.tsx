import React, { useState } from 'react';
import {
  Crown,
  Check,
  CheckCircle2,
  Sparkles,
  Download,
  UserCheck,
  LogIn,
  CalendarClock,
  Hourglass,
  AlertCircle,
  Loader2,
  BarChart3,
  Clock,
  Tv,
  Film,
  Lock,
} from 'lucide-react';
import { UserProfile, VipWatchStats } from '../types';

interface PremiumViewProps {
  currentUser?: UserProfile | null;
  isPremium?: boolean;
  activePlan?: 'trial7' | '30days';
  trialUsed?: boolean;
  expiresAt?: string | null;
  remainingDays?: number;
  watchStats?: VipWatchStats | null;
  loadingStats?: boolean;
  onActivateTrial: () => Promise<{ ok: boolean; message?: string }>;
  onSubscribe30Days: () => Promise<{ ok: boolean; message?: string }>;
  onRequireAuth?: () => void;
}

export const PremiumView: React.FC<PremiumViewProps> = ({
  currentUser = null,
  isPremium = false,
  activePlan,
  trialUsed = false,
  expiresAt = null,
  remainingDays = 0,
  watchStats = null,
  loadingStats = false,
  onActivateTrial,
  onSubscribe30Days,
  onRequireAuth,
}) => {
  const [submittingAction, setSubmittingAction] = useState<'trial' | 'buy' | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);

  const perks = [
    {
      icon: BarChart3,
      text: 'Статистика просмотров в реальном времени: сколько серий и часов вы посмотрели',
    },
    {
      icon: Download,
      text: 'Скачивание любимых серий прямо на устройство',
    },
    {
      icon: Sparkles,
      text: '7 дней бесплатно для знакомства с VIP или полная подписка 30 дней за 299 ₽',
    },
    {
      icon: Check,
      text: 'Синхронизация подписки, избранного, истории и статистики на ПК и телефоне',
    },
    {
      icon: Crown,
      text: 'Золотой значок VIP возле вашего имени в шапке и профиле',
    },
  ];

  const computedDays = React.useMemo(() => {
    if (!isPremium) return 0;
    if (typeof remainingDays === 'number' && remainingDays > 0) return remainingDays;
    if (expiresAt) {
      const diff = Date.parse(expiresAt) - Date.now();
      return diff > 0 ? Math.max(1, Math.ceil(diff / (24 * 60 * 60 * 1000))) : 0;
    }
    return 0;
  }, [isPremium, remainingDays, expiresAt]);

  const formattedExpiry = React.useMemo(() => {
    if (!isPremium || !expiresAt) return 'Не активна';
    const ts = Date.parse(expiresAt);
    if (Number.isNaN(ts)) return 'Не активна';
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  }, [isPremium, expiresAt]);

  const handleAction = async (kind: 'trial' | 'buy') => {
    setFeedback(null);
    if (!currentUser) {
      if (onRequireAuth) onRequireAuth();
      setFeedback({ type: 'error', text: 'Сначала войдите в аккаунт для подключения VIP.' });
      return;
    }

    if (submittingAction) return;
    setSubmittingAction(kind);
    try {
      const result = kind === 'trial' ? await onActivateTrial() : await onSubscribe30Days();
      if (result.ok) {
        const msg = result.message || 'VIP-подписка успешно активирована!';
        setFeedback({ type: 'success', text: msg });
        setSuccessInfo(msg);
      } else {
        setFeedback({
          type: 'error',
          text: result.message || 'Не удалось подключить VIP.',
        });
      }
    } finally {
      setSubmittingAction(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 sm:py-10 px-3 sm:px-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-wider">
          <Crown className="w-3.5 h-3.5" />
          <span>MB UNIVERSE VIP</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          VIP-подписка
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          Попробуйте 7 дней бесплатно или подключите VIP на 30 дней за 299 ₽ — откройте реальную статистику просмотров и скачивание серий.
        </p>
      </div>

      {/* Account Requirement / Active Account Banner */}
      {!currentUser ? (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center flex-shrink-0">
              <LogIn className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black text-white">
                Войдите в аккаунт для подключения VIP
              </div>
              <div className="text-xs text-amber-200/80">
                Пробный период, подписка и статистика привязываются к вашему профилю.
              </div>
            </div>
          </div>
          <button
            onClick={() => onRequireAuth && onRequireAuth()}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer whitespace-nowrap"
          >
            Войти в аккаунт
          </button>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-slate-300 min-w-0">
            <UserCheck className="w-4 h-4 text-purple-400 flex-shrink-0" />
            <span className="truncate">
              Аккаунт: <strong className="text-white">{currentUser.name}</strong>
              {currentUser.email ? <span className="text-slate-400"> ({currentUser.email})</span> : null}
            </span>
          </div>

          <span
            className={`px-2.5 py-1 rounded-lg font-black text-[10px] uppercase flex-shrink-0 ${
              isPremium
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-white/10 text-slate-300'
            }`}
          >
            {isPremium
              ? activePlan === 'trial7'
                ? 'VIP (Пробный 7 дн.)'
                : 'VIP (30 дней)'
              : 'Базовый аккаунт'}
          </span>
        </div>
      )}

      {/* Main VIP Card */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1a1630] to-[#110e20] text-white shadow-2xl p-5 sm:p-7 border border-purple-500/30 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Статус подписки
            </span>
            <div className="flex items-center gap-2.5 mt-1 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {isPremium ? 'VIP Активен' : 'VIP не активен'}
              </h2>
              {isPremium && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-500/35 text-emerald-300 text-[11px] font-black uppercase">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{activePlan === 'trial7' ? '7 дней бесплатно' : '30 дней'}</span>
                </span>
              )}
            </div>
          </div>

          <div
            className={`p-3.5 rounded-2xl border ${
              isPremium
                ? 'bg-amber-500/15 text-amber-400 border-amber-500/35'
                : 'bg-white/5 text-slate-400 border-white/10'
            }`}
          >
            <Crown className={`w-6 h-6 ${isPremium ? 'fill-amber-400/30' : ''}`} />
          </div>
        </div>

        {/* Status metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 font-bold">
              <CalendarClock className="w-3.5 h-3.5 text-purple-400" />
              <span>Дата окончания VIP</span>
            </div>
            <div className="text-white font-bold text-sm">{formattedExpiry}</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 font-bold">
              <Hourglass className="w-3.5 h-3.5 text-purple-400" />
              <span>Осталось дней</span>
            </div>
            <div className={`font-black text-sm ${isPremium ? 'text-emerald-400' : 'text-slate-300'}`}>
              {isPremium ? `${computedDays} дн.` : '0 дн.'}
            </div>
          </div>
        </div>

        {/* Two Clean VIP Plans: 7 Days Free + 299₽ 30 Days */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <h3 className="text-white font-black text-sm sm:text-base">
            Выберите вариант подключения
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Option 1: 7 Days Free Trial */}
            <div className="p-5 rounded-2xl bg-white/5 border border-emerald-500/35 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider mb-2">
                  Пробный период
                </span>
                <div className="text-lg font-black text-white">7 дней бесплатно</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">0 ₽</div>
                <p className="text-xs text-slate-400 mt-1">
                  Полный доступ ко всем VIP-функциям на 7 дней (доступно 1 раз на аккаунт).
                </p>
              </div>

              <button
                type="button"
                disabled={submittingAction !== null || (Boolean(currentUser) && trialUsed)}
                onClick={() => handleAction('trial')}
                className={`w-full py-3 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed ${
                  trialUsed && currentUser
                    ? 'bg-white/10 text-slate-400'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                }`}
              >
                {submittingAction === 'trial' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Активация...</span>
                  </>
                ) : trialUsed && currentUser ? (
                  <span>Пробный период использован</span>
                ) : (
                  <span>Использовать 7 дней бесплатно</span>
                )}
              </button>
            </div>

            {/* Option 2: 30 Days VIP — 299₽ */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-purple-600/25 to-indigo-900/35 border border-amber-400/60 shadow-lg shadow-purple-600/20 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider mb-2">
                  Полный доступ
                </span>
                <div className="text-lg font-black text-white">30 дней VIP</div>
                <div className="text-2xl font-black text-amber-300 mt-1">299 ₽</div>
                <p className="text-xs text-slate-300 mt-1">
                  Месяц без ограничений: статистика серий и часов в реальном времени и скачивание.
                </p>
              </div>

              <button
                type="button"
                disabled={submittingAction !== null}
                onClick={() => handleAction('buy')}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition-all cursor-pointer disabled:opacity-60"
              >
                {submittingAction === 'buy' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Подключение...</span>
                  </>
                ) : (
                  <>
                    <Crown className="w-4 h-4 fill-slate-950" />
                    <span>Подключить 30 дней — 299 ₽</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 border ${
                feedback.type === 'success'
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/35 text-rose-300'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>

        {/* Real-Time Watch Statistics Dashboard (VIP Feature) */}
        <div className="pt-4 border-t border-white/10 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-white font-black text-sm sm:text-base">
                  Статистика просмотров (в реальном времени)
                </h3>
                <p className="text-[11px] text-slate-400">
                  Учитываются реальные серии и время, проведённое за просмотром в плеере
                </p>
              </div>
            </div>

            {isPremium && (
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-black uppercase">
                ● Live
              </span>
            )}
          </div>

          {!isPremium ? (
            <div className="p-5 rounded-2xl bg-black/30 border border-white/10 text-center space-y-2">
              <Lock className="w-6 h-6 text-amber-400 mx-auto" />
              <p className="text-sm font-black text-white">
                Откройте точную статистику с VIP
              </p>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Активируйте 7 дней бесплатно или подписку на 30 дней за 299 ₽, чтобы отслеживать количество просмотренных серий и часов.
              </p>
            </div>
          ) : loadingStats && !watchStats ? (
            <div className="py-6 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
              <span>Загрузка реальной статистики...</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Tv className="w-4 h-4 text-purple-400 mx-auto mb-1.5" />
                  <div className="text-lg sm:text-2xl font-black text-white tabular-nums">
                    {watchStats?.episodesWatched ?? 0}
                  </div>
                  <div className="text-[11px] text-slate-400 font-semibold">
                    Просмотрено серий
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Clock className="w-4 h-4 text-amber-400 mx-auto mb-1.5" />
                  <div className="text-lg sm:text-2xl font-black text-amber-300 tabular-nums">
                    {watchStats?.totalHours ?? '0.0'} ч
                  </div>
                  <div className="text-[11px] text-slate-400 font-semibold truncate">
                    {watchStats?.formattedDuration || '0 сек'}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Film className="w-4 h-4 text-emerald-400 mx-auto mb-1.5" />
                  <div className="text-lg sm:text-2xl font-black text-white tabular-nums">
                    {watchStats?.uniqueTitles ?? 0}
                  </div>
                  <div className="text-[11px] text-slate-400 font-semibold">
                    Тайтлов начато
                  </div>
                </div>
              </div>

              {watchStats && watchStats.recentEvents.length > 0 ? (
                <div className="p-3.5 rounded-2xl bg-black/30 border border-white/10 space-y-2">
                  <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                    Последние реальные события
                  </div>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                    {watchStats.recentEvents.slice(0, 6).map((ev, i) => (
                      <div
                        key={`${ev.title}-${ev.episode}-${i}`}
                        className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-white/5 last:border-0"
                      >
                        <span className="text-white font-semibold truncate">
                          {ev.title}{' '}
                          <span className="text-purple-400 font-bold">• Серия {ev.episode}</span>
                        </span>
                        <span className="text-slate-400 text-[11px] flex-shrink-0 tabular-nums">
                          {ev.seconds >= 60
                            ? `${Math.floor(ev.seconds / 60)} мин`
                            : `${ev.seconds} сек`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-black/25 border border-white/5 text-xs text-slate-400 text-center">
                  Откройте любую серию в плеере — статистика обновится автоматически в реальном времени.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Perks List */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          {perks.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-slate-200">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-3 h-3" />
                </div>
                <span>{perk.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Success Modal */}
      {successInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#161329] border border-purple-500/40 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
              <Crown className="w-8 h-8 fill-purple-400 text-purple-300" />
            </div>
            <h3 className="text-xl font-black text-white">VIP успешно подключён!</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">{successInfo}</p>
            <button
              onClick={() => setSuccessInfo(null)}
              className="w-full mt-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs cursor-pointer shadow-lg shadow-purple-600/30"
            >
              Перейти к просмотру
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
