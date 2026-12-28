import { useMemo, useState } from 'react';
import { Eye, EyeOff, Pencil, Pin, Search, X } from 'lucide-react';
import { APP_CATALOG } from '../launcher/defaults';
import {
  filterAndSortApps,
  getAppDisplayName,
  isAppPinnedOnHome,
} from '../launcher/logic';
import {
  AppCategory,
  CustomIconPack,
  DrawerSortId,
  LauncherConfig,
} from '../launcher/types';
import { AppIcon } from './AppIcon';

const CATEGORIES: AppCategory[] = [
  'All',
  'Social',
  'Media',
  'Tools',
  'Productivity',
  'Finance',
];

interface AppDrawerProps {
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  isLightWallpaper: boolean;
  onClose: () => void;
  onLaunchApp: (appId: string) => void;
  onEditApp: (appId: string) => void;
  onPinToHome: (appId: string) => void;
  onChangeSort: (sort: DrawerSortId) => void;
  onToggleShowHidden: () => void;
}

export function AppDrawer({
  config,
  importedPack,
  isLightWallpaper,
  onClose,
  onLaunchApp,
  onEditApp,
  onPinToHome,
  onChangeSort,
  onToggleShowHidden,
}: AppDrawerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AppCategory>('All');

  const apps = useMemo(
    () =>
      filterAndSortApps(APP_CATALOG, {
        query,
        category,
        sort: config.drawerSort,
        overrides: config.appOverrides,
        showHidden: config.showHiddenInDrawer,
        importedPack,
      }),
    [
      query,
      category,
      config.drawerSort,
      config.appOverrides,
      config.showHiddenInDrawer,
      importedPack,
    ]
  );

  const hiddenCount = useMemo(
    () =>
      Object.values(config.appOverrides).filter((o) => Boolean(o.hidden)).length,
    [config.appOverrides]
  );

  const animClass =
    config.drawerAnimation === 'fade'
      ? 'animate-drawer-fade'
      : config.drawerAnimation === 'reveal'
      ? 'animate-drawer-reveal'
      : 'animate-drawer-slide';

  return (
    <div
      role="dialog"
      aria-label="App Drawer"
      className={`absolute inset-0 z-30 flex flex-col bg-slate-950/88 backdrop-blur-2xl text-white ${animClass}`}
    >
      {/* Top search & close */}
      <div className="px-4 pt-4 pb-2 flex items-center gap-2 shrink-0">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none"
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search installed apps…"
            aria-label="Search app drawer"
            className="w-full h-10 pl-9 pr-8 rounded-full bg-white/10 border border-white/12 text-xs text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close app drawer"
          className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Category tabs */}
      <div className="px-4 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-white text-slate-900'
                  : 'bg-white/8 text-white/75 hover:bg-white/16 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sort & hidden row */}
      <div className="px-4 pb-2.5 flex items-center justify-between text-[11px] text-white/60 border-b border-white/10 shrink-0">
        <span>{apps.length} apps</span>
        <div className="flex items-center gap-3">
          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={onToggleShowHidden}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              {config.showHiddenInDrawer ? (
                <Eye size={12} />
              ) : (
                <EyeOff size={12} />
              )}
              <span>
                {config.showHiddenInDrawer ? 'Hide' : 'Show'} {hiddenCount} hidden
              </span>
            </button>
          )}
          <select
            value={config.drawerSort}
            aria-label="Sort apps"
            onChange={(e) => onChangeSort(e.target.value as DrawerSortId)}
            className="bg-transparent text-white/80 hover:text-white focus:outline-none cursor-pointer"
          >
            <option value="az" className="bg-slate-900 text-white">
              A – Z
            </option>
            <option value="za" className="bg-slate-900 text-white">
              Z – A
            </option>
            <option value="usage" className="bg-slate-900 text-white">
              Most used
            </option>
          </select>
        </div>
      </div>

      {/* App grid */}
      <div className="flex-1 overflow-y-auto custom-scroll p-4">
        {apps.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12">
            <p className="text-sm font-medium text-white/85">No apps found</p>
            <p className="text-xs text-white/50 mt-1">
              Try a different keyword or switch category.
            </p>
            {(query || category !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-4 px-4 py-2 rounded-full bg-white/12 hover:bg-white/20 text-xs font-medium text-white transition-colors"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div
            className="grid gap-y-5 gap-x-2"
            style={{
              gridTemplateColumns: `repeat(${Math.min(config.columns, 4)}, minmax(0, 1fr))`,
            }}
          >
            {apps.map((app) => {
              const displayName = getAppDisplayName(
                app,
                config.appOverrides,
                importedPack
              );
              const isHidden = Boolean(config.appOverrides[app.id]?.hidden);
              const pinned = isAppPinnedOnHome(config.pages, app.id);

              return (
                <div
                  key={app.id}
                  className={`group flex flex-col items-center gap-1.5 relative ${
                    isHidden ? 'opacity-50' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onLaunchApp(app.id)}
                    aria-label={`Launch ${displayName}`}
                    className="flex flex-col items-center gap-1.5 transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-xl p-1"
                  >
                    <AppIcon
                      app={app}
                      pack={config.iconPack}
                      shape={config.iconShape}
                      size={Math.min(config.iconSize, 52)}
                      accentColor={config.accentColor}
                      showBadge={config.showBadges}
                      override={config.appOverrides[app.id]}
                      importedPack={importedPack}
                      isLightWallpaper={isLightWallpaper}
                    />
                    <span className="text-[11px] font-medium text-white/90 text-center leading-tight line-clamp-1 max-w-[72px]">
                      {displayName}
                    </span>
                  </button>

                  {/* Quick hover/focus actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                    {!pinned && (
                      <button
                        type="button"
                        onClick={() => onPinToHome(app.id)}
                        aria-label={`Pin ${displayName} to home screen`}
                        title="Pin to home"
                        className="w-6 h-6 rounded-full bg-white/15 hover:bg-blue-600 flex items-center justify-center transition-colors"
                      >
                        <Pin size={11} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onEditApp(app.id)}
                      aria-label={`Customize ${displayName}`}
                      title="Customize icon"
                      className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors"
                    >
                      <Pencil size={11} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
