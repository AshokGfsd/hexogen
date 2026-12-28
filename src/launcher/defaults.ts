import {
  AppDefinition,
  AuraPaletteId,
  GlyphName,
  IconPackId,
  IconShapeId,
  LauncherConfig,
  LauncherFontId,
  ThemePreset,
  WallpaperOption,
} from './types';

export const AURA_PALETTES: Array<{
  id: AuraPaletteId;
  name: string;
  description: string;
  colors: [string, string, string, string, string];
}> = [
  {
    id: 'classic',
    name: 'Classic Aura',
    description: 'Emerald, teal, slate blue, violet & warm gold',
    colors: ['#3d8b74', '#3e7e8b', '#46608c', '#6d5c8a', '#b0935a'],
  },
  {
    id: 'emerald',
    name: 'Deep Sage',
    description: 'Muted emerald, eucalyptus, ocean & brushed pewter',
    colors: ['#2f7a62', '#3a8278', '#33656e', '#4d6b7c', '#908866'],
  },
  {
    id: 'twilight',
    name: 'Twilight Slate',
    description: 'Indigo mist, sapphire, plum & soft bronze',
    colors: ['#3f6a8a', '#445e8c', '#57568a', '#765e85', '#a68b67'],
  },
  {
    id: 'amber',
    name: 'Warm Gold',
    description: 'Antique gold, warm taupe, slate & deep teal',
    colors: ['#a88c56', '#8d7354', '#5c6678', '#466b73', '#3b7d6b'],
  },
  {
    id: 'mono',
    name: 'Silver Glass',
    description: 'Quiet architectural platinum & graphite edge',
    colors: ['#7c8594', '#5f6877', '#4a5260', '#667080', '#969da8'],
  },
];

export const FONT_OPTIONS: Array<{
  id: LauncherFontId;
  name: string;
  cssFamily: string;
  sample: string;
}> = [
  { id: 'jakarta', name: 'Plus Jakarta Sans', cssFamily: '"Plus Jakarta Sans", sans-serif', sample: 'Clean & balanced' },
  { id: 'bricolage', name: 'Bricolage Grotesque', cssFamily: '"Bricolage Grotesque", sans-serif', sample: 'Editorial character' },
  { id: 'dm-sans', name: 'DM Sans', cssFamily: '"DM Sans", sans-serif', sample: 'Crisp minimalist' },
  { id: 'manrope', name: 'Manrope', cssFamily: '"Manrope", sans-serif', sample: 'Refined geometric' },
];

export const APP_CATALOG: AppDefinition[] = [
  { id: 'phone', name: 'Phone', category: 'Social', glyph: 'phone', primaryColor: '#16A34A', secondaryColor: '#15803D', badgeCount: 2, usageScore: 98, miniApp: 'generic' },
  { id: 'messages', name: 'Messages', category: 'Social', glyph: 'message', primaryColor: '#2563EB', secondaryColor: '#1D4ED8', badgeCount: 5, usageScore: 96, miniApp: 'generic' },
  { id: 'browser', name: 'Browser', category: 'Productivity', glyph: 'globe', primaryColor: '#0284C7', secondaryColor: '#0369A1', usageScore: 95, miniApp: 'browser' },
  { id: 'camera', name: 'Camera', category: 'Media', glyph: 'camera', primaryColor: '#334155', secondaryColor: '#0F172A', usageScore: 92, miniApp: 'photos' },
  { id: 'photos', name: 'Gallery', category: 'Media', glyph: 'image', primaryColor: '#E11D48', secondaryColor: '#BE123C', usageScore: 88, miniApp: 'photos' },
  { id: 'music', name: 'Music', category: 'Media', glyph: 'music', primaryColor: '#EA580C', secondaryColor: '#C2410C', usageScore: 91, miniApp: 'music' },
  { id: 'calendar', name: 'Calendar', category: 'Productivity', glyph: 'calendar', primaryColor: '#DC2626', secondaryColor: '#991B1B', badgeCount: 1, usageScore: 85, miniApp: 'calendar' },
  { id: 'clock', name: 'Clock', category: 'Tools', glyph: 'clock', primaryColor: '#1E293B', secondaryColor: '#0F172A', usageScore: 84, miniApp: 'clock' },
  { id: 'calculator', name: 'Calculator', category: 'Tools', glyph: 'calculator', primaryColor: '#D97706', secondaryColor: '#B45309', usageScore: 82, miniApp: 'calculator' },
  { id: 'notes', name: 'Notes', category: 'Productivity', glyph: 'note', primaryColor: '#CA8A04', secondaryColor: '#A16207', usageScore: 89, miniApp: 'notes' },
  { id: 'weather', name: 'Weather', category: 'Tools', glyph: 'cloud', primaryColor: '#0EA5E9', secondaryColor: '#0284C7', usageScore: 86, miniApp: 'weather' },
  { id: 'maps', name: 'Maps', category: 'Tools', glyph: 'map', primaryColor: '#059669', secondaryColor: '#047857', usageScore: 87, miniApp: 'generic' },
  { id: 'mail', name: 'Mail', category: 'Social', glyph: 'mail', primaryColor: '#1D4ED8', secondaryColor: '#1E3A8A', badgeCount: 3, usageScore: 90, miniApp: 'generic' },
  { id: 'files', name: 'Files', category: 'Productivity', glyph: 'folder', primaryColor: '#4F46E5', secondaryColor: '#3730A3', usageScore: 76, miniApp: 'generic' },
  { id: 'settings', name: 'Settings', category: 'Tools', glyph: 'settings', primaryColor: '#475569', secondaryColor: '#334155', usageScore: 80, miniApp: 'settings' },
  { id: 'podcasts', name: 'Podcasts', category: 'Media', glyph: 'headphones', primaryColor: '#7C3AED', secondaryColor: '#5B21B6', usageScore: 71, miniApp: 'music' },
  { id: 'wallet', name: 'Wallet', category: 'Finance', glyph: 'wallet', primaryColor: '#0F766E', secondaryColor: '#115E59', usageScore: 79, miniApp: 'generic' },
  { id: 'fitness', name: 'Health', category: 'Tools', glyph: 'activity', primaryColor: '#E11D48', secondaryColor: '#9F1239', usageScore: 74, miniApp: 'generic' },
  { id: 'contacts', name: 'Contacts', category: 'Social', glyph: 'users', primaryColor: '#0891B2', secondaryColor: '#155E75', usageScore: 72, miniApp: 'generic' },
  { id: 'translate', name: 'Translate', category: 'Productivity', glyph: 'languages', primaryColor: '#2563EB', secondaryColor: '#0284C7', usageScore: 68, miniApp: 'generic' },
  { id: 'recorder', name: 'Recorder', category: 'Media', glyph: 'mic', primaryColor: '#B91C1C', secondaryColor: '#7F1D1D', usageScore: 65, miniApp: 'generic' },
  { id: 'books', name: 'Reader', category: 'Productivity', glyph: 'book', primaryColor: '#B45309', secondaryColor: '#78350F', usageScore: 70, miniApp: 'notes' },
  { id: 'compass', name: 'Compass', category: 'Tools', glyph: 'compass', primaryColor: '#334155', secondaryColor: '#1E293B', usageScore: 54, miniApp: 'generic' },
  { id: 'video', name: 'Studio', category: 'Media', glyph: 'video', primaryColor: '#BE123C', secondaryColor: '#881337', usageScore: 66, miniApp: 'photos' },
];

export const APP_BY_ID: Record<string, AppDefinition> = Object.fromEntries(
  APP_CATALOG.map((app) => [app.id, app])
);

export const ICON_PACK_OPTIONS: Array<{
  id: IconPackId;
  name: string;
  description: string;
}> = [
  { id: 'studio', name: 'Studio', description: 'Crisp layered color gradients' },
  { id: 'linework', name: 'Linework', description: 'Minimal stroke outline glyphs' },
  { id: 'glass', name: 'Glass', description: 'Translucent frosted adaptive tiles' },
  { id: 'matte', name: 'Matte Ink', description: 'Flat editorial paper silhouettes' },
  { id: 'dynamic', name: 'Dynamic', description: 'Wallpaper-synced adaptive palette' },
  { id: 'pixel', name: 'Retro Pixel', description: 'Stepped nostalgic tactile blocks' },
];

export const ICON_SHAPE_OPTIONS: Array<{ id: IconShapeId; name: string }> = [
  { id: 'squircle', name: 'Squircle' },
  { id: 'circle', name: 'Circle' },
  { id: 'rounded', name: 'Rounded' },
  { id: 'teardrop', name: 'Teardrop' },
  { id: 'pebble', name: 'Pebble' },
  { id: 'hexagon', name: 'Hexagon' },
];

export const GLYPH_OPTIONS: GlyphName[] = [
  'phone', 'message', 'globe', 'camera', 'image', 'music', 'calendar', 'clock',
  'calculator', 'note', 'cloud', 'map', 'mail', 'folder', 'settings', 'headphones',
  'wallet', 'activity', 'users', 'languages', 'mic', 'book', 'compass', 'video',
  'star', 'zap', 'shield', 'heart', 'terminal', 'bookmark',
];

export const ACCENT_SWATCHES = [
  { name: 'Cobalt', hex: '#2563EB' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Terracotta', hex: '#C2410C' },
  { name: 'Slate', hex: '#334155' },
  { name: 'Amber', hex: '#B45309' },
  { name: 'Rose', hex: '#BE123C' },
  { name: 'Teal', hex: '#0F766E' },
  { name: 'Indigo', hex: '#4338CA' },
];

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: 'aura-charcoal',
    name: 'Aura Charcoal',
    kind: 'image',
    value: '/src/assets/images/wallpaper_aura_charcoal_1798436291538.jpg',
    accentColor: '#3E7E8B',
    isLight: false,
  },
  {
    id: 'aura-horizon',
    name: 'Aura Ribbon',
    kind: 'image',
    value: '/src/assets/images/wallpaper_aura_horizon_1798436294240.jpg',
    accentColor: '#6D5C8A',
    isLight: false,
  },
  {
    id: 'dusk-horizon',
    name: 'Dusk Horizon',
    kind: 'image',
    value: '/src/assets/images/wallpaper_dusk_horizon_1798379172220.jpg',
    accentColor: '#46608C',
    isLight: false,
  },
  {
    id: 'alpine-dawn',
    name: 'Alpine Dawn',
    kind: 'image',
    value: '/src/assets/images/wallpaper_alpine_dawn_1798379172218.jpg',
    accentColor: '#2563EB',
    isLight: true,
  },
  {
    id: 'obsidian-depth',
    name: 'Obsidian',
    kind: 'gradient',
    value: 'radial-gradient(circle at 30% 18%, #1d222c 0%, #101318 52%, #07080a 100%)',
    accentColor: '#3D8B74',
    isLight: false,
  },
  {
    id: 'sand-stone',
    name: 'Warm Stone',
    kind: 'gradient',
    value: 'radial-gradient(circle at 20% 20%, #f5efe6 0%, #e5dcd0 45%, #cfc2b1 100%)',
    accentColor: '#B0935A',
    isLight: true,
  },
  {
    id: 'sage-mist',
    name: 'Sage Canopy',
    kind: 'gradient',
    value: 'radial-gradient(circle at 80% 15%, #2f4f43 0%, #182a24 52%, #0b1411 100%)',
    accentColor: '#3D8B74',
    isLight: false,
  },
  {
    id: 'linen-paper',
    name: 'Editorial Linen',
    kind: 'gradient',
    value: 'linear-gradient(170deg, #f8fafc 0%, #eef2f6 52%, #dbe4ee 100%)',
    accentColor: '#334155',
    isLight: true,
  },
];

export const DEFAULT_CONFIG: LauncherConfig = {
  themeId: 'obsidian-aura',
  wallpaperId: 'aura-charcoal',
  wallpaperDim: 10,
  wallpaperBlur: 0,
  wallpaperTarget: 'both',
  syncAuraFromWallpaper: true,
  accentColor: '#3E7E8B',

  displayMode: 'dark',
  targetRefreshRate: '120',
  homeLayout: 'classic',
  onboardingDone: false,
  isDefaultLauncher: false,

  auraPalette: 'classic',
  auraIntensity: 68,
  auraEnabled: true,
  fontFamily: 'jakarta',
  swipeUpAction: 'drawer',
  swipeDownAction: 'search',
  doubleTapAction: 'none',
  pinchAction: 'quick-settings',
  twoFingerAction: 'notifications',
  hapticFeedback: true,
  homeEffect: 'ambient-edge',
  showParallax: true,
  edgeVignette: true,
  dockBlur: true,
  folderBlur: true,

  iconPack: 'linework',
  iconShape: 'squircle',
  iconSize: 52,
  showHomeLabels: true,
  showDockLabels: false,
  labelSize: 11,
  labelTone: 'light',
  showBadges: true,
  notificationDots: false,
  quietHoursDim: true,
  badgeColor: '#b0935a',
  appOverrides: {},
  importedPacks: [],
  activeImportedPackId: null,

  biometricVaultLock: true,
  layoutLocked: false,
  autoLockTimer: 'immediate',

  columns: 4,
  rows: 5,
  gridGapX: 12,
  gridGapY: 16,
  showStatusBar: true,
  indicatorStyle: 'dots',

  dockAppIds: ['phone', 'messages', 'browser', 'camera'],
  dockStyle: 'glass',
  dockRadius: 24,
  dockCount: 4,

  clockStyle: 'editorial',
  showClockWidget: true,
  showWeatherWidget: true,
  showMusicWidget: false,
  showQuickControlsWidget: false,
  showBatteryWidget: false,
  widgetOpacity: 72,
  widgetRadius: 20,
  widgetShowForecast: true,
  widgetCompact: false,
  searchStyle: 'pill',
  searchPosition: 'dock',

  pageTransition: 'depth',
  drawerAnimation: 'slide',
  launchAnimation: 'zoom',
  animationSpeed: 1,
  reducedMotion: false,

  pages: [
    [
      { type: 'app', id: 'slot-calendar', appId: 'calendar' },
      { type: 'app', id: 'slot-photos', appId: 'photos' },
      { type: 'app', id: 'slot-music', appId: 'music' },
      { type: 'app', id: 'slot-notes', appId: 'notes' },
      { type: 'app', id: 'slot-calculator', appId: 'calculator' },
      { type: 'app', id: 'slot-maps', appId: 'maps' },
      { type: 'app', id: 'slot-mail', appId: 'mail' },
      {
        type: 'folder',
        id: 'folder-essentials',
        name: 'Tools',
        appIds: ['clock', 'weather', 'files', 'settings', 'compass', 'translate'],
      },
    ],
    [
      { type: 'app', id: 'slot-wallet', appId: 'wallet' },
      { type: 'app', id: 'slot-fitness', appId: 'fitness' },
      { type: 'app', id: 'slot-podcasts', appId: 'podcasts' },
      { type: 'app', id: 'slot-books', appId: 'books' },
      { type: 'app', id: 'slot-contacts', appId: 'contacts' },
      { type: 'app', id: 'slot-recorder', appId: 'recorder' },
      { type: 'app', id: 'slot-video', appId: 'video' },
      { type: 'app', id: 'slot-settings-2', appId: 'settings' },
    ],
  ],
  drawerSort: 'az',
  showHiddenInDrawer: false,
};

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'obsidian-aura',
    name: 'Obsidian Aura',
    description: 'Deep charcoal canvas with muted emerald, teal, violet & gold edge light',
    previewGradient: 'linear-gradient(135deg, #0d1015 0%, #1c2e2c 42%, #29263c 72%, #3f3524 100%)',
    patch: {
      themeId: 'obsidian-aura',
      wallpaperId: 'aura-charcoal',
      wallpaperDim: 10,
      wallpaperBlur: 0,
      accentColor: '#3E7E8B',
      auraPalette: 'classic',
      auraIntensity: 68,
      auraEnabled: true,
      iconPack: 'linework',
      iconShape: 'squircle',
      dockStyle: 'glass',
      clockStyle: 'editorial',
      searchStyle: 'pill',
      pageTransition: 'depth',
      labelTone: 'light',
    },
  },
  {
    id: 'aura-ribbon',
    name: 'Graphite Ribbon',
    description: 'Matte black void with glass icons and twilight edge aura',
    previewGradient: 'linear-gradient(135deg, #101216 0%, #26384d 50%, #4b3d59 80%, #8c774d 100%)',
    patch: {
      themeId: 'aura-ribbon',
      wallpaperId: 'aura-horizon',
      wallpaperDim: 12,
      wallpaperBlur: 0,
      accentColor: '#6D5C8A',
      auraPalette: 'twilight',
      auraIntensity: 74,
      auraEnabled: true,
      iconPack: 'glass',
      iconShape: 'rounded',
      dockStyle: 'glass',
      clockStyle: 'minimal',
      searchStyle: 'bar',
      pageTransition: 'slide',
      labelTone: 'light',
    },
  },
  {
    id: 'daylight-minimal',
    name: 'Alpine Glass',
    description: 'Misty dawn photo with Studio squircle icons and soft edge border',
    previewGradient: 'linear-gradient(135deg, #c7d6e4 0%, #5c768e 100%)',
    patch: {
      themeId: 'daylight-minimal',
      wallpaperId: 'alpine-dawn',
      wallpaperDim: 12,
      wallpaperBlur: 0,
      accentColor: '#2563EB',
      auraPalette: 'classic',
      auraIntensity: 48,
      auraEnabled: true,
      iconPack: 'studio',
      iconShape: 'squircle',
      dockStyle: 'glass',
      clockStyle: 'minimal',
      searchStyle: 'pill',
      pageTransition: 'slide',
      labelTone: 'auto',
    },
  },
  {
    id: 'sage-dynamic',
    name: 'Sage Adaptive',
    description: 'Deep sage backdrop with Dynamic adaptive icons and quick controls',
    previewGradient: 'linear-gradient(135deg, #2f4f43 0%, #0b1411 100%)',
    patch: {
      themeId: 'sage-dynamic',
      wallpaperId: 'sage-mist',
      wallpaperDim: 10,
      wallpaperBlur: 0,
      accentColor: '#3D8B74',
      auraPalette: 'emerald',
      auraIntensity: 70,
      auraEnabled: true,
      iconPack: 'dynamic',
      iconShape: 'teardrop',
      dockStyle: 'glass',
      clockStyle: 'dual',
      searchStyle: 'pill',
      showQuickControlsWidget: true,
      pageTransition: 'cube',
      labelTone: 'light',
    },
  },
  {
    id: 'warm-editorial',
    name: 'Warm Matte',
    description: 'Stone backdrop with Matte Ink rounded icons and analog clock',
    previewGradient: 'linear-gradient(135deg, #f5efe6 0%, #d4c4b2 65%, #b0935a 100%)',
    patch: {
      themeId: 'warm-editorial',
      wallpaperId: 'sand-stone',
      wallpaperDim: 0,
      wallpaperBlur: 0,
      accentColor: '#B0935A',
      auraPalette: 'amber',
      auraIntensity: 55,
      auraEnabled: true,
      iconPack: 'matte',
      iconShape: 'rounded',
      dockStyle: 'solid',
      clockStyle: 'analog',
      searchStyle: 'minimal',
      pageTransition: 'fade',
      labelTone: 'dark',
    },
  },
];

export const STORAGE_KEY = 'vela-launcher-config-v2';
export const NOTES_STORAGE_KEY = 'vela-launcher-notes-v1';
