import { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Pencil,
  Signal,
  Wifi,
} from 'lucide-react';
import { APP_BY_ID, AURA_PALETTES, FONT_OPTIONS } from '../launcher/defaults';
import {
  getAppDisplayName,
  getPageTransformStyle,
  getShapeStyle,
  resolveTextTone,
  resolveWallpaper,
} from '../launcher/logic';
import {
  CustomIconPack,
  FolderItem,
  HomeItem,
  LauncherConfig,
  QuickSystemState,
} from '../launcher/types';
import { AppIcon } from './AppIcon';
import { AppDrawer } from './AppDrawer';
import { MiniAppOverlay } from './MiniApps';
import { FolderModal } from './Modals';
import {
  BatteryWidget,
  ClockWidget,
  MusicWidget,
  QuickControlsWidget,
  SearchBarWidget,
  WeatherWidget,
} from './Widgets';

interface LauncherDeviceProps {
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  systemState: QuickSystemState;
  currentPage: number;
  drawerOpen: boolean;
  openAppId: string | null;
  openFolderId: string | null;
  isFullscreen?: boolean;
  packRevision: number;
  onSystemChange: (next: QuickSystemState) => void;
  onChangePage: (idx: number) => void;
  onSetDrawerOpen: (open: boolean) => void;
  onLaunchApp: (appId: string) => void;
  onCloseApp: () => void;
  onOpenFolder: (folderId: string | null) => void;
  onRenameFolder: (folderId: string, name: string) => void;
  onRemoveAppFromFolder: (folderId: string, appId: string) => void;
  onEditApp: (appId: string, removeFromPageIndex?: number, slotId?: string) => void;
  onPinToHome: (appId: string) => void;
  onMoveItem: (pageIndex: number, fromIndex: number, toIndex: number) => void;
  onMergeIntoFolder: (pageIndex: number, sourceId: string, targetId: string) => void;
  onChangeDrawerSort: (sort: LauncherConfig['drawerSort']) => void;
  onToggleShowHidden: () => void;
  onOpenCustomizer: () => void;
}

export function LauncherDevice({
  config,
  importedPack,
  systemState,
  currentPage,
  drawerOpen,
  openAppId,
  openFolderId,
  isFullscreen = false,
  packRevision,
  onSystemChange,
  onChangePage,
  onSetDrawerOpen,
  onLaunchApp,
  onCloseApp,
  onOpenFolder,
  onRenameFolder,
  onRemoveAppFromFolder,
  onEditApp,
  onPinToHome,
  onMoveItem,
  onMergeIntoFolder,
  onChangeDrawerSort,
  onToggleShowHidden,
  onOpenCustomizer,
}: LauncherDeviceProps) {
  const wallpaper = resolveWallpaper(config);
  const textTone = resolveTextTone(config);
  const isLightWp = textTone === 'dark';
  const labelColorClass = isLightWp
    ? 'text-slate-900 drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)]'
    : 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]';

  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const activeFolder: FolderItem | null = (() => {
    if (!openFolderId) return null;
    for (const page of config.pages) {
      const found = page.find(
        (it): it is FolderItem => it.type === 'folder' && it.id === openFolderId
      );
      if (found) return found;
    }
    return null;
  })();

  const dockStyleClasses = (() => {
    switch (config.dockStyle) {
      case 'hidden':
        return 'bg-transparent border-transparent shadow-none';
      case 'subtle':
        return isLightWp
          ? 'bg-white/35 border border-slate-900/8'
          : 'bg-slate-950/28 border border-white/10';
      case 'solid':
        return isLightWp
          ? 'bg-white/90 border border-slate-900/10 shadow-lg'
          : 'bg-[#11141a]/92 border border-white/12 shadow-lg';
      case 'glass':
      default:
        return isLightWp ? 'aura-surface-light' : 'aura-surface';
    }
  })();

  const activeAura =
    AURA_PALETTES.find((p) => p.id === config.auraPalette) ?? AURA_PALETTES[0];
  const activeFont =
    FONT_OPTIONS.find((f) => f.id === config.fontFamily)?.cssFamily ??
    FONT_OPTIONS[0].cssFamily;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -48 && currentPage < config.pages.length - 1) {
      onChangePage(currentPage + 1);
    } else if (dx > 48 && currentPage > 0) {
      onChangePage(currentPage - 1);
    }
  };

  const renderFolderPreview = (folder: FolderItem) => {
    const shapeStyle = getShapeStyle(config.iconShape);
    const previewSize = config.iconSize;
    return (
      <div
        className="p-1.5 grid grid-cols-2 gap-1 border backdrop-blur-xl shadow-md"
        style={{
          width: previewSize,
          height: previewSize,
          ...shapeStyle,
          backgroundColor: isLightWp
            ? 'rgba(255,255,255,0.62)'
            : 'rgba(15,23,42,0.52)',
          borderColor: isLightWp
            ? 'rgba(15,23,42,0.14)'
            : 'rgba(255,255,255,0.22)',
        }}
      >
        {folder.appIds.slice(0, 4).map((appId) => {
          const subApp = APP_BY_ID[appId];
          if (!subApp) return null;
          return (
            <AppIcon
              key={appId}
              app={subApp}
              pack={config.iconPack}
              shape={config.iconShape}
              size={Math.max(14, Math.floor((previewSize - 16) / 2))}
              accentColor={config.accentColor}
              showBadge={false}
              override={config.appOverrides[appId]}
              importedPack={importedPack}
              isLightWallpaper={isLightWp}
            />
          );
        })}
      </div>
    );
  };

  const renderHomeItem = (item: HomeItem, pageIdx: number, itemIdx: number) => {
    const isDropTarget = dragOverId === item.id && draggedId !== item.id;

    if (item.type === 'folder') {
      return (
        <div
          key={`${item.id}-${packRevision}`}
          draggable
          onDragStart={() => setDraggedId(item.id)}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverId(item.id);
          }}
          onDragLeave={() => setDragOverId(null)}
          onDrop={(e) => {
            e.preventDefault();
            if (draggedId && draggedId !== item.id) {
              onMergeIntoFolder(pageIdx, draggedId, item.id);
            }
            setDraggedId(null);
            setDragOverId(null);
          }}
          onDragEnd={() => {
            setDraggedId(null);
            setDragOverId(null);
          }}
          className={`flex flex-col items-center justify-start gap-1.5 animate-icon-pop ${
            isDropTarget ? 'scale-110 transition-transform' : ''
          }`}
          style={{ animationDelay: `${Math.min(itemIdx * 24, 180)}ms` }}
        >
          <button
            type="button"
            onClick={() => onOpenFolder(item.id)}
            aria-label={`Open folder ${item.name}`}
            className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl p-0.5"
          >
            {renderFolderPreview(item)}
            {config.showHomeLabels && (
              <span
                className={`font-medium text-center leading-tight truncate max-w-[74px] ${labelColorClass}`}
                style={{ fontSize: config.labelSize }}
              >
                {item.name}
              </span>
            )}
          </button>
        </div>
      );
    }

    const app = APP_BY_ID[item.appId];
    if (!app) return null;
    const label = getAppDisplayName(app, config.appOverrides, importedPack);

    return (
      <div
        key={`${item.id}-${packRevision}`}
        draggable
        onDragStart={() => setDraggedId(item.id)}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOverId(item.id);
        }}
        onDragLeave={() => setDragOverId(null)}
        onDrop={(e) => {
          e.preventDefault();
          if (draggedId && draggedId !== item.id) {
            if (e.shiftKey) {
              onMergeIntoFolder(pageIdx, draggedId, item.id);
            } else {
              const fromIdx = config.pages[pageIdx].findIndex(
                (x) => x.id === draggedId
              );
              if (fromIdx !== -1) {
                onMoveItem(pageIdx, fromIdx, itemIdx);
              }
            }
          }
          setDraggedId(null);
          setDragOverId(null);
        }}
        onDragEnd={() => {
          setDraggedId(null);
          setDragOverId(null);
        }}
        className={`group relative flex flex-col items-center justify-start gap-1.5 animate-icon-pop ${
          isDropTarget ? 'scale-110 ring-2 ring-blue-400/70 rounded-2xl' : ''
        }`}
        style={{ animationDelay: `${Math.min(itemIdx * 24, 180)}ms` }}
      >
        <button
          type="button"
          onClick={() => onLaunchApp(app.id)}
          aria-label={`Launch ${label}`}
          className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl p-0.5 cursor-pointer"
        >
          <AppIcon
            app={app}
            pack={config.iconPack}
            shape={config.iconShape}
            size={config.iconSize}
            accentColor={config.accentColor}
            showBadge={config.showBadges}
            override={config.appOverrides[app.id]}
            importedPack={importedPack}
            isLightWallpaper={isLightWp}
          />
          {config.showHomeLabels && (
            <span
              className={`font-medium text-center leading-tight truncate max-w-[74px] ${labelColorClass}`}
              style={{ fontSize: config.labelSize }}
            >
              {label}
            </span>
          )}
        </button>

        {/* Subtle edit icon on hover for easy per-app customization */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEditApp(app.id, pageIdx, item.id);
          }}
          aria-label={`Edit ${label} icon`}
          title={`Customize ${label}`}
          className="absolute -top-1 right-0.5 w-5 h-5 rounded-full bg-slate-900/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-blue-600"
        >
          <Pencil size={10} />
        </button>
      </div>
    );
  };

  const dockApps = config.dockAppIds.slice(0, config.dockCount);
  const openAppDef = openAppId ? APP_BY_ID[openAppId] : null;
  const [statusNow, setStatusNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setStatusNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const nowStr = `${statusNow.getHours() % 12 || 12}:${String(statusNow.getMinutes()).padStart(2, '0')}`;

  const frameClass = isFullscreen
    ? 'w-full h-full rounded-none border-0 shadow-none'
    : 'w-full h-[calc(100dvh-56px)] rounded-none border-0 shadow-none lg:w-[374px] lg:h-[calc(100vh-146px)] lg:max-h-[736px] lg:min-h-[580px] lg:rounded-[40px] lg:border-[7px] lg:border-slate-900 dark:lg:border-slate-800 lg:shadow-[0_24px_60px_-18px_rgba(15,23,42,0.36)]';

  return (
    <div
      data-testid="launcher-screen"
      data-icon-pack={config.iconPack}
      data-icon-shape={config.iconShape}
      data-page={currentPage}
      className={`relative overflow-hidden select-none flex flex-col ${frameClass} ${
        config.reducedMotion ? 'reduced-motion' : ''
      }`}
      style={{
        ['--anim-scale' as string]: config.reducedMotion
          ? 0.01
          : config.animationSpeed,
        ['--aura-intensity' as string]: config.auraEnabled
          ? config.auraIntensity / 100
          : 0,
        ['--aura-c1' as string]: activeAura.colors[0],
        ['--aura-c2' as string]: activeAura.colors[1],
        ['--aura-c3' as string]: activeAura.colors[2],
        ['--aura-c4' as string]: activeAura.colors[3],
        ['--aura-c5' as string]: activeAura.colors[4],
        fontFamily: activeFont,
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Wallpaper Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {wallpaper.kind === 'image' || wallpaper.kind === 'custom' ? (
          <img
            src={wallpaper.value}
            alt={wallpaper.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-300"
            style={{
              filter: config.wallpaperBlur > 0 ? `blur(${config.wallpaperBlur}px)` : undefined,
              transform: config.wallpaperBlur > 0 ? 'scale(1.08)' : undefined,
            }}
          />
        ) : (
          <div
            className="w-full h-full transition-all duration-500"
            style={{
              background: wallpaper.value,
              filter: config.wallpaperBlur > 0 ? `blur(${config.wallpaperBlur}px)` : undefined,
            }}
          />
        )}
        {/* Wallpaper dim & quick-brightness veil */}
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            backgroundColor: '#020617',
            opacity: Math.min(
              0.82,
              config.wallpaperDim / 100 + (100 - systemState.brightness) / 140
            ),
          }}
        />
      </div>

      {/* Status Bar */}
      {config.showStatusBar && (
        <div
          className={`relative z-10 h-9 px-6 flex items-center justify-between text-[11px] font-semibold shrink-0 ${
            isLightWp ? 'text-slate-900' : 'text-white'
          }`}
        >
          <span className="font-mono-nums">{nowStr}</span>
          <div className="flex items-center gap-1.5">
            <Signal size={12} />
            {systemState.wifi && <Wifi size={12} />}
            <BatteryCharging size={14} />
          </div>
        </div>
      )}

      {/* Main Home Content */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pt-2 pb-3 min-h-0">
        {/* Top Widgets */}
        <div className="space-y-2.5 shrink-0 mb-3">
          {config.searchStyle !== 'hidden' && config.searchPosition === 'top' && (
            <SearchBarWidget
              style={config.searchStyle}
              tone={textTone}
              onOpenSearch={() => onSetDrawerOpen(true)}
            />
          )}
          {config.showClockWidget && (
            <ClockWidget
              style={config.clockStyle}
              tone={textTone}
              accentColor={config.accentColor}
              onClick={() => onLaunchApp('clock')}
            />
          )}
          {config.showWeatherWidget && (
            <WeatherWidget
              tone={textTone}
              onClick={() => onLaunchApp('weather')}
            />
          )}
          {config.showMusicWidget && (
            <MusicWidget
              tone={textTone}
              accentColor={config.accentColor}
              onOpenApp={() => onLaunchApp('music')}
            />
          )}
          {config.showQuickControlsWidget && (
            <QuickControlsWidget
              tone={textTone}
              accentColor={config.accentColor}
              state={systemState}
              onChange={onSystemChange}
            />
          )}
          {config.showBatteryWidget && (
            <BatteryWidget tone={textTone} accentColor={config.accentColor} />
          )}
        </div>

        {/* Paginated Home Screen Icon Grid */}
        <div className="relative flex-1 min-h-0 overflow-hidden">
          {config.pages.map((pageItems, pIdx) => {
            const tx = getPageTransformStyle(
              config.pageTransition,
              pIdx,
              currentPage
            );
            const isCurrent = pIdx === currentPage;
            return (
              <div
                key={`page-${pIdx}`}
                aria-hidden={!isCurrent}
                className={`absolute inset-0 overflow-y-auto no-scrollbar ${
                  isCurrent ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  transform: tx.transform,
                  opacity: tx.opacity,
                  transformOrigin: tx.transformOrigin,
                  transition: config.reducedMotion
                    ? 'none'
                    : `transform calc(360ms * ${config.animationSpeed}) var(--launcher-ease), opacity calc(300ms * ${config.animationSpeed}) ease`,
                }}
              >
                <div
                  className="grid content-start pt-1"
                  style={{
                    gridTemplateColumns: `repeat(${config.columns}, minmax(0, 1fr))`,
                    columnGap: `${config.gridGapX}px`,
                    rowGap: `${config.gridGapY}px`,
                  }}
                >
                  {pageItems.map((item, idx) =>
                    renderHomeItem(item, pIdx, idx)
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Page Indicator + Navigation Arrows */}
        {config.indicatorStyle !== 'hidden' && (
          <div className="flex items-center justify-center gap-3 py-2 shrink-0">
            <button
              type="button"
              aria-label="Previous home page"
              disabled={currentPage === 0}
              onClick={() => onChangePage(Math.max(0, currentPage - 1))}
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-opacity disabled:opacity-25 ${
                isLightWp
                  ? 'text-slate-800 hover:bg-slate-900/10'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <ChevronLeft size={14} />
            </button>

            {config.indicatorStyle === 'numbers' ? (
              <span
                className={`font-mono-nums text-[11px] font-medium px-2 py-0.5 rounded-full backdrop-blur-md ${
                  isLightWp
                    ? 'bg-white/50 text-slate-800'
                    : 'bg-slate-950/35 text-white'
                }`}
              >
                {currentPage + 1} / {config.pages.length}
              </span>
            ) : (
              <div className="flex items-center gap-1.5">
                {config.pages.map((_, idx) => {
                  const active = idx === currentPage;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Go to page ${idx + 1}`}
                      onClick={() => onChangePage(idx)}
                      className={`transition-all duration-200 ${
                        config.indicatorStyle === 'bar'
                          ? active
                            ? 'w-6 h-1.5 rounded-full'
                            : 'w-2.5 h-1.5 rounded-full opacity-45'
                          : active
                          ? 'w-2 h-2 rounded-full'
                          : 'w-1.5 h-1.5 rounded-full opacity-45'
                      }`}
                      style={{
                        backgroundColor: isLightWp ? '#0f172a' : '#ffffff',
                      }}
                    />
                  );
                })}
              </div>
            )}

            <button
              type="button"
              aria-label="Next home page"
              disabled={currentPage >= config.pages.length - 1}
              onClick={() =>
                onChangePage(Math.min(config.pages.length - 1, currentPage + 1))
              }
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-opacity disabled:opacity-25 ${
                isLightWp
                  ? 'text-slate-800 hover:bg-slate-900/10'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}

        {/* Dock Search Bar */}
        {config.searchStyle !== 'hidden' && config.searchPosition === 'dock' && (
          <div className="mb-2.5 shrink-0">
            <SearchBarWidget
              style={config.searchStyle}
              tone={textTone}
              onOpenSearch={() => onSetDrawerOpen(true)}
            />
          </div>
        )}

        {/* Dock */}
        <div
          className={`shrink-0 px-3 py-2.5 transition-all duration-300 ${dockStyleClasses}`}
          style={{ borderRadius: `${config.dockRadius}px` }}
        >
          <div
            className="grid items-center justify-items-center gap-2"
            style={{
              gridTemplateColumns: `repeat(${dockApps.length + 1}, minmax(0, 1fr))`,
            }}
          >
            {dockApps.map((appId, idx) => {
              const app = APP_BY_ID[appId];
              if (!app) return null;
              const label = getAppDisplayName(
                app,
                config.appOverrides,
                importedPack
              );
              return (
                <button
                  key={`${appId}-${packRevision}`}
                  type="button"
                  onClick={() => onLaunchApp(appId)}
                  aria-label={`Launch ${label}`}
                  className="flex flex-col items-center gap-1 active:scale-90 transition-transform animate-icon-pop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                  style={{ animationDelay: `${idx * 25}ms` }}
                >
                  <AppIcon
                    app={app}
                    pack={config.iconPack}
                    shape={config.iconShape}
                    size={Math.max(42, Math.min(config.iconSize - 2, 54))}
                    accentColor={config.accentColor}
                    showBadge={config.showBadges}
                    override={config.appOverrides[appId]}
                    importedPack={importedPack}
                    isLightWallpaper={isLightWp}
                  />
                  {config.showDockLabels && (
                    <span
                      className={`text-[10px] font-medium truncate max-w-[60px] ${labelColorClass}`}
                    >
                      {label}
                    </span>
                  )}
                </button>
              );
            })}

            {/* App Drawer trigger inside dock */}
            <button
              type="button"
              onClick={() => onSetDrawerOpen(true)}
              aria-label="Open app drawer"
              className="flex flex-col items-center gap-1 active:scale-90 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
            >
              <div
                className={`flex items-center justify-center border backdrop-blur-md transition-colors ${
                  isLightWp
                    ? 'bg-slate-900/12 border-slate-900/15 text-slate-900 hover:bg-slate-900/20'
                    : 'bg-white/15 border-white/25 text-white hover:bg-white/25'
                }`}
                style={{
                  width: Math.max(42, Math.min(config.iconSize - 2, 54)),
                  height: Math.max(42, Math.min(config.iconSize - 2, 54)),
                  ...getShapeStyle(config.iconShape),
                }}
              >
                <LayoutGrid size={22} />
              </div>
              {config.showDockLabels && (
                <span
                  className={`text-[10px] font-medium truncate max-w-[60px] ${labelColorClass}`}
                >
                  Apps
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Home gesture bar */}
        <button
          type="button"
          onClick={() => {
            if (openAppId) onCloseApp();
            else if (drawerOpen) onSetDrawerOpen(false);
            else onSetDrawerOpen(true);
          }}
          aria-label="Home gesture bar"
          className="mt-2 mx-auto w-28 h-1 rounded-full opacity-55 hover:opacity-90 transition-opacity shrink-0"
          style={{ backgroundColor: isLightWp ? '#0f172a' : '#ffffff' }}
        />
      </div>

      {/* Folder Modal */}
      {activeFolder && (
        <FolderModal
          folder={activeFolder}
          config={config}
          importedPack={importedPack}
          isLightWallpaper={isLightWp}
          onClose={() => onOpenFolder(null)}
          onRename={(name) => onRenameFolder(activeFolder.id, name)}
          onLaunchApp={(appId) => {
            onOpenFolder(null);
            onLaunchApp(appId);
          }}
          onRemoveApp={(appId) => onRemoveAppFromFolder(activeFolder.id, appId)}
        />
      )}

      {/* App Drawer Overlay */}
      {drawerOpen && (
        <AppDrawer
          config={config}
          importedPack={importedPack}
          isLightWallpaper={isLightWp}
          onClose={() => onSetDrawerOpen(false)}
          onLaunchApp={(appId) => {
            onSetDrawerOpen(false);
            onLaunchApp(appId);
          }}
          onEditApp={(appId) => onEditApp(appId)}
          onPinToHome={onPinToHome}
          onChangeSort={onChangeDrawerSort}
          onToggleShowHidden={onToggleShowHidden}
        />
      )}

      {/* Mini App Overlay */}
      {openAppDef && (
        <MiniAppOverlay
          app={openAppDef}
          displayName={getAppDisplayName(
            openAppDef,
            config.appOverrides,
            importedPack
          )}
          accentColor={config.accentColor}
          launchAnimation={config.launchAnimation}
          onClose={onCloseApp}
          onOpenSettings={onOpenCustomizer}
        />
      )}
    </div>
  );
}
