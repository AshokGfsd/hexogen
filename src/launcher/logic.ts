import { DEFAULT_CONFIG, WALLPAPERS } from './defaults';
import {
  AppCategory,
  AppDefinition,
  AppOverride,
  CustomIconPack,
  DrawerSortId,
  FolderItem,
  HomeItem,
  IconPackId,
  IconShapeId,
  LauncherConfig,
  WallpaperOption,
} from './types';

export function getShapeStyle(shape: IconShapeId): {
  borderRadius?: string;
  clipPath?: string;
} {
  switch (shape) {
    case 'circle':
      return { borderRadius: '9999px' };
    case 'rounded':
      return { borderRadius: '20%' };
    case 'teardrop':
      return { borderRadius: '50% 50% 14% 50%' };
    case 'pebble':
      return { borderRadius: '38% 62% 56% 44% / 44% 38% 62% 56%' };
    case 'hexagon':
      return {
        clipPath: 'polygon(50% 2%, 95% 26%, 95% 74%, 50% 98%, 5% 74%, 5% 26%)',
      };
    case 'squircle':
    default:
      return { borderRadius: '28%' };
  }
}

export function resolveWallpaper(config: LauncherConfig): WallpaperOption {
  if (config.wallpaperId === 'custom' && config.customWallpaperUrl) {
    return {
      id: 'custom',
      name: 'Custom Photo',
      kind: 'custom',
      value: config.customWallpaperUrl,
      accentColor: config.accentColor,
      isLight: false,
    };
  }
  return (
    WALLPAPERS.find((w) => w.id === config.wallpaperId) ?? WALLPAPERS[0]
  );
}

export function resolveTextTone(config: LauncherConfig): 'light' | 'dark' {
  if (config.labelTone === 'light' || config.labelTone === 'dark') {
    return config.labelTone;
  }
  const wp = resolveWallpaper(config);
  if (config.wallpaperDim >= 26) return 'light';
  return wp.isLight ? 'dark' : 'light';
}

export function getAppDisplayName(
  app: AppDefinition,
  overrides: Record<string, AppOverride>,
  importedPack?: CustomIconPack | null
): string {
  const userOverride = overrides[app.id]?.customName?.trim();
  if (userOverride) return userOverride;
  const packOverride = importedPack?.overrides[app.id]?.label?.trim();
  if (packOverride) return packOverride;
  return app.name;
}

export function filterAndSortApps(
  apps: AppDefinition[],
  options: {
    query: string;
    category: AppCategory;
    sort: DrawerSortId;
    overrides: Record<string, AppOverride>;
    showHidden: boolean;
    importedPack?: CustomIconPack | null;
  }
): AppDefinition[] {
  const q = options.query.trim().toLowerCase();
  const filtered = apps.filter((app) => {
    const isHidden = Boolean(options.overrides[app.id]?.hidden);
    if (isHidden && !options.showHidden) return false;
    if (options.category !== 'All' && app.category !== options.category) {
      return false;
    }
    if (!q) return true;
    const displayName = getAppDisplayName(
      app,
      options.overrides,
      options.importedPack
    ).toLowerCase();
    return (
      displayName.includes(q) ||
      app.name.toLowerCase().includes(q) ||
      app.category.toLowerCase().includes(q)
    );
  });

  return [...filtered].sort((a, b) => {
    if (options.sort === 'usage') {
      return b.usageScore - a.usageScore;
    }
    const nameA = getAppDisplayName(
      a,
      options.overrides,
      options.importedPack
    ).toLowerCase();
    const nameB = getAppDisplayName(
      b,
      options.overrides,
      options.importedPack
    ).toLowerCase();
    if (options.sort === 'za') return nameB.localeCompare(nameA);
    return nameA.localeCompare(nameB);
  });
}

export function isAppPinnedOnHome(pages: HomeItem[][], appId: string): boolean {
  for (const page of pages) {
    for (const item of page) {
      if (item.type === 'app' && item.appId === appId) return true;
      if (item.type === 'folder' && item.appIds.includes(appId)) return true;
    }
  }
  return false;
}

export function pinAppToPage(
  pages: HomeItem[][],
  pageIndex: number,
  appId: string,
  slotId?: string
): HomeItem[][] {
  const targetIdx = Math.max(0, Math.min(pageIndex, pages.length - 1));
  return pages.map((page, idx) => {
    if (idx !== targetIdx) return page;
    if (page.some((it) => it.type === 'app' && it.appId === appId)) return page;
    return [
      ...page,
      { type: 'app', id: slotId ?? `slot-${appId}-${Date.now()}`, appId },
    ];
  });
}

export function removeHomeItem(
  pages: HomeItem[][],
  pageIndex: number,
  itemId: string
): HomeItem[][] {
  return pages.map((page, idx) =>
    idx === pageIndex ? page.filter((it) => it.id !== itemId) : page
  );
}

export function moveHomeItem(
  pages: HomeItem[][],
  pageIndex: number,
  fromIndex: number,
  toIndex: number
): HomeItem[][] {
  if (fromIndex === toIndex) return pages;
  return pages.map((page, idx) => {
    if (idx !== pageIndex) return page;
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= page.length ||
      toIndex >= page.length
    ) {
      return page;
    }
    const next = [...page];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    return next;
  });
}

export function mergeIntoFolder(
  pages: HomeItem[][],
  pageIndex: number,
  sourceId: string,
  targetId: string,
  folderName = 'Folder'
): HomeItem[][] {
  if (sourceId === targetId) return pages;
  return pages.map((page, idx) => {
    if (idx !== pageIndex) return page;
    const source = page.find((it) => it.id === sourceId);
    const target = page.find((it) => it.id === targetId);
    if (!source || !target || source.type !== 'app') return page;

    if (target.type === 'folder') {
      if (target.appIds.includes(source.appId)) {
        return page.filter((it) => it.id !== sourceId);
      }
      return page
        .filter((it) => it.id !== sourceId)
        .map((it) =>
          it.id === targetId
            ? { ...target, appIds: [...target.appIds, source.appId] }
            : it
        );
    }

    const folder: FolderItem = {
      type: 'folder',
      id: `folder-${Date.now()}`,
      name: folderName,
      appIds: [target.appId, source.appId],
    };

    return page
      .filter((it) => it.id !== sourceId)
      .map((it) => (it.id === targetId ? folder : it));
  });
}

export function removeAppFromFolder(
  pages: HomeItem[][],
  folderId: string,
  appId: string
): HomeItem[][] {
  return pages.map((page) => {
    const next: HomeItem[] = [];
    for (const item of page) {
      if (item.type !== 'folder' || item.id !== folderId) {
        next.push(item);
        continue;
      }
      const remaining = item.appIds.filter((id) => id !== appId);
      if (remaining.length === 0) {
        continue;
      }
      if (remaining.length === 1) {
        next.push({
          type: 'app',
          id: `slot-${remaining[0]}-${Date.now()}`,
          appId: remaining[0],
        });
      } else {
        next.push({ ...item, appIds: remaining });
      }
    }
    return next;
  });
}

export function renameFolder(
  pages: HomeItem[][],
  folderId: string,
  newName: string
): HomeItem[][] {
  const cleaned = newName.trim() || 'Folder';
  return pages.map((page) =>
    page.map((item) =>
      item.type === 'folder' && item.id === folderId
        ? { ...item, name: cleaned }
        : item
    )
  );
}

const VALID_PACK_IDS: IconPackId[] = [
  'studio',
  'linework',
  'glass',
  'matte',
  'dynamic',
  'pixel',
];

export function parseImportedIconPack(raw: string): {
  pack?: CustomIconPack;
  error?: string;
} {
  try {
    const parsed = JSON.parse(raw) as Partial<CustomIconPack>;
    if (!parsed || typeof parsed !== 'object') {
      return { error: 'Invalid icon pack file format.' };
    }
    if (!parsed.name || typeof parsed.name !== 'string') {
      return { error: 'Icon pack must include a "name" string.' };
    }
    const basePack: IconPackId =
      parsed.basePack && VALID_PACK_IDS.includes(parsed.basePack)
        ? parsed.basePack
        : 'studio';
    if (!parsed.overrides || typeof parsed.overrides !== 'object') {
      return { error: 'Icon pack must include an "overrides" object.' };
    }
    return {
      pack: {
        id:
          typeof parsed.id === 'string' && parsed.id.trim()
            ? parsed.id.trim()
            : `pack-${Date.now()}`,
        name: parsed.name.trim(),
        author: typeof parsed.author === 'string' ? parsed.author.trim() : undefined,
        basePack,
        overrides: parsed.overrides,
      },
    };
  } catch {
    return { error: 'Could not parse JSON. Check syntax and try again.' };
  }
}

export function parseImportedConfig(raw: string): {
  config?: LauncherConfig;
  error?: string;
} {
  try {
    const parsed = JSON.parse(raw) as Partial<LauncherConfig>;
    if (!parsed || typeof parsed !== 'object') {
      return { error: 'Backup must be a valid JSON object.' };
    }
    if (!Array.isArray(parsed.pages) || parsed.pages.length === 0) {
      return { error: 'Backup is missing home screen pages.' };
    }
    const merged: LauncherConfig = {
      ...DEFAULT_CONFIG,
      ...parsed,
      appOverrides:
        parsed.appOverrides && typeof parsed.appOverrides === 'object'
          ? parsed.appOverrides
          : {},
      importedPacks: Array.isArray(parsed.importedPacks)
        ? parsed.importedPacks
        : [],
      dockAppIds: Array.isArray(parsed.dockAppIds)
        ? parsed.dockAppIds.slice(0, 5)
        : DEFAULT_CONFIG.dockAppIds,
    };
    return { config: merged };
  } catch {
    return { error: 'Invalid JSON backup file.' };
  }
}

/**
 * Safe arithmetic expression evaluator (supports +, -, *, /, decimals, parentheses)
 * without using eval() or Function().
 */
export function evaluateExpression(expr: string): string {
  const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  if (!sanitized) return '0';
  if (!/^[0-9+\-*/().]+$/.test(sanitized)) return 'Error';

  let pos = 0;

  const peek = () => sanitized[pos];
  const consume = () => sanitized[pos++];

  const parseNumber = (): number => {
    let start = pos;
    while (pos < sanitized.length && /[0-9.]/.test(sanitized[pos])) {
      pos++;
    }
    const slice = sanitized.slice(start, pos);
    const num = Number(slice);
    if (!slice || Number.isNaN(num)) throw new Error('Invalid number');
    return num;
  };

  const parseFactor = (): number => {
    if (peek() === '+') {
      consume();
      return parseFactor();
    }
    if (peek() === '-') {
      consume();
      return -parseFactor();
    }
    if (peek() === '(') {
      consume();
      const val = parseExpression();
      if (peek() !== ')') throw new Error('Unmatched paren');
      consume();
      return val;
    }
    return parseNumber();
  };

  const parseTerm = (): number => {
    let left = parseFactor();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parseFactor();
      if (op === '*') left *= right;
      else {
        if (right === 0) throw new Error('Divide by zero');
        left /= right;
      }
    }
    return left;
  };

  const parseExpression = (): number => {
    let left = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      if (op === '+') left += right;
      else left -= right;
    }
    return left;
  };

  try {
    const result = parseExpression();
    if (pos !== sanitized.length || !Number.isFinite(result)) return 'Error';
    const rounded = Math.round(result * 1e10) / 1e10;
    return String(rounded);
  } catch {
    return 'Error';
  }
}

export function tintHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function getPageTransformStyle(
  transition: LauncherConfig['pageTransition'],
  pageIndex: number,
  currentPage: number
): {
  transform: string;
  opacity: number;
  transformOrigin?: string;
} {
  const delta = pageIndex - currentPage;
  if (delta === 0) {
    return { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 };
  }
  switch (transition) {
    case 'cube':
      return {
        transform: `perspective(900px) translate3d(${delta * 65}%, 0, -60px) rotateY(${delta > 0 ? 48 : -48}deg)`,
        opacity: 0,
        transformOrigin: delta > 0 ? 'left center' : 'right center',
      };
    case 'depth':
      return {
        transform:
          delta < 0
            ? 'translate3d(-18%, 0, 0) scale(0.86)'
            : 'translate3d(100%, 0, 0) scale(1)',
        opacity: delta < 0 ? 0 : 0.2,
      };
    case 'accordion':
      return {
        transform: `translate3d(${delta * 50}%, 0, 0) scaleX(0.65)`,
        opacity: 0,
        transformOrigin: delta > 0 ? 'left center' : 'right center',
      };
    case 'fade':
      return {
        transform: 'scale(0.96)',
        opacity: 0,
      };
    case 'slide':
    default:
      return {
        transform: `translate3d(${delta * 100}%, 0, 0)`,
        opacity: 0,
      };
  }
}
