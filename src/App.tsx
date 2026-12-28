import { useEffect, useMemo, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Moon,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import {
  DEFAULT_CONFIG,
  STORAGE_KEY,
  THEME_PRESETS,
} from './launcher/defaults';
import {
  mergeIntoFolder,
  moveHomeItem,
  pinAppToPage,
  removeAppFromFolder,
  removeHomeItem,
  renameFolder,
  resolveTextTone,
} from './launcher/logic';
import {
  AppOverride,
  CustomIconPack,
  IconPackId,
  LauncherConfig,
  QuickSystemState,
} from './launcher/types';
import { CustomizePanel, CustomizerTabId } from './components/CustomizePanel';
import { LauncherDevice } from './components/LauncherDevice';
import { AppEditModal } from './components/Modals';
import { AllScreensGallery } from './screens/AllScreensGallery';
import { MobileAppRuntime } from './mobile/MobileAppRuntime';
import { OfflineIndicator } from './pwa/OfflineIndicator';
import { PWAInstallButton } from './pwa/PWAInstallButton';

function loadSavedConfig(): LauncherConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<LauncherConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      appOverrides: parsed.appOverrides ?? {},
      importedPacks: Array.isArray(parsed.importedPacks)
        ? parsed.importedPacks
        : [],
      pages:
        Array.isArray(parsed.pages) && parsed.pages.length > 0
          ? parsed.pages
          : DEFAULT_CONFIG.pages,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<LauncherConfig>(loadSavedConfig);
  const [viewMode, setViewMode] = useState<'studio' | 'mobile' | 'gallery'>('mobile');
  const [studioDark, setStudioDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('vela-studio-dark');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [activeTab, setActiveTab] = useState<CustomizerTabId>('icons');
  const [currentPage, setCurrentPage] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAppId, setOpenAppId] = useState<string | null>(null);
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [editingTarget, setEditingTarget] = useState<{
    appId: string;
    pageIndex?: number;
    slotId?: string;
  } | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [packRevision, setPackRevision] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const [systemState, setSystemState] = useState<QuickSystemState>({
    wifi: true,
    bluetooth: true,
    dnd: false,
    sound: true,
    brightness: 94,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    const root = document.documentElement;
    if (studioDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('vela-studio-dark', String(studioDark));
    } catch {
      // ignore
    }
  }, [studioDark]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Keyboard shortcuts for smooth desktop navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'Escape') {
        if (editingTarget) setEditingTarget(null);
        else if (openAppId) setOpenAppId(null);
        else if (openFolderId) setOpenFolderId(null);
        else if (drawerOpen) setDrawerOpen(false);
        else if (fullscreen) setFullscreen(false);
      } else if (e.key === 'ArrowRight' && !drawerOpen && !openAppId) {
        setCurrentPage((p) => Math.min(config.pages.length - 1, p + 1));
      } else if (e.key === 'ArrowLeft' && !drawerOpen && !openAppId) {
        setCurrentPage((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    config.pages.length,
    drawerOpen,
    editingTarget,
    fullscreen,
    openAppId,
    openFolderId,
  ]);

  const importedPack: CustomIconPack | null = useMemo(() => {
    if (!config.activeImportedPackId) return null;
    return (
      config.importedPacks.find((p) => p.id === config.activeImportedPackId) ??
      null
    );
  }, [config.activeImportedPackId, config.importedPacks]);

  const isLightWallpaper = resolveTextTone(config) === 'dark';

  const updateConfig = (patch: Partial<LauncherConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const applyPreset = (presetId: string) => {
    const preset = THEME_PRESETS.find((t) => t.id === presetId);
    if (!preset) return;
    setConfig((prev) => ({
      ...prev,
      ...preset.patch,
      activeImportedPackId: null,
    }));
    setPackRevision((r) => r + 1);
    setToast(`Applied ${preset.name} preset`);
  };

  const handleSelectPack = (
    pack: IconPackId,
    importedPackId: string | null = null
  ) => {
    setConfig((prev) => ({
      ...prev,
      iconPack: pack,
      activeImportedPackId: importedPackId,
    }));
    setPackRevision((r) => r + 1);
  };

  const handleAddPage = () => {
    setConfig((prev) => {
      const nextPages = [...prev.pages, []];
      setCurrentPage(nextPages.length - 1);
      return { ...prev, pages: nextPages };
    });
    setToast('Added new home page');
  };

  const handleRemovePage = () => {
    setConfig((prev) => {
      if (prev.pages.length <= 1) return prev;
      const nextPages = prev.pages.filter((_, i) => i !== currentPage);
      setCurrentPage((p) => Math.min(p, nextPages.length - 1));
      return { ...prev, pages: nextPages };
    });
    setToast('Removed home page');
  };

  const handlePinToHome = (appId: string) => {
    setConfig((prev) => ({
      ...prev,
      pages: pinAppToPage(prev.pages, currentPage, appId),
    }));
    setToast('Pinned to home screen');
  };

  const handleSaveOverride = (appId: string, override: AppOverride) => {
    setConfig((prev) => ({
      ...prev,
      appOverrides: {
        ...prev.appOverrides,
        [appId]: override,
      },
    }));
    setPackRevision((r) => r + 1);
    setToast('Icon updated');
  };

  const handleResetOverride = (appId: string) => {
    setConfig((prev) => {
      const next = { ...prev.appOverrides };
      delete next[appId];
      return { ...prev, appOverrides: next };
    });
    setPackRevision((r) => r + 1);
    setToast('Icon reset to default');
  };

  const handleImportPack = (pack: CustomIconPack) => {
    setConfig((prev) => ({
      ...prev,
      importedPacks: [
        pack,
        ...prev.importedPacks.filter((p) => p.id !== pack.id),
      ],
      iconPack: pack.basePack,
      activeImportedPackId: pack.id,
    }));
    setPackRevision((r) => r + 1);
  };

  const handleDeleteImportedPack = (packId: string) => {
    setConfig((prev) => ({
      ...prev,
      importedPacks: prev.importedPacks.filter((p) => p.id !== packId),
      activeImportedPackId:
        prev.activeImportedPackId === packId ? null : prev.activeImportedPackId,
    }));
    setPackRevision((r) => r + 1);
    setToast('Removed imported icon pack');
  };

  const handleResetAll = () => {
    setConfig(DEFAULT_CONFIG);
    setCurrentPage(0);
    setDrawerOpen(false);
    setOpenAppId(null);
    setOpenFolderId(null);
    setPackRevision((r) => r + 1);
    setToast('Launcher reset to defaults');
  };

  const openSectionFromTopNav = (tab: CustomizerTabId) => {
    setViewMode('studio');
    setActiveTab(tab);
    if (window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-[#090B0E] text-slate-900 dark:text-slate-100">
      {/* Clean 3-zone Top Bar Contract */}
      {!fullscreen && (
        <header className="h-14 px-5 lg:px-6 bg-white/90 dark:bg-[#0c0f14]/92 backdrop-blur-md border-b border-slate-200 dark:border-white/8 flex items-center justify-between gap-8 shrink-0 z-20">
          {/* Zone 1: single-element wordmark */}
          <a
            href="#launcher"
            onClick={(e) => {
              e.preventDefault();
              setViewMode('studio');
              setOpenAppId(null);
              setDrawerOpen(false);
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            Vela Launcher
          </a>

          {/* Zone 2: concise single-line nav links */}
          <nav
            aria-label="Primary studio sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => openSectionFromTopNav('themes')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'studio' && activeTab === 'themes'
                  ? 'text-slate-900 dark:text-white'
                  : ''
              }`}
            >
              Aura Themes
            </button>
            <button
              type="button"
              onClick={() => openSectionFromTopNav('icons')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'studio' && activeTab === 'icons'
                  ? 'text-slate-900 dark:text-white'
                  : ''
              }`}
            >
              Icon Packs
            </button>
            <button
              type="button"
              onClick={() => openSectionFromTopNav('widgets')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'studio' && activeTab === 'widgets'
                  ? 'text-slate-900 dark:text-white'
                  : ''
              }`}
            >
              Widgets
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'mobile'
                  ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-[#3e7e8b]'
                  : ''
              }`}
            >
              Mobile App (46)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'gallery'
                  ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-[#b0935a]'
                  : ''
              }`}
            >
              Overview Grid
            </button>
          </nav>

          {/* Zone 3: install + 1 primary action */}
          <div className="shrink-0 flex items-center gap-2">
            <PWAInstallButton compact className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => {
                if (viewMode === 'mobile') setViewMode('studio');
                else if (viewMode === 'gallery') setViewMode('mobile');
                else setFullscreen(true);
              }}
              className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-[#0b0d11] text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Maximize2 size={13} />
              {viewMode === 'mobile'
                ? 'Studio Editor'
                : viewMode === 'gallery'
                ? 'Launch Mobile'
                : 'Full Preview'}
            </button>
          </div>
        </header>
      )}

      {/* Main Workspace */}
      {fullscreen ? (
        <main className="fixed inset-0 z-50 bg-[#090B0E]">
          <LauncherDevice
            config={config}
            importedPack={importedPack}
            systemState={systemState}
            currentPage={currentPage}
            drawerOpen={drawerOpen}
            openAppId={openAppId}
            openFolderId={openFolderId}
            isFullscreen
            packRevision={packRevision}
            onSystemChange={setSystemState}
            onChangePage={setCurrentPage}
            onSetDrawerOpen={setDrawerOpen}
            onLaunchApp={(id) => setOpenAppId(id)}
            onCloseApp={() => setOpenAppId(null)}
            onOpenFolder={setOpenFolderId}
            onRenameFolder={(id, name) =>
              setConfig((prev) => ({
                ...prev,
                pages: renameFolder(prev.pages, id, name),
              }))
            }
            onRemoveAppFromFolder={(folderId, appId) =>
              setConfig((prev) => ({
                ...prev,
                pages: removeAppFromFolder(prev.pages, folderId, appId),
              }))
            }
            onEditApp={(appId, pageIndex, slotId) =>
              setEditingTarget({ appId, pageIndex, slotId })
            }
            onPinToHome={handlePinToHome}
            onMoveItem={(pageIdx, fromIdx, toIdx) =>
              setConfig((prev) => ({
                ...prev,
                pages: moveHomeItem(prev.pages, pageIdx, fromIdx, toIdx),
              }))
            }
            onMergeIntoFolder={(pageIdx, srcId, tgtId) =>
              setConfig((prev) => ({
                ...prev,
                pages: mergeIntoFolder(prev.pages, pageIdx, srcId, tgtId),
              }))
            }
            onChangeDrawerSort={(sort) => updateConfig({ drawerSort: sort })}
            onToggleShowHidden={() =>
              updateConfig({ showHiddenInDrawer: !config.showHiddenInDrawer })
            }
            onOpenCustomizer={() => setFullscreen(false)}
          />
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            aria-label="Exit full preview"
            className="fixed top-4 right-4 z-50 h-9 px-3 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white text-xs font-medium backdrop-blur-md border border-white/15 inline-flex items-center gap-1.5"
          >
            <Minimize2 size={13} />
            Exit
          </button>
        </main>
      ) : viewMode === 'mobile' ? (
        <main className="flex-1 flex flex-col min-h-0">
          <MobileAppRuntime
            config={config}
            importedPack={importedPack}
            systemState={systemState}
            onUpdateConfig={updateConfig}
            onUpdateSystem={(patch) =>
              setSystemState((prev) => ({ ...prev, ...patch }))
            }
            onRenameFolder={(id, name) =>
              setConfig((prev) => ({
                ...prev,
                pages: renameFolder(prev.pages, id, name),
              }))
            }
            onRemoveFromFolder={(folderId, appId) =>
              setConfig((prev) => ({
                ...prev,
                pages: removeAppFromFolder(prev.pages, folderId, appId),
              }))
            }
            onPinToHome={handlePinToHome}
            onImportFullConfig={(next) => {
              setConfig(next);
              setCurrentPage(0);
              setPackRevision((r) => r + 1);
            }}
            onNotify={setToast}
          />
        </main>
      ) : viewMode === 'gallery' ? (
        <main className="flex-1">
          <AllScreensGallery
            auraPalette={config.auraPalette}
            auraIntensity={config.auraIntensity}
            auraEnabled={config.auraEnabled}
            onChangeAuraPalette={(p) => updateConfig({ auraPalette: p })}
            onChangeAuraIntensity={(v) => updateConfig({ auraIntensity: v })}
          />
        </main>
      ) : (
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_420px] min-h-0">
          {/* Interactive Launcher Stage */}
          <section className="relative flex flex-col items-center justify-center p-0 lg:py-4 lg:px-8 min-h-0">
            {/* Subtle workspace utility strip above device on desktop */}
            <div className="hidden lg:flex w-[374px] items-center justify-between mb-2.5 text-xs text-slate-500 dark:text-slate-400">
              <span>
                Pack: <strong className="text-slate-800 dark:text-slate-200 font-medium capitalize">{importedPack?.name ?? config.iconPack}</strong>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="capitalize">{config.iconShape}</span>
              </span>
              <button
                type="button"
                onClick={() => setStudioDark((v) => !v)}
                aria-label="Toggle studio dark mode"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
              >
                {studioDark ? <Sun size={13} /> : <Moon size={13} />}
                <span>{studioDark ? 'Light UI' : 'Dark UI'}</span>
              </button>
            </div>

            <LauncherDevice
              config={config}
              importedPack={importedPack}
              systemState={systemState}
              currentPage={currentPage}
              drawerOpen={drawerOpen}
              openAppId={openAppId}
              openFolderId={openFolderId}
              packRevision={packRevision}
              onSystemChange={setSystemState}
              onChangePage={setCurrentPage}
              onSetDrawerOpen={setDrawerOpen}
              onLaunchApp={(id) => setOpenAppId(id)}
              onCloseApp={() => setOpenAppId(null)}
              onOpenFolder={setOpenFolderId}
              onRenameFolder={(id, name) =>
                setConfig((prev) => ({
                  ...prev,
                  pages: renameFolder(prev.pages, id, name),
                }))
              }
              onRemoveAppFromFolder={(folderId, appId) =>
                setConfig((prev) => ({
                  ...prev,
                  pages: removeAppFromFolder(prev.pages, folderId, appId),
                }))
              }
              onEditApp={(appId, pageIndex, slotId) =>
                setEditingTarget({ appId, pageIndex, slotId })
              }
              onPinToHome={handlePinToHome}
              onMoveItem={(pageIdx, fromIdx, toIdx) =>
                setConfig((prev) => ({
                  ...prev,
                  pages: moveHomeItem(prev.pages, pageIdx, fromIdx, toIdx),
                }))
              }
              onMergeIntoFolder={(pageIdx, srcId, tgtId) =>
                setConfig((prev) => ({
                  ...prev,
                  pages: mergeIntoFolder(prev.pages, pageIdx, srcId, tgtId),
                }))
              }
              onChangeDrawerSort={(sort) => updateConfig({ drawerSort: sort })}
              onToggleShowHidden={() =>
                updateConfig({ showHiddenInDrawer: !config.showHiddenInDrawer })
              }
              onOpenCustomizer={() => {
                setActiveTab('themes');
                setMobileSheetOpen(true);
              }}
            />

            {/* Helpful drag hint on desktop */}
            <p className="hidden lg:block mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
              Drag icons to reorder · Shift-drop to create folder · Hover an icon to customize
            </p>

            {/* Mobile thumb-zone floating trigger to open bottom sheet customizer */}
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              aria-label="Customize launcher"
              className="lg:hidden fixed bottom-44 right-4 z-30 h-11 px-4 rounded-full bg-slate-900/90 dark:bg-white/95 text-white dark:text-slate-900 text-xs font-medium shadow-lg backdrop-blur-md border border-white/15 inline-flex items-center gap-1.5 active:scale-95 transition-transform"
            >
              <SlidersHorizontal size={14} />
              Customize
            </button>
          </section>

          {/* Desktop Customization Inspector */}
          <aside className="hidden lg:block h-[calc(100vh-56px)] sticky top-14 min-h-0">
            <CustomizePanel
              config={config}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onUpdate={updateConfig}
              onApplyPreset={applyPreset}
              onSelectPack={handleSelectPack}
              onAddPage={handleAddPage}
              onRemovePage={handleRemovePage}
              onImportPack={handleImportPack}
              onDeleteImportedPack={handleDeleteImportedPack}
              onImportConfig={(next) => {
                setConfig(next);
                setCurrentPage(0);
                setPackRevision((r) => r + 1);
              }}
              onResetAll={handleResetAll}
              onNotify={setToast}
            />
          </aside>
        </main>
      )}

      {/* Mobile Bottom Sheet Customizer */}
      {mobileSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm flex items-end"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="w-full h-[78vh] rounded-t-3xl overflow-hidden shadow-2xl animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <CustomizePanel
              config={config}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onUpdate={updateConfig}
              onApplyPreset={applyPreset}
              onSelectPack={handleSelectPack}
              onAddPage={handleAddPage}
              onRemovePage={handleRemovePage}
              onImportPack={handleImportPack}
              onDeleteImportedPack={handleDeleteImportedPack}
              onImportConfig={(next) => {
                setConfig(next);
                setCurrentPage(0);
                setPackRevision((r) => r + 1);
              }}
              onResetAll={handleResetAll}
              onNotify={setToast}
              onCloseMobile={() => setMobileSheetOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Per-App Custom Icon Editor Modal */}
      {editingTarget && (
        <AppEditModal
          appId={editingTarget.appId}
          config={config}
          importedPack={importedPack}
          isLightWallpaper={isLightWallpaper}
          onClose={() => setEditingTarget(null)}
          onSaveOverride={handleSaveOverride}
          onResetOverride={handleResetOverride}
          onRemoveFromHome={
            editingTarget.pageIndex !== undefined && editingTarget.slotId
              ? () => {
                  const pIdx = editingTarget.pageIndex!;
                  const sId = editingTarget.slotId!;
                  setConfig((prev) => ({
                    ...prev,
                    pages: removeHomeItem(prev.pages, pIdx, sId),
                  }));
                  setToast('Unpinned from home screen');
                }
              : undefined
          }
        />
      )}

      {/* Offline cached PWA banner */}
      <OfflineIndicator />

      {/* Transient toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium shadow-lg pointer-events-none"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
