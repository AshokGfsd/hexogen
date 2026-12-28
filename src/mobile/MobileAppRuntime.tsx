import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Smartphone,
} from 'lucide-react';
import { APP_BY_ID, WALLPAPERS } from '../launcher/defaults';
import {
  CustomIconPack,
  LauncherConfig,
  QuickSystemState,
} from '../launcher/types';
import { MiniAppOverlay } from '../components/MiniApps';
import {
  SCREEN_CATALOG,
  SCREEN_CATEGORIES,
  ScreenCategory,
} from '../screens/screenCatalog';
import { renderCoreScreen } from './CoreScreens';
import { renderPersonalizationScreen } from './PersonalizationScreens';
import { renderSettingsOrOnboardingScreen } from './SettingsAndOnboardingScreens';
import {
  INFINIX_GT10_PRO_SPEC,
  NavParams,
  ScreenId,
  getScreenSpec,
} from './screenRouter';
import {
  MobileStatusBar,
  getAuraVars,
  resolveMobileIsLight,
  resolveMobileIsOled,
} from './ui';

interface MobileAppRuntimeProps {
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  systemState: QuickSystemState;
  onUpdateConfig: (patch: Partial<LauncherConfig>) => void;
  onUpdateSystem: (patch: Partial<QuickSystemState>) => void;
  onRenameFolder: (folderId: string, name: string) => void;
  onRemoveFromFolder: (folderId: string, appId: string) => void;
  onPinToHome: (appId: string) => void;
  onImportFullConfig: (next: LauncherConfig) => void;
  onNotify: (msg: string) => void;
  initialScreen?: ScreenId;
}

export function MobileAppRuntime({
  config,
  importedPack,
  systemState,
  onUpdateConfig,
  onUpdateSystem,
  onRenameFolder,
  onRemoveFromFolder,
  onPinToHome,
  onImportFullConfig,
  onNotify,
  initialScreen = 1,
}: MobileAppRuntimeProps) {
  const [stack, setStack] = useState<Array<{ id: ScreenId; params: NavParams }>>([
    { id: initialScreen, params: {} },
  ]);
  const [recentAppIds, setRecentAppIds] = useState<string[]>([
    'music',
    'notes',
    'calendar',
    'weather',
  ]);
  const [openMiniAppId, setOpenMiniAppId] = useState<string | null>(null);
  const [catalogCategory, setCatalogCategory] = useState<ScreenCategory | 'All'>('All');
  const [catalogQuery, setCatalogQuery] = useState('');
  const [clockText, setClockText] = useState('9:41');
  const [dateText, setDateText] = useState('Sunday · Dec 27');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      let h = now.getHours() % 12;
      if (h === 0) h = 12;
      const m = String(now.getMinutes()).padStart(2, '0');
      setClockText(`${h}:${m}`);
      setDateText(
        now.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        })
      );
    };
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, []);

  const current = stack[stack.length - 1];
  const spec = getScreenSpec(current.id);
  const isLight = resolveMobileIsLight(config);
  const isOled = resolveMobileIsOled(config);
  const auraVars = getAuraVars(config);

  const navigate = (id: ScreenId, params: NavParams = {}) => {
    setOpenMiniAppId(null);
    setStack((prev) => {
      const next = [...prev, { id, params }];
      return next.length > 24 ? next.slice(next.length - 24) : next;
    });
  };

  const jumpTo = (id: ScreenId) => {
    setOpenMiniAppId(null);
    setStack([{ id, params: {} }]);
  };

  const goBack = () => {
    if (openMiniAppId) {
      setOpenMiniAppId(null);
      return;
    }
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ id: 1, params: {} }]));
  };

  const launchApp = (appId: string) => {
    setRecentAppIds((prev) => [appId, ...prev.filter((x) => x !== appId)].slice(0, 8));
    if (appId === 'settings') {
      navigate(30);
      return;
    }
    setOpenMiniAppId(appId);
  };

  const activeWallpaper = useMemo(() => {
    if (config.wallpaperId === 'custom' && config.customWallpaperUrl) {
      return { kind: 'image' as const, value: config.customWallpaperUrl };
    }
    return WALLPAPERS.find((w) => w.id === config.wallpaperId) ?? WALLPAPERS[0];
  }, [config.wallpaperId, config.customWallpaperUrl]);

  const showWallpaper =
    !isLight &&
    !isOled &&
    (current.id === 1 ||
      current.id === 2 ||
      current.id === 8 ||
      current.id === 39 ||
      current.id === 43);

  const filteredCatalog = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    return SCREEN_CATALOG.filter((s) => {
      if (catalogCategory !== 'All' && s.category !== catalogCategory) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        String(s.id).includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [catalogCategory, catalogQuery]);

  const renderActiveScreen = () => {
    if (openMiniAppId && APP_BY_ID[openMiniAppId]) {
      const openApp = APP_BY_ID[openMiniAppId];
      return (
        <div className="flex-1 min-h-0 relative overflow-hidden">
          <MiniAppOverlay
            app={openApp}
            displayName={
              config.appOverrides[openApp.id]?.customName ?? openApp.name
            }
            accentColor={config.accentColor}
            launchAnimation={config.launchAnimation}
            onClose={() => setOpenMiniAppId(null)}
            onOpenSettings={() => {
              setOpenMiniAppId(null);
              navigate(30);
            }}
          />
        </div>
      );
    }

    if (current.id >= 1 && current.id <= 9) {
      return renderCoreScreen({
        screenId: current.id,
        params: current.params,
        config,
        importedPack,
        systemState,
        recentAppIds,
        timeLabel: clockText,
        dateLabel: dateText,
        isLight,
        onUpdateConfig,
        onUpdateSystem: (patch) => onUpdateSystem({ ...systemState, ...patch }),
        onNavigate: navigate,
        onBack: goBack,
        onLaunchApp: launchApp,
        onRenameFolder,
        onRemoveFromFolder,
        onPinToHome,
        onClearRecents: () => setRecentAppIds([]),
        onNotify,
      });
    }

    if (current.id >= 10 && current.id <= 20) {
      return renderPersonalizationScreen({
        screenId: current.id,
        params: current.params,
        config,
        importedPack,
        isLight,
        onUpdateConfig,
        onNavigate: navigate,
        onBack: goBack,
        onNotify,
      });
    }

    return renderSettingsOrOnboardingScreen({
      screenId: current.id,
      params: current.params,
      config,
      isLight,
      onUpdateConfig,
      onNavigate: navigate,
      onBack: goBack,
      onNotify,
      onImportFullConfig,
    });
  };

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_420px] min-h-0">
      {/* Interactive 20:9 Infinix GT 10 Pro Mobile Stage */}
      <section className="flex flex-col items-center justify-center p-0 lg:py-4 lg:px-6 min-h-0">
        {/* Desktop device label strip */}
        <div className="hidden lg:flex w-[348px] items-center justify-between mb-2 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Smartphone size={12} className="text-[#3e7e8b]" />
            {INFINIX_GT10_PRO_SPEC.model} · 20:9
          </span>
          <span className="font-mono-nums text-[#b0935a]">
            Screen {String(current.id).padStart(2, '0')} / 46
          </span>
        </div>

        {/* Phone Frame (edge-to-edge on mobile, 20:9 bezel on desktop) */}
        <div
          style={auraVars}
          className={`relative w-full lg:w-[348px] h-[calc(100dvh-56px)] lg:h-[min(720px,calc(100vh-154px))] lg:rounded-[42px] overflow-hidden flex flex-col gpu-120hz ${
            isLight
              ? 'bg-[#f4f5f7] text-[#17191d]'
              : isOled
              ? 'oled-surface text-white'
              : 'bg-[#0b0d11] text-white'
          } lg:border lg:border-white/15 lg:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]`}
        >
          {/* Ambient Wallpaper Layer */}
          {showWallpaper && (
            <div className="absolute inset-0 pointer-events-none z-0">
              {activeWallpaper.kind === 'image' ? (
                <img
                  src={activeWallpaper.value}
                  alt="Wallpaper"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  style={{
                    filter:
                      config.wallpaperBlur > 0
                        ? `blur(${config.wallpaperBlur}px)`
                        : undefined,
                  }}
                />
              ) : (
                <div
                  className="w-full h-full"
                  style={{ background: activeWallpaper.value }}
                />
              )}
              <div
                className="absolute inset-0 bg-black"
                style={{ opacity: config.wallpaperDim / 100 }}
              />
            </div>
          )}

          {/* Status Bar */}
          {config.showStatusBar && (
            <MobileStatusBar
              isLight={isLight}
              showPunchHole
              timeLabel={clockText}
              refreshRate={config.targetRefreshRate}
              onTap={() => navigate(33)}
            />
          )}

          {/* Live Interactive Screen Content */}
          <div className="relative z-10 flex-1 flex flex-col min-h-0 overflow-hidden">
            {renderActiveScreen()}
          </div>

          {/* Bottom Home / Back Gesture Pill */}
          <div className="relative z-20 shrink-0 safe-bottom-pad pt-1.5 px-6 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous screen in stack"
              onClick={goBack}
              className={`w-7 h-7 rounded-full flex items-center justify-center opacity-50 hover:opacity-100 ${
                isLight ? 'text-slate-800' : 'text-white'
              }`}
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              aria-label="Go to Home Screen"
              onClick={() => jumpTo(1)}
              className="py-1 px-6 flex items-center justify-center"
            >
              <span
                className={`w-28 h-1 rounded-full ${
                  isLight ? 'bg-slate-900/30' : 'bg-white/40'
                }`}
              />
            </button>
            <button
              type="button"
              aria-label="Open Recents"
              onClick={() => navigate(7)}
              className={`w-7 h-7 rounded-full flex items-center justify-center opacity-50 hover:opacity-100 ${
                isLight ? 'text-slate-800' : 'text-white'
              }`}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Desktop quick screen stepper */}
        <div className="hidden lg:flex w-[348px] items-center justify-between mt-2.5 text-xs text-slate-400">
          <button
            type="button"
            onClick={() => jumpTo(current.id === 1 ? 46 : current.id - 1)}
            className="px-2.5 py-1 rounded-lg bg-white/6 hover:bg-white/10 inline-flex items-center gap-1"
          >
            <ChevronLeft size={13} /> Prev
          </button>
          <span className="truncate max-w-[190px] text-[11px] font-medium text-slate-300">
            {spec.name}
          </span>
          <button
            type="button"
            onClick={() => jumpTo(current.id === 46 ? 1 : current.id + 1)}
            className="px-2.5 py-1 rounded-lg bg-white/6 hover:bg-white/10 inline-flex items-center gap-1"
          >
            Next <ChevronRight size={13} />
          </button>
        </div>
      </section>

      {/* Desktop All-46 Interactive Screen Navigator Sidebar */}
      <aside className="hidden lg:flex flex-col h-[calc(100vh-56px)] sticky top-14 bg-[#0c0f14] border-l border-white/8 min-h-0">
        <div className="p-4 border-b border-white/8 space-y-3 shrink-0">
          <div>
            <h2 className="font-display text-sm font-semibold text-white">
              All 46 Live Screens
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Tap any screen to launch it live inside the GT 10 Pro phone
            </p>
          </div>
          <div className="relative">
            <Search
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={catalogQuery}
              onChange={(e) => setCatalogQuery(e.target.value)}
              placeholder="Jump to screen # or name…"
              className="w-full h-9 pl-8 pr-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 outline-none focus:border-[#3e7e8b]"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {(['All', ...SCREEN_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatalogCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-medium shrink-0 transition-colors ${
                  catalogCategory === cat
                    ? 'bg-white text-[#090b0e]'
                    : 'bg-white/6 text-slate-300 hover:bg-white/10'
                }`}
              >
                {cat === 'All'
                  ? 'All 46'
                  : cat.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-2.5 space-y-1">
          {filteredCatalog.map((s) => {
            const active = current.id === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpTo(s.id)}
                className={`w-full px-3 py-2.5 rounded-xl text-left flex items-center gap-3 transition-colors ${
                  active
                    ? 'bg-[#3e7e8b]/22 border border-[#3e7e8b]/55 text-white'
                    : 'hover:bg-white/5 text-slate-300 border border-transparent'
                }`}
              >
                <span
                  className={`font-mono-nums text-[10.5px] w-6 shrink-0 ${
                    active ? 'text-[#b0935a] font-semibold' : 'text-slate-500'
                  }`}
                >
                  {String(s.id).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium truncate">{s.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {s.category}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
