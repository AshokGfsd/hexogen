import { APP_CATALOG, WALLPAPERS } from '../launcher/defaults';
import { LauncherConfig } from '../launcher/types';
import { SCREEN_CATALOG, ScreenSpec } from '../screens/screenCatalog';

export type ScreenId = number; // 1 to 46

export interface GT10ProSpec {
  model: string;
  resolution: string;
  aspectRatio: string;
  refreshRate: string;
  panel: string;
  chipset: string;
  os: string;
}

export const INFINIX_GT10_PRO_SPEC: GT10ProSpec = {
  model: 'Infinix GT 10 Pro (X6739)',
  resolution: '1080 × 2400 FHD+',
  aspectRatio: '20:9',
  refreshRate: '120Hz (60 / 90 / 120)',
  panel: '6.67″ 10-bit Flexible AMOLED',
  chipset: 'Dimensity 8050 · 8GB RAM',
  os: 'Android 13 · XOS 13 for GT',
};

export interface NavParams {
  query?: string;
  appId?: string;
  folderId?: string;
  wallpaperId?: string;
  packId?: string;
  widgetId?: 'clock' | 'weather' | 'music' | 'battery' | 'controls';
  searchScope?: string;
}

export function getScreenSpec(id: ScreenId): ScreenSpec {
  return (
    SCREEN_CATALOG.find((s) => s.id === id) ??
    SCREEN_CATALOG[0]
  );
}

export interface SearchGroupedResults {
  apps: typeof APP_CATALOG;
  settings: ScreenSpec[];
  wallpapers: typeof WALLPAPERS;
  total: number;
}

const SETTINGS_SCREENS = SCREEN_CATALOG.filter(
  (s) => s.id >= 10 && s.id <= 38
);

export function runGlobalSearch(
  query: string,
  config: LauncherConfig,
  scope: string = 'All'
): SearchGroupedResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { apps: [], settings: [], wallpapers: [], total: 0 };
  }

  const showApps = scope === 'All' || scope === 'Apps';
  const showSettings = scope === 'All' || scope === 'Settings';
  const showWallpapers = scope === 'All' || scope === 'Wallpapers' || scope === 'Files';

  const apps = showApps
    ? APP_CATALOG.filter((app) => {
        const ov = config.appOverrides[app.id];
        if (ov?.hidden && !config.showHiddenInDrawer) return false;
        const name = (ov?.customName ?? app.name).toLowerCase();
        return name.includes(q) || app.category.toLowerCase().includes(q);
      })
    : [];

  const settings = showSettings
    ? SETTINGS_SCREENS.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      )
    : [];

  const wallpapers = showWallpapers
    ? WALLPAPERS.filter((w) => w.name.toLowerCase().includes(q))
    : [];

  return {
    apps,
    settings,
    wallpapers,
    total: apps.length + settings.length + wallpapers.length,
  };
}
