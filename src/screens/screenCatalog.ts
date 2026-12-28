export type ScreenCategory =
  | 'Core Launcher'
  | 'Widgets & Personalization'
  | 'Launcher Customization'
  | 'Settings & Management'
  | 'Onboarding & Empty States';

export interface ScreenSpec {
  id: number;
  name: string;
  category: ScreenCategory;
  summary: string;
}

export const SCREEN_CATEGORIES: ScreenCategory[] = [
  'Core Launcher',
  'Widgets & Personalization',
  'Launcher Customization',
  'Settings & Management',
  'Onboarding & Empty States',
];

export const SCREEN_CATALOG: ScreenSpec[] = [
  // Core Launcher Screens (1–9)
  { id: 1, name: 'Main Home Screen', category: 'Core Launcher', summary: 'Minimal clock, weather card, Aura search bar, icon grid, and frosted dock' },
  { id: 2, name: 'Home Screen – Alternative Layout', category: 'Core Launcher', summary: 'Editorial vertical clock, 5-column compact grid, and quick control card' },
  { id: 3, name: 'App Drawer', category: 'Core Launcher', summary: 'Recent strip, category sections, and alphabetical minimal app grid' },
  { id: 4, name: 'App Drawer – App Search', category: 'Core Launcher', summary: 'Focused live search filtering installed apps with highlighted matches' },
  { id: 5, name: 'Global Search Screen', category: 'Core Launcher', summary: 'Unified Aura search across apps, contacts, shortcuts, and settings' },
  { id: 6, name: 'Search Results Screen', category: 'Core Launcher', summary: 'Grouped results for applications, quick actions, contacts, and web' },
  { id: 7, name: 'Recent Applications Screen', category: 'Core Launcher', summary: 'Layered multitasking app cards with clear all and quick lock actions' },
  { id: 8, name: 'Application Folder – Open View', category: 'Core Launcher', summary: 'Centered glass folder overlay with editable title and icon grid' },
  { id: 9, name: 'Application Details / App Information', category: 'Core Launcher', summary: 'Per-app storage, permissions, notifications, hide, and uninstall controls' },

  // Widgets & Personalization (10–20)
  { id: 10, name: 'Widget Overview', category: 'Widgets & Personalization', summary: 'Active Aura glass widgets stack with weather, music, battery, and focus' },
  { id: 11, name: 'Widget Selection Screen', category: 'Widgets & Personalization', summary: 'Curated library of Clock, Weather, Media, System, and Calendar widgets' },
  { id: 12, name: 'Widget Customization Screen', category: 'Widgets & Personalization', summary: 'Live card preview with opacity, radius, padding, and Aura edge controls' },
  { id: 13, name: 'Wallpaper Gallery', category: 'Widgets & Personalization', summary: 'Dark charcoal ambient photography, subtle gradients, and custom upload' },
  { id: 14, name: 'Wallpaper Preview Screen', category: 'Widgets & Personalization', summary: 'Full-screen lock and home mockup preview with parallax and dim sliders' },
  { id: 15, name: 'Apply Wallpaper Screen', category: 'Widgets & Personalization', summary: 'Destination selector for Home, Lock Screen, or Both with Aura sync' },
  { id: 16, name: 'Icon Pack Gallery', category: 'Widgets & Personalization', summary: 'Browse Studio, Linework, Glass, Matte Ink, Dynamic, and Retro Pixel' },
  { id: 17, name: 'Icon Pack Preview', category: 'Widgets & Personalization', summary: 'Side-by-side live icon sheet with adaptive mask and apply button' },
  { id: 18, name: 'Icon Customization Screen', category: 'Widgets & Personalization', summary: 'Override single app label, icon shape, tint color, or custom artwork' },
  { id: 19, name: 'Home Screen Layout Customization', category: 'Widgets & Personalization', summary: 'Visual page thumbnails, dock count, search placement, and indicators' },
  { id: 20, name: 'Grid & Icon Size Settings', category: 'Widgets & Personalization', summary: 'Interactive matrix preview with rows, columns, spacing, and icon scale' },

  // Launcher Customization (21–29)
  { id: 21, name: 'Appearance Settings', category: 'Launcher Customization', summary: 'Unified hub for theme, Aura edge light, typography, and surface style' },
  { id: 22, name: 'Aura Color Customization', category: 'Launcher Customization', summary: 'Blend emerald, teal, slate blue, violet, and antique gold edge stops' },
  { id: 23, name: 'Aura Intensity Settings', category: 'Launcher Customization', summary: 'Fine-tune border brightness, ambient glow spread, and card blur depth' },
  { id: 24, name: 'Theme Selection', category: 'Launcher Customization', summary: 'One-tap complete themes including Obsidian Aura, Graphite, and Sage' },
  { id: 25, name: 'Dark / Light Mode Selection', category: 'Launcher Customization', summary: 'Switch between Deep Charcoal, Pure OLED, Daylight Linen, or System' },
  { id: 26, name: 'Font Customization', category: 'Launcher Customization', summary: 'Typography samples, weight scale, label sizing, and tabular numerals' },
  { id: 27, name: 'Animation & Transition Settings', category: 'Launcher Customization', summary: 'Page curves, drawer reveal, app launch motion, and speed control' },
  { id: 28, name: 'Gesture Customization', category: 'Launcher Customization', summary: 'Map swipe up/down, double tap, pinch, and two-finger actions' },
  { id: 29, name: 'Home Screen Effects', category: 'Launcher Customization', summary: 'Configure wallpaper parallax, vignette, blur depth, and edge light' },

  // Settings & Management (30–38)
  { id: 30, name: 'Main Settings Screen', category: 'Settings & Management', summary: 'Structured minimalist launcher settings grouped with Aura cards' },
  { id: 31, name: 'App Management', category: 'Settings & Management', summary: 'Installed apps list with sort order, hidden counts, and quick actions' },
  { id: 32, name: 'Hidden Applications', category: 'Settings & Management', summary: 'Protected drawer list for hidden apps with instant unhide toggle' },
  { id: 33, name: 'Notification Settings', category: 'Settings & Management', summary: 'Dot badges, numeric counts, Aura pulse alerts, and quiet hours' },
  { id: 34, name: 'Privacy & Security Settings', category: 'Settings & Management', summary: 'Biometric hidden vault, app lock timeout, and local-only data policy' },
  { id: 35, name: 'Backup & Restore', category: 'Settings & Management', summary: 'Export/import full JSON configuration and review recent snapshots' },
  { id: 36, name: 'Default Launcher Setup', category: 'Settings & Management', summary: 'Step-by-step system home app confirmation with live status check' },
  { id: 37, name: 'Permissions Guide', category: 'Settings & Management', summary: 'Clear explanation for Notifications, Wallpaper, Storage, and Gestures' },
  { id: 38, name: 'About Application', category: 'Settings & Management', summary: 'Version info, changelog highlights, open-source licenses, and credits' },

  // Onboarding & Empty States (39–46)
  { id: 39, name: 'Welcome Screen', category: 'Onboarding & Empty States', summary: 'Calm dark charcoal hero introducing Vela Launcher and subtle Aura light' },
  { id: 40, name: 'Initial Setup Screen', category: 'Onboarding & Empty States', summary: 'Quick layout, density, and icon pack starter configuration step' },
  { id: 41, name: 'Default Launcher Permission Screen', category: 'Onboarding & Empty States', summary: 'Clear guided permission prompt to set Vela as primary home screen' },
  { id: 42, name: 'Choose Your Wallpaper Screen', category: 'Onboarding & Empty States', summary: 'Onboarding selector featuring Aura Charcoal, Ribbon, and Dusk views' },
  { id: 43, name: 'Customization Introduction', category: 'Onboarding & Empty States', summary: 'Preview of gestures, Aura lighting, folders, and icon pack flexibility' },
  { id: 44, name: 'No Search Results Screen', category: 'Onboarding & Empty States', summary: 'Empty search feedback with clear query button and web fallback tip' },
  { id: 45, name: 'Empty Widget State', category: 'Onboarding & Empty States', summary: 'Graceful empty canvas prompting users to browse and add Aura widgets' },
  { id: 46, name: 'No Hidden Apps State', category: 'Onboarding & Empty States', summary: 'Minimal privacy empty state explaining how to hide an app securely' },
];
