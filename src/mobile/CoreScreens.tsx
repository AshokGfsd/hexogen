import React, { useMemo, useState } from 'react';
import {
  CloudSun,
  Folder,
  LayoutGrid,
  Lock,
  Play,
  Plus,
  Search,
  Settings,
  Shield,
  SlidersHorizontal,
  Trash2,
  Wifi,
  X,
} from 'lucide-react';
import {
  APP_BY_ID,
  APP_CATALOG,
  WALLPAPERS,
} from '../launcher/defaults';
import { filterAndSortApps } from '../launcher/logic';
import {
  AppCategory,
  CustomIconPack,
  FolderItem,
  LauncherConfig,
  QuickSystemState,
} from '../launcher/types';
import { AppIcon } from '../components/AppIcon';
import { NavParams, ScreenId, runGlobalSearch } from './screenRouter';
import {
  AuraPanel,
  AuraPrimaryBtn,
  MobileHeader,
  SettingNavRow,
  SettingToggleRow,
  triggerHaptic,
} from './ui';

export interface CoreScreensProps {
  screenId: ScreenId;
  params: NavParams;
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  systemState: QuickSystemState;
  recentAppIds: string[];
  timeLabel: string;
  dateLabel: string;
  isLight: boolean;
  onUpdateConfig: (patch: Partial<LauncherConfig>) => void;
  onUpdateSystem: (patch: Partial<QuickSystemState>) => void;
  onNavigate: (id: ScreenId, params?: NavParams) => void;
  onBack: () => void;
  onLaunchApp: (appId: string) => void;
  onRenameFolder: (folderId: string, name: string) => void;
  onRemoveFromFolder: (folderId: string, appId: string) => void;
  onPinToHome: (appId: string) => void;
  onClearRecents: () => void;
  onNotify: (msg: string) => void;
}

const CATEGORIES: AppCategory[] = [
  'All',
  'Social',
  'Media',
  'Tools',
  'Productivity',
  'Finance',
];

function renderAppGridTile(
  appId: string,
  config: LauncherConfig,
  importedPack: CustomIconPack | null,
  isLight: boolean,
  onPress: () => void,
  onLongInfo: () => void,
  size?: number,
  showLabel = true
) {
  const app = APP_BY_ID[appId];
  if (!app) return null;
  const ov = config.appOverrides[appId];
  const label = ov?.customName ?? app.name;
  return (
    <button
      key={appId}
      type="button"
      onClick={onPress}
      onContextMenu={(e) => {
        e.preventDefault();
        onLongInfo();
      }}
      className="flex flex-col items-center gap-1.5 min-w-0 group active:scale-95 transition-transform gpu-120hz"
    >
      <AppIcon
        app={app}
        pack={config.iconPack}
        shape={config.iconShape}
        size={size ?? Math.min(config.iconSize, 52)}
        accentColor={config.accentColor}
        override={ov}
        importedPack={importedPack}
        showBadge={config.showBadges}
        isLightWallpaper={isLight}
      />
      {showLabel && (
        <span
          className={`text-[10.5px] leading-tight truncate max-w-full ${
            isLight ? 'text-slate-800' : 'text-white/85'
          }`}
        >
          {label}
        </span>
      )}
    </button>
  );
}

export function renderCoreScreen(p: CoreScreensProps): React.ReactNode {
  switch (p.screenId) {
    case 1:
      return <MainHomeScreen {...p} />;
    case 2:
      return <AltHomeScreen {...p} />;
    case 3:
      return <AppDrawerScreen {...p} />;
    case 4:
      return <AppDrawerSearchScreen {...p} />;
    case 5:
      return <GlobalSearchScreen {...p} />;
    case 6:
      return <SearchResultsScreen {...p} />;
    case 7:
      return <RecentAppsScreen {...p} />;
    case 8:
      return <OpenFolderScreen {...p} />;
    case 9:
      return <AppInfoScreen {...p} />;
    default:
      return <MainHomeScreen {...p} />;
  }
}

function MainHomeScreen(p: CoreScreensProps) {
  const { config, importedPack, isLight, timeLabel, dateLabel } = p;
  const pageItems = config.pages[0] ?? [];
  const dockApps = config.dockAppIds.slice(0, config.dockCount);

  return (
    <div className="flex-1 flex flex-col px-4 pt-2 pb-2 min-h-0">
      {/* Editorial Clock */}
      {config.showClockWidget && (
        <button
          type="button"
          onClick={() => {
            triggerHaptic(config);
            p.onLaunchApp('clock');
          }}
          className="pt-3 pb-2 text-center active:opacity-80 transition-opacity"
        >
          <p className="font-display font-mono-nums text-[52px] leading-none font-medium tracking-tight">
            {timeLabel.split(':')[0]}
            <span className="text-[#b0935a]">:</span>
            {timeLabel.split(':')[1] ?? '41'}
          </p>
          <p className="text-[12px] opacity-65 mt-1.5">{dateLabel}</p>
        </button>
      )}

      {/* Weather Aura Card */}
      {config.showWeatherWidget && (
        <AuraPanel
          isLight={isLight}
          onClick={() => {
            triggerHaptic(config);
            p.onLaunchApp('weather');
          }}
          className="px-4 py-3 my-2 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <CloudSun size={22} className="text-[#b0935a]" />
            <div>
              <p className="text-[13px] font-semibold leading-tight">Chennai</p>
              <p className="text-[11px] opacity-60">
                {config.widgetShowForecast !== false
                  ? 'Clear · H 31° L 25°'
                  : 'Clear sky'}
              </p>
            </div>
          </div>
          <span className="font-mono-nums text-[22px] font-medium">29°</span>
        </AuraPanel>
      )}

      {/* Optional Music Mini Card */}
      {config.showMusicWidget && (
        <AuraPanel
          isLight={isLight}
          onClick={() => p.onLaunchApp('music')}
          className="px-3.5 py-2.5 mb-2 flex items-center justify-between"
        >
          <div>
            <p className="text-[12px] font-semibold">Coastal Rain</p>
            <p className="text-[10.5px] opacity-55">Aarav Menon · Playing</p>
          </div>
          <Play size={15} className="text-[#3e7e8b]" />
        </AuraPanel>
      )}

      {/* App Grid */}
      <div
        className="grid gap-y-5 gap-x-2 mt-4"
        style={{
          gridTemplateColumns: `repeat(${config.columns}, minmax(0, 1fr))`,
        }}
      >
        {pageItems.map((item) => {
          if (item.type === 'folder') {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  triggerHaptic(config);
                  p.onNavigate(8, { folderId: item.id });
                }}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
              >
                <div
                  className={`w-[50px] h-[50px] rounded-[16px] p-1.5 grid grid-cols-2 gap-1 ${
                    isLight ? 'aura-surface-light' : 'aura-surface'
                  }`}
                >
                  {item.appIds.slice(0, 4).map((aid) => {
                    const a = APP_BY_ID[aid];
                    if (!a) return null;
                    return (
                      <AppIcon
                        key={aid}
                        app={a}
                        pack={config.iconPack}
                        shape="rounded"
                        size={17}
                        accentColor={config.accentColor}
                        importedPack={importedPack}
                        showBadge={false}
                        isLightWallpaper={isLight}
                      />
                    );
                  })}
                </div>
                <span
                  className={`text-[10.5px] leading-tight truncate max-w-full ${
                    isLight ? 'text-slate-800' : 'text-white/85'
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          }
          return renderAppGridTile(
            item.appId,
            config,
            importedPack,
            isLight,
            () => {
              triggerHaptic(config);
              p.onLaunchApp(item.appId);
            },
            () => p.onNavigate(9, { appId: item.appId }),
            Math.min(config.iconSize, 52),
            config.showHomeLabels
          );
        })}
      </div>

      {/* Bottom Dock Zone */}
      <div className="mt-auto space-y-2.5 pt-2">
        {/* Quick switcher dots: tap to toggle Alt Layout (Screen 2) or Recent Apps (Screen 7) */}
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label="Main layout"
            onClick={() => p.onNavigate(1)}
            className={`h-1.5 w-5 rounded-full ${
              isLight ? 'bg-slate-900/70' : 'bg-white/80'
            }`}
          />
          <button
            type="button"
            aria-label="Alternative layout"
            onClick={() => p.onNavigate(2)}
            className={`h-1.5 w-1.5 rounded-full ${
              isLight ? 'bg-slate-900/25' : 'bg-white/30'
            }`}
          />
          <button
            type="button"
            aria-label="Open recent apps"
            onClick={() => p.onNavigate(7)}
            className={`ml-2 text-[10px] opacity-55 hover:opacity-100`}
          >
            Recents
          </button>
        </div>

        {/* Aura Search Bar → Screen 5 */}
        {config.searchStyle !== 'hidden' && (
          <AuraPanel
            isLight={isLight}
            onClick={() => {
              triggerHaptic(config);
              p.onNavigate(5);
            }}
            className="h-11 px-4 rounded-full flex items-center justify-between"
          >
            <span className="flex items-center gap-2 text-[12.5px] opacity-70">
              <Search size={14} className="text-[#3e7e8b]" />
              Search apps, settings…
            </span>
            <span className="text-[10px] opacity-45">Tap</span>
          </AuraPanel>
        )}

        {/* Dock */}
        <AuraPanel
          isLight={isLight}
          className="px-3 py-2.5 flex items-center justify-around"
        >
          {dockApps.map((id) =>
            renderAppGridTile(
              id,
              config,
              importedPack,
              isLight,
              () => {
                triggerHaptic(config);
                p.onLaunchApp(id);
              },
              () => p.onNavigate(9, { appId: id }),
              44,
              config.showDockLabels
            )
          )}
          <button
            type="button"
            aria-label="Open app drawer"
            onClick={() => {
              triggerHaptic(config);
              p.onNavigate(3);
            }}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center active:scale-95 transition-transform ${
              isLight
                ? 'bg-black/6 text-slate-900'
                : 'bg-white/10 text-white border border-white/10'
            }`}
          >
            <LayoutGrid size={18} />
          </button>
        </AuraPanel>
      </div>
    </div>
  );
}

function AltHomeScreen(p: CoreScreensProps) {
  const { config, importedPack, isLight, systemState, timeLabel } = p;
  const dockApps = config.dockAppIds.slice(0, 4);

  return (
    <div className="flex-1 flex flex-col px-4 pt-2 pb-2 min-h-0">
      <div className="flex items-end justify-between px-1 pt-2 mb-3">
        <div>
          <p className="text-[10px] opacity-55 tracking-wider uppercase">
            Compact · 5 Column
          </p>
          <p className="font-display font-mono-nums text-[44px] leading-none font-medium">
            {timeLabel.split(':')[0]}
            <span className="text-[#3d8b74]">:</span>
            {timeLabel.split(':')[1] ?? '41'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => p.onLaunchApp('weather')}
          className="text-right active:opacity-75"
        >
          <p className="font-mono-nums text-[19px] font-medium">29°</p>
          <p className="text-[10.5px] opacity-55">Chennai</p>
        </button>
      </div>

      {/* Interactive Quick Controls Card */}
      <AuraPanel isLight={isLight} className="p-2.5 mb-4 grid grid-cols-4 gap-1.5">
        {[
          {
            label: 'Wi-Fi',
            icon: Wifi,
            on: systemState.wifi,
            toggle: () => p.onUpdateSystem({ wifi: !systemState.wifi }),
          },
          {
            label: 'Focus',
            icon: Shield,
            on: systemState.dnd,
            toggle: () => p.onUpdateSystem({ dnd: !systemState.dnd }),
          },
          {
            label: 'Lock',
            icon: Lock,
            on: Boolean(config.layoutLocked),
            toggle: () =>
              p.onUpdateConfig({ layoutLocked: !config.layoutLocked }),
          },
          {
            label: 'Tune',
            icon: SlidersHorizontal,
            on: false,
            toggle: () => p.onNavigate(21),
          },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              triggerHaptic(config);
              item.toggle();
            }}
            className={`py-2.5 rounded-xl flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${
              item.on
                ? isLight
                  ? 'bg-[#3e7e8b]/20 text-[#1b3a40]'
                  : 'bg-[#3e7e8b]/32 text-white'
                : isLight
                ? 'bg-black/5 text-slate-700'
                : 'bg-white/6 text-white/70'
            }`}
          >
            <item.icon size={15} />
            <span>{item.label}</span>
          </button>
        ))}
      </AuraPanel>

      {/* Dense 5-column Grid */}
      <div className="grid grid-cols-5 gap-y-4 gap-x-1.5">
        {APP_CATALOG.slice(0, 15).map((app) =>
          renderAppGridTile(
            app.id,
            { ...config, iconShape: 'circle' },
            importedPack,
            isLight,
            () => p.onLaunchApp(app.id),
            () => p.onNavigate(9, { appId: app.id }),
            40,
            false
          )
        )}
      </div>

      <div className="mt-auto space-y-2.5 pt-2">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label="Classic layout"
            onClick={() => p.onNavigate(1)}
            className={`h-1.5 w-1.5 rounded-full ${
              isLight ? 'bg-slate-900/25' : 'bg-white/30'
            }`}
          />
          <button
            type="button"
            aria-label="Alternative layout"
            onClick={() => p.onNavigate(2)}
            className={`h-1.5 w-5 rounded-full ${
              isLight ? 'bg-slate-900/70' : 'bg-white/80'
            }`}
          />
        </div>
        <AuraPanel
          isLight={isLight}
          className="px-3 py-2.5 rounded-full flex items-center justify-around"
        >
          {dockApps.map((id) =>
            renderAppGridTile(
              id,
              { ...config, iconShape: 'circle' },
              importedPack,
              isLight,
              () => p.onLaunchApp(id),
              () => p.onNavigate(9, { appId: id }),
              40,
              false
            )
          )}
          <button
            type="button"
            aria-label="Open app drawer"
            onClick={() => p.onNavigate(3)}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isLight ? 'bg-black/8' : 'bg-white/10 border border-white/10'
            }`}
          >
            <LayoutGrid size={16} />
          </button>
        </AuraPanel>
      </div>
    </div>
  );
}

function AppDrawerScreen(p: CoreScreensProps) {
  const [category, setCategory] = useState<AppCategory>('All');
  const apps = useMemo(
    () =>
      filterAndSortApps(APP_CATALOG, {
        query: '',
        category,
        sort: p.config.drawerSort,
        showHidden: p.config.showHiddenInDrawer,
        overrides: p.config.appOverrides,
      }),
    [category, p.config.drawerSort, p.config.showHiddenInDrawer, p.config.appOverrides]
  );

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="px-4 pt-1 pb-2 flex items-center gap-2">
        <AuraPanel
          isLight={p.isLight}
          onClick={() => p.onNavigate(4)}
          className="h-10 px-3.5 rounded-full flex items-center gap-2 flex-1"
        >
          <Search size={14} className="opacity-55" />
          <span className="text-[12.5px] opacity-60">
            Search {APP_CATALOG.length} apps…
          </span>
        </AuraPanel>
        <button
          type="button"
          aria-label="Launcher settings"
          onClick={() => p.onNavigate(30)}
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
            p.isLight ? 'bg-black/6' : 'bg-white/8'
          }`}
        >
          <Settings size={16} />
        </button>
      </div>

      {/* Category chips */}
      <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium shrink-0 transition-colors ${
              category === cat
                ? p.isLight
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-[#090b0e]'
                : p.isLight
                ? 'bg-black/6 text-slate-700'
                : 'bg-white/8 text-white/70'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll px-4 pb-4">
        <p className="text-[10.5px] uppercase tracking-wider opacity-45 mt-1 mb-2.5">
          Recent
        </p>
        <div className="grid grid-cols-4 gap-2 mb-4">
          {p.recentAppIds.slice(0, 4).map((id) =>
            renderAppGridTile(
              id,
              p.config,
              p.importedPack,
              p.isLight,
              () => p.onLaunchApp(id),
              () => p.onNavigate(9, { appId: id }),
              46
            )
          )}
        </div>

        <div className="flex items-center justify-between mb-2.5">
          <p className="text-[10.5px] uppercase tracking-wider opacity-45">
            {category === 'All' ? 'All Applications' : category} ({apps.length})
          </p>
          <button
            type="button"
            onClick={() => p.onNavigate(31)}
            className="text-[11px] text-[#3e7e8b] font-medium"
          >
            Manage
          </button>
        </div>

        <div className="grid grid-cols-4 gap-y-4 gap-x-2">
          {apps.map((app) =>
            renderAppGridTile(
              app.id,
              p.config,
              p.importedPack,
              p.isLight,
              () => p.onLaunchApp(app.id),
              () => p.onNavigate(9, { appId: app.id }),
              46
            )
          )}
        </div>
      </div>
    </div>
  );
}

function AppDrawerSearchScreen(p: CoreScreensProps) {
  const [query, setQuery] = useState(p.params.query ?? 'cal');
  const matches = useMemo(
    () =>
      filterAndSortApps(APP_CATALOG, {
        query,
        category: 'All',
        sort: 'az',
        showHidden: p.config.showHiddenInDrawer,
        overrides: p.config.appOverrides,
      }),
    [query, p.config.showHiddenInDrawer, p.config.appOverrides]
  );

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <AuraPanel
        isLight={p.isLight}
        className="h-11 px-3.5 rounded-full flex items-center gap-2 mb-3"
      >
        <Search size={15} className="text-[#3e7e8b] shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter installed apps…"
          autoFocus
          className="flex-1 bg-transparent outline-none text-[13px] min-w-0"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear query"
            onClick={() => setQuery('')}
            className="opacity-60 hover:opacity-100"
          >
            <X size={14} />
          </button>
        )}
      </AuraPanel>

      <p className="text-[11px] opacity-55 mb-2">
        {matches.length} matching {matches.length === 1 ? 'app' : 'apps'}
      </p>

      <div className="flex-1 overflow-y-auto custom-scroll space-y-2">
        {matches.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-[13px] opacity-65">No apps match “{query}”.</p>
            <AuraPrimaryBtn
              isLight={p.isLight}
              variant="ghost"
              onClick={() => p.onNavigate(44, { query })}
            >
              View Empty Search State
            </AuraPrimaryBtn>
          </div>
        ) : (
          <AuraPanel isLight={p.isLight} className="px-3 divide-y divide-white/8">
            {matches.map((app) => (
              <div
                key={app.id}
                className="py-2.5 flex items-center justify-between gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => p.onLaunchApp(app.id)}
                  className="flex items-center gap-3 flex-1 min-w-0 text-left"
                >
                  <AppIcon
                    app={app}
                    pack={p.config.iconPack}
                    shape={p.config.iconShape}
                    size={38}
                    accentColor={p.config.accentColor}
                    override={p.config.appOverrides[app.id]}
                    importedPack={p.importedPack}
                    showBadge={p.config.showBadges}
                    isLightWallpaper={p.isLight}
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium truncate">
                      {p.config.appOverrides[app.id]?.customName ?? app.name}
                    </p>
                    <p className="text-[11px] opacity-55">{app.category}</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => p.onNavigate(9, { appId: app.id })}
                  className="px-2.5 py-1 rounded-lg text-[11px] text-[#3e7e8b] font-medium bg-[#3e7e8b]/12"
                >
                  Info
                </button>
              </div>
            ))}
          </AuraPanel>
        )}
      </div>

      <button
        type="button"
        onClick={p.onBack}
        className={`mt-2 h-10 rounded-xl text-[12px] font-medium ${
          p.isLight ? 'bg-black/6' : 'bg-white/8'
        }`}
      >
        Done
      </button>
    </div>
  );
}

function GlobalSearchScreen(p: CoreScreensProps) {
  const [query, setQuery] = useState(p.params.query ?? '');
  const [scope, setScope] = useState(p.params.searchScope ?? 'All');

  const submitSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const res = runGlobalSearch(trimmed, p.config, scope);
    if (res.total === 0) {
      p.onNavigate(44, { query: trimmed });
    } else {
      p.onNavigate(6, { query: trimmed, searchScope: scope });
    }
  };

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Global Search"
        subtitle="Apps, settings & wallpapers"
        isLight={p.isLight}
        onBack={p.onBack}
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch(query);
        }}
        className="mb-3"
      >
        <AuraPanel
          isLight={p.isLight}
          className="h-11 px-3.5 rounded-full flex items-center gap-2"
        >
          <Search size={15} className="text-[#b0935a] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search aura, widgets, apps…"
            className="flex-1 bg-transparent outline-none text-[13px] min-w-0"
          />
          <button
            type="submit"
            className="px-2.5 py-1 rounded-full bg-[#3e7e8b] text-white text-[11px] font-medium"
          >
            Go
          </button>
        </AuraPanel>
      </form>

      <p className="text-[10.5px] uppercase tracking-wider opacity-45 mb-2">
        Scope
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {['All', 'Apps', 'Settings', 'Wallpapers'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setScope(s)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium ${
              scope === s
                ? p.isLight
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-[#090b0e]'
                : p.isLight
                ? 'bg-black/6 text-slate-700'
                : 'bg-white/8 text-white/75'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <p className="text-[10.5px] uppercase tracking-wider opacity-45 mb-2">
        Quick Searches
      </p>
      <AuraPanel
        isLight={p.isLight}
        className={`px-3 divide-y mb-4 ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        {[
          { label: 'Aura intensity settings', q: 'aura' },
          { label: 'Infinix GT 10 Pro / 120Hz motion', q: 'animation' },
          { label: 'Wallpapers', q: 'charcoal' },
          { label: 'Try zero-match query (Screen 44)', q: 'zzzqw' },
        ].map((item) => (
          <SettingNavRow
            key={item.label}
            label={item.label}
            isLight={p.isLight}
            onClick={() => submitSearch(item.q)}
          />
        ))}
      </AuraPanel>

      <p className="text-[10.5px] uppercase tracking-wider opacity-45 mb-2">
        Frequent Apps
      </p>
      <div className="grid grid-cols-4 gap-2">
        {['phone', 'mail', 'music', 'settings'].map((id) =>
          renderAppGridTile(
            id,
            p.config,
            p.importedPack,
            p.isLight,
            () => p.onLaunchApp(id),
            () => p.onNavigate(9, { appId: id }),
            44
          )
        )}
      </div>
    </div>
  );
}

function SearchResultsScreen(p: CoreScreensProps) {
  const query = p.params.query ?? 'aura';
  const scope = p.params.searchScope ?? 'All';
  const res = useMemo(
    () => runGlobalSearch(query, p.config, scope),
    [query, p.config, scope]
  );

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <div className="flex items-center gap-2 mb-3">
        <AuraPanel
          isLight={p.isLight}
          onClick={() => p.onNavigate(5, { query, searchScope: scope })}
          className="h-10 px-3.5 rounded-full flex items-center justify-between flex-1"
        >
          <span className="flex items-center gap-2 text-[12.5px]">
            <Search size={14} className="text-[#3e7e8b]" /> {query}
          </span>
          <span className="text-[10.5px] opacity-50">{res.total} found</span>
        </AuraPanel>
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll space-y-4 pb-2">
        {res.settings.length > 0 && (
          <div>
            <p className="text-[10.5px] uppercase tracking-wider opacity-45 mb-1.5">
              Settings & Customization
            </p>
            <AuraPanel
              isLight={p.isLight}
              className={`px-3 divide-y ${
                p.isLight ? 'divide-black/8' : 'divide-white/8'
              }`}
            >
              {res.settings.map((s) => (
                <SettingNavRow
                  key={s.id}
                  label={s.name}
                  sub={s.category}
                  isLight={p.isLight}
                  onClick={() => p.onNavigate(s.id)}
                />
              ))}
            </AuraPanel>
          </div>
        )}

        {res.wallpapers.length > 0 && (
          <div>
            <p className="text-[10.5px] uppercase tracking-wider opacity-45 mb-1.5">
              Wallpapers
            </p>
            <div className="grid grid-cols-2 gap-2">
              {res.wallpapers.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => p.onNavigate(14, { wallpaperId: w.id })}
                  className="aspect-[16/10] rounded-2xl overflow-hidden relative border border-white/15"
                >
                  {w.kind === 'image' ? (
                    <img
                      src={w.value}
                      alt={w.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{ background: w.value }}
                    />
                  )}
                  <span className="absolute inset-x-0 bottom-0 p-2 text-[10.5px] font-medium text-white bg-gradient-to-t from-black/80 to-transparent text-left">
                    {w.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {res.apps.length > 0 && (
          <div>
            <p className="text-[10.5px] uppercase tracking-wider opacity-45 mb-1.5">
              Applications
            </p>
            <AuraPanel
              isLight={p.isLight}
              className={`px-3 divide-y ${
                p.isLight ? 'divide-black/8' : 'divide-white/8'
              }`}
            >
              {res.apps.map((app) => (
                <SettingNavRow
                  key={app.id}
                  label={p.config.appOverrides[app.id]?.customName ?? app.name}
                  sub={app.category}
                  isLight={p.isLight}
                  onClick={() => p.onLaunchApp(app.id)}
                />
              ))}
            </AuraPanel>
          </div>
        )}

        {res.total === 0 && (
          <AuraPrimaryBtn
            isLight={p.isLight}
            onClick={() => p.onNavigate(44, { query })}
          >
            Open Empty Results Screen
          </AuraPrimaryBtn>
        )}
      </div>
    </div>
  );
}

function RecentAppsScreen(p: CoreScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Recent Apps"
        subtitle={`${p.recentAppIds.length} active sessions`}
        isLight={p.isLight}
        onBack={p.onBack}
        right={
          <button
            type="button"
            onClick={() => {
              p.onClearRecents();
              p.onNotify('Cleared recent apps');
            }}
            className="text-[11.5px] font-medium text-[#b0935a] flex items-center gap-1"
          >
            <Trash2 size={13} /> Clear
          </button>
        }
      />

      {p.recentAppIds.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 gap-3">
          <p className="text-[13.5px] font-semibold">All clear</p>
          <p className="text-[11.5px] opacity-55">
            Launch any app from your home screen or drawer to see it here.
          </p>
          <AuraPrimaryBtn isLight={p.isLight} onClick={() => p.onNavigate(1)}>
            Back to Home
          </AuraPrimaryBtn>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto custom-scroll space-y-3 pb-2">
          {p.recentAppIds.map((id) => {
            const app = APP_BY_ID[id];
            if (!app) return null;
            return (
              <AuraPanel key={id} isLight={p.isLight} className="p-3.5">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <AppIcon
                      app={app}
                      pack={p.config.iconPack}
                      shape={p.config.iconShape}
                      size={30}
                      accentColor={p.config.accentColor}
                      importedPack={p.importedPack}
                      showBadge={false}
                      isLightWallpaper={p.isLight}
                    />
                    <div>
                      <p className="text-[13px] font-semibold">{app.name}</p>
                      <p className="text-[10.5px] opacity-55">{app.category}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => p.onNavigate(9, { appId: id })}
                    className="text-[11px] opacity-65 hover:opacity-100"
                  >
                    Info
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => p.onLaunchApp(id)}
                  className="w-full h-24 rounded-2xl bg-gradient-to-br from-[#1d2e33] via-[#151b26] to-[#2c2536] p-3 flex flex-col justify-between text-left text-white active:scale-[0.98] transition-transform"
                >
                  <span className="text-[11px] opacity-70">Tap to resume</span>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium">{app.name}</span>
                    <Play size={14} className="text-[#b0935a]" />
                  </div>
                </button>
              </AuraPanel>
            );
          })}
        </div>
      )}
    </div>
  );
}

function OpenFolderScreen(p: CoreScreensProps) {
  const allFolders: FolderItem[] = p.config.pages.flatMap((pg) =>
    pg.filter((i): i is FolderItem => i.type === 'folder')
  );
  const folder =
    allFolders.find((f) => f.id === p.params.folderId) ?? allFolders[0];
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(folder?.name ?? 'Essentials');

  if (!folder) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-3">
        <Folder size={28} className="text-[#b0935a]" />
        <p className="text-[13px] font-semibold">No folders yet</p>
        <AuraPrimaryBtn isLight={p.isLight} onClick={p.onBack}>
          Back
        </AuraPrimaryBtn>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-5 py-6">
      <AuraPanel isLight={p.isLight} className="w-full p-5">
        <div className="flex items-center justify-between gap-2 mb-5">
          {editing ? (
            <form
              className="flex-1 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (nameDraft.trim()) p.onRenameFolder(folder.id, nameDraft.trim());
                setEditing(false);
              }}
            >
              <input
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                autoFocus
                className="flex-1 bg-white/10 rounded-lg px-2.5 py-1 text-[14px] outline-none"
              />
              <button
                type="submit"
                className="text-[12px] text-[#3e7e8b] font-semibold"
              >
                Save
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => {
                setNameDraft(folder.name);
                setEditing(true);
              }}
              className="flex items-center gap-2 text-left"
            >
              <Folder size={17} className="text-[#b0935a]" />
              <span className="font-display text-[17px] font-semibold">
                {folder.name}
              </span>
            </button>
          )}
          <span className="text-[11px] opacity-55">
            {folder.appIds.length} apps
          </span>
        </div>

        <div className="grid grid-cols-3 gap-y-5 gap-x-2">
          {folder.appIds.map((aid) => (
            <div key={aid} className="relative">
              {renderAppGridTile(
                aid,
                p.config,
                p.importedPack,
                p.isLight,
                () => p.onLaunchApp(aid),
                () => p.onNavigate(9, { appId: aid }),
                52
              )}
              <button
                type="button"
                aria-label={`Remove ${aid}`}
                onClick={() => p.onRemoveFromFolder(folder.id, aid)}
                className="absolute -top-1 right-2 w-4 h-4 rounded-full bg-black/75 text-white flex items-center justify-center border border-white/20"
              >
                <X size={9} />
              </button>
            </div>
          ))}
        </div>

        <div
          className={`mt-6 pt-3.5 border-t flex items-center justify-between text-[12px] ${
            p.isLight ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setNameDraft(folder.name);
              setEditing(true);
            }}
            className="opacity-70 hover:opacity-100"
          >
            Rename folder
          </button>
          <button
            type="button"
            onClick={() => p.onNavigate(3)}
            className="text-[#3e7e8b] font-medium flex items-center gap-1"
          >
            <Plus size={13} /> Browse apps
          </button>
        </div>
      </AuraPanel>

      <button
        type="button"
        onClick={p.onBack}
        className="mt-5 px-5 py-2 rounded-full bg-white/10 text-[12px] font-medium"
      >
        Close folder
      </button>
    </div>
  );
}

function AppInfoScreen(p: CoreScreensProps) {
  const appId = p.params.appId ?? 'music';
  const app = APP_BY_ID[appId] ?? APP_BY_ID.music;
  const ov = p.config.appOverrides[app.id] ?? {};
  const isHidden = Boolean(ov.hidden);

  const toggleHide = () => {
    p.onUpdateConfig({
      appOverrides: {
        ...p.config.appOverrides,
        [app.id]: { ...ov, hidden: !isHidden },
      },
    });
    p.onNotify(isHidden ? `${app.name} unhidden` : `${app.name} moved to Hidden Vault`);
  };

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="App Info"
        subtitle={app.category}
        isLight={p.isLight}
        onBack={p.onBack}
      />

      <div className="flex flex-col items-center text-center py-3 mb-3">
        <AppIcon
          app={app}
          pack={p.config.iconPack}
          shape={p.config.iconShape}
          size={68}
          accentColor={p.config.accentColor}
          override={ov}
          importedPack={p.importedPack}
          showBadge={p.config.showBadges}
          isLightWallpaper={p.isLight}
        />
        <h2 className="font-display text-[19px] font-semibold mt-2.5">
          {ov.customName ?? app.name}
        </h2>
        <p className="text-[11px] opacity-55 font-mono-nums mt-0.5">
          v4.2.1 · {120 + app.usageScore} MB · {app.category}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <button
          type="button"
          onClick={() => p.onLaunchApp(app.id)}
          className={`h-10 rounded-xl text-[12px] font-medium ${
            p.isLight ? 'bg-black/6' : 'bg-white/8 border border-white/10'
          }`}
        >
          Open
        </button>
        <button
          type="button"
          onClick={() => p.onNavigate(18, { appId: app.id })}
          className={`h-10 rounded-xl text-[12px] font-medium ${
            p.isLight ? 'bg-black/6' : 'bg-white/8 border border-white/10'
          }`}
        >
          Edit icon
        </button>
        <button
          type="button"
          onClick={() => p.onPinToHome(app.id)}
          className={`h-10 rounded-xl text-[12px] font-medium ${
            p.isLight ? 'bg-black/6' : 'bg-white/8 border border-white/10'
          }`}
        >
          Pin Home
        </button>
      </div>

      <AuraPanel
        isLight={p.isLight}
        className={`px-3.5 divide-y mb-4 ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        <SettingToggleRow
          label="Hide in app drawer"
          sub="Move to Protected Vault (Screen 32)"
          checked={isHidden}
          isLight={p.isLight}
          onChange={toggleHide}
        />
        <SettingToggleRow
          label="Notification badges"
          checked={p.config.showBadges}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ showBadges: v })}
        />
        <SettingNavRow
          label="Permissions"
          value="Audio, Storage"
          isLight={p.isLight}
          onClick={() => p.onNavigate(37)}
        />
        <SettingNavRow
          label="Hidden Vault"
          isLight={p.isLight}
          onClick={() => p.onNavigate(32)}
        />
      </AuraPanel>

      <div className="mt-auto">
        <AuraPrimaryBtn
          variant="danger"
          isLight={p.isLight}
          onClick={() => {
            p.onNotify(`System apps cannot be uninstalled in preview mode`);
          }}
        >
          Uninstall Application
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}
