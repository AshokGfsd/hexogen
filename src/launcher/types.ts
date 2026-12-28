export type IconPackId =
  | 'studio'
  | 'linework'
  | 'glass'
  | 'matte'
  | 'dynamic'
  | 'pixel';

export type IconShapeId =
  | 'squircle'
  | 'circle'
  | 'rounded'
  | 'teardrop'
  | 'pebble'
  | 'hexagon';

export type PageTransitionId =
  | 'slide'
  | 'cube'
  | 'depth'
  | 'accordion'
  | 'fade';

export type DrawerAnimationId = 'slide' | 'fade' | 'reveal';

export type LaunchAnimationId = 'zoom' | 'rise' | 'flip';

export type DockStyleId = 'glass' | 'solid' | 'subtle' | 'hidden';

export type ClockStyleId = 'minimal' | 'editorial' | 'analog' | 'dual';

export type SearchStyleId = 'pill' | 'bar' | 'minimal' | 'hidden';

export type SearchPositionId = 'top' | 'dock';

export type IndicatorStyleId = 'dots' | 'bar' | 'numbers' | 'hidden';

export type AppCategory =
  | 'All'
  | 'Social'
  | 'Media'
  | 'Tools'
  | 'Productivity'
  | 'Finance';

export type DrawerSortId = 'az' | 'za' | 'usage';

export type GlyphName =
  | 'phone'
  | 'message'
  | 'globe'
  | 'camera'
  | 'image'
  | 'music'
  | 'calendar'
  | 'clock'
  | 'calculator'
  | 'note'
  | 'cloud'
  | 'map'
  | 'mail'
  | 'folder'
  | 'settings'
  | 'headphones'
  | 'wallet'
  | 'activity'
  | 'users'
  | 'languages'
  | 'mic'
  | 'book'
  | 'compass'
  | 'video'
  | 'star'
  | 'zap'
  | 'shield'
  | 'heart'
  | 'terminal'
  | 'bookmark';

export interface AppDefinition {
  id: string;
  name: string;
  category: Exclude<AppCategory, 'All'>;
  glyph: GlyphName;
  primaryColor: string;
  secondaryColor: string;
  badgeCount?: number;
  usageScore: number;
  miniApp?: 'calculator' | 'notes' | 'clock' | 'music' | 'weather' | 'settings' | 'photos' | 'calendar' | 'browser' | 'generic';
}

export interface AppOverride {
  customName?: string;
  customGlyph?: GlyphName;
  customColor?: string;
  customPack?: IconPackId;
  customImageUrl?: string; // Data URL for uploaded PNG/SVG/JPG icon
  hidden?: boolean;
}

export interface FolderItem {
  type: 'folder';
  id: string;
  name: string;
  appIds: string[];
  color?: string;
}

export interface AppSlotItem {
  type: 'app';
  id: string;
  appId: string;
}

export type HomeItem = AppSlotItem | FolderItem;

export interface WallpaperOption {
  id: string;
  name: string;
  kind: 'image' | 'gradient' | 'custom';
  value: string; // URL path or CSS background gradient
  accentColor: string;
  isLight: boolean;
}

export interface CustomIconPack {
  id: string;
  name: string;
  author?: string;
  basePack: IconPackId;
  overrides: Record<string, { color?: string; glyph?: GlyphName; label?: string }>;
}

export type AuraPaletteId = 'classic' | 'emerald' | 'twilight' | 'amber' | 'mono';

export type LauncherFontId =
  | 'jakarta'
  | 'bricolage'
  | 'dm-sans'
  | 'manrope';

export type GestureActionId =
  | 'drawer'
  | 'search'
  | 'notifications'
  | 'quick-settings'
  | 'none';

export type HomeEffectId = 'parallax' | 'vignette' | 'ambient-edge' | 'clean';

export type DisplayModeId = 'dark' | 'oled' | 'light' | 'system';

export type HomeLayoutId = 'classic' | 'compact';

export type RefreshRateId = 'auto' | '60' | '90' | '120';

export type AutoLockTimerId = 'immediate' | '1m' | '5m';

export type WallpaperTargetId = 'home' | 'lock' | 'both';

export type WidgetCardId = 'clock' | 'weather' | 'music' | 'battery' | 'controls';

export interface LauncherConfig {
  themeId: string;
  wallpaperId: string;
  customWallpaperUrl?: string;
  wallpaperDim: number; // 0 to 65
  wallpaperBlur: number; // 0 to 24 px
  wallpaperTarget?: WallpaperTargetId;
  syncAuraFromWallpaper?: boolean;
  accentColor: string;

  displayMode?: DisplayModeId;
  targetRefreshRate?: RefreshRateId;
  homeLayout?: HomeLayoutId;
  onboardingDone?: boolean;
  isDefaultLauncher?: boolean;

  auraPalette: AuraPaletteId;
  auraIntensity: number; // 0 to 100
  auraEnabled: boolean;
  fontFamily: LauncherFontId;
  swipeUpAction: GestureActionId;
  swipeDownAction: GestureActionId;
  doubleTapAction: GestureActionId;
  pinchAction?: GestureActionId;
  twoFingerAction?: GestureActionId;
  hapticFeedback?: boolean;
  homeEffect: HomeEffectId;
  showParallax?: boolean;
  edgeVignette?: boolean;
  dockBlur?: boolean;
  folderBlur?: boolean;

  iconPack: IconPackId;
  iconShape: IconShapeId;
  iconSize: number; // 44 to 72 px
  showHomeLabels: boolean;
  showDockLabels: boolean;
  labelSize: number; // 10 to 13 px
  labelTone: 'auto' | 'light' | 'dark';
  showBadges: boolean;
  notificationDots?: boolean;
  quietHoursDim?: boolean;
  badgeColor?: string;
  appOverrides: Record<string, AppOverride>;
  importedPacks: CustomIconPack[];
  activeImportedPackId?: string | null;

  biometricVaultLock?: boolean;
  layoutLocked?: boolean;
  autoLockTimer?: AutoLockTimerId;

  columns: 3 | 4 | 5;
  rows: 4 | 5;
  gridGapX: number; // 8 to 24 px
  gridGapY: number; // 12 to 32 px
  showStatusBar: boolean;
  indicatorStyle: IndicatorStyleId;

  dockAppIds: string[];
  dockStyle: DockStyleId;
  dockRadius: number; // 12 to 36 px
  dockCount: 3 | 4 | 5;

  clockStyle: ClockStyleId;
  showClockWidget: boolean;
  showWeatherWidget: boolean;
  showMusicWidget: boolean;
  showQuickControlsWidget: boolean;
  showBatteryWidget: boolean;
  widgetOpacity?: number;
  widgetRadius?: number;
  widgetShowForecast?: boolean;
  widgetCompact?: boolean;
  searchStyle: SearchStyleId;
  searchPosition: SearchPositionId;

  pageTransition: PageTransitionId;
  drawerAnimation: DrawerAnimationId;
  launchAnimation: LaunchAnimationId;
  animationSpeed: 0.65 | 1 | 1.4;
  reducedMotion: boolean;

  pages: HomeItem[][];
  drawerSort: DrawerSortId;
  showHiddenInDrawer: boolean;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  previewGradient: string;
  patch: Partial<LauncherConfig>;
}

export interface QuickSystemState {
  wifi: boolean;
  bluetooth: boolean;
  dnd: boolean;
  sound: boolean;
  brightness: number; // 35 to 100
}
