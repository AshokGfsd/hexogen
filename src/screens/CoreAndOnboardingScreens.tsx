import {
  Check,
  CloudSun,
  EyeOff,
  Folder,
  LayoutGrid,
  Lock,
  Play,
  Search,
  Shield,
  SlidersHorizontal,
  Wifi,
  X,
} from 'lucide-react';
import {
  AuraCard,
  AuraLinkRow,
  AuraToggleRow,
  MiniAppTile,
  PhoneFrame,
  PrimaryAuraButton,
  ScreenHeader,
} from './primitives';

const WP_CHARCOAL = '/src/assets/images/wallpaper_aura_charcoal_1798436291538.jpg';
const WP_RIBBON = '/src/assets/images/wallpaper_aura_horizon_1798436294240.jpg';
const WP_DUSK = '/src/assets/images/wallpaper_dusk_horizon_1798379172220.jpg';

export function renderCoreOrOnboardingScreen(
  id: number,
  isLightMode: boolean
) {
  switch (id) {
    // 1. Main Home Screen
    case 1:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={isLightMode ? undefined : WP_CHARCOAL} dim={0.12}>
          <div className="pt-2 pb-1 text-center">
            <p className="font-display font-mono-nums text-[34px] leading-none font-medium tracking-tight">
              9<span className="text-[#b0935a]">:</span>41
            </p>
            <p className="text-[8px] opacity-65 mt-1">Sunday · December 27</p>
          </div>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-2 my-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <CloudSun size={14} className="text-[#b0935a]" />
              <div>
                <p className="text-[8.5px] font-semibold leading-tight">Chennai</p>
                <p className="text-[7px] opacity-55">Clear · H 31° L 25°</p>
              </div>
            </div>
            <span className="font-mono-nums text-[15px] font-medium">29°</span>
          </AuraCard>
          <div className="grid grid-cols-4 gap-y-2.5 gap-x-1 mt-3">
            <MiniAppTile glyph="calendar" label="Calendar" isLightMode={isLightMode} badge={1} />
            <MiniAppTile glyph="image" label="Gallery" isLightMode={isLightMode} />
            <MiniAppTile glyph="music" label="Music" isLightMode={isLightMode} />
            <MiniAppTile glyph="note" label="Notes" isLightMode={isLightMode} />
            <MiniAppTile glyph="mail" label="Mail" isLightMode={isLightMode} badge={3} />
            <MiniAppTile glyph="map" label="Maps" isLightMode={isLightMode} />
            <MiniAppTile glyph="calculator" label="Calc" isLightMode={isLightMode} />
            <MiniAppTile glyph="folder" label="Tools" isLightMode={isLightMode} />
          </div>
          <div className="mt-auto space-y-2">
            <div className="flex justify-center gap-1">
              <span className={`w-3 h-1 rounded-full ${isLightMode ? 'bg-[#17191d]/70' : 'bg-white/80'}`} />
              <span className={`w-1 h-1 rounded-full ${isLightMode ? 'bg-[#17191d]/20' : 'bg-white/30'}`} />
            </div>
            <AuraCard isLightMode={isLightMode} className="h-7 px-2.5 rounded-full flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[7.5px] opacity-70">
                <Search size={10} /> Search apps…
              </span>
              <span className="text-[6.5px] opacity-40">⌘K</span>
            </AuraCard>
            <AuraCard isLightMode={isLightMode} className="px-2 py-2 flex items-center justify-around">
              <MiniAppTile glyph="phone" isLightMode={isLightMode} size="sm" badge={2} />
              <MiniAppTile glyph="message" isLightMode={isLightMode} size="sm" />
              <MiniAppTile glyph="globe" isLightMode={isLightMode} size="sm" />
              <MiniAppTile glyph="camera" isLightMode={isLightMode} size="sm" />
            </AuraCard>
          </div>
        </PhoneFrame>
      );

    // 2. Home Screen – Alternative Layout
    case 2:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={isLightMode ? undefined : WP_RIBBON} dim={0.22}>
          <div className="flex items-end justify-between px-1 pt-2 mb-2.5">
            <div>
              <p className="text-[7.5px] opacity-60">SUN, DEC 27</p>
              <p className="font-display font-mono-nums text-[30px] leading-none font-medium">
                09<span className="text-[#3d8b74]">:</span>41
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono-nums text-[12px] font-medium">29°</p>
              <p className="text-[7px] opacity-55">Chennai</p>
            </div>
          </div>
          <AuraCard isLightMode={isLightMode} className="p-2 mb-3 grid grid-cols-4 gap-1">
            {[
              { g: Wifi, l: 'Wi-Fi', on: true },
              { g: Lock, l: 'Lock', on: false },
              { g: Shield, l: 'Focus', on: true },
              { g: SlidersHorizontal, l: 'More', on: false },
            ].map((item) => (
              <div
                key={item.l}
                className={`py-1.5 rounded-lg flex flex-col items-center gap-0.5 text-[6.5px] ${
                  item.on
                    ? isLightMode
                      ? 'bg-[#3e7e8b]/20 text-[#1b3a40] font-medium'
                      : 'bg-[#3e7e8b]/30 text-white'
                    : isLightMode
                    ? 'bg-black/5 text-[#17191d]/70'
                    : 'bg-white/6 opacity-65'
                }`}
              >
                <item.g size={10} />
                <span>{item.l}</span>
              </div>
            ))}
          </AuraCard>
          <div className="grid grid-cols-5 gap-y-2.5 gap-x-0.5">
            {(['mail','calendar','note','clock','calculator','music','image','video','map','wallet','folder','book','compass','activity','settings'] as const).map((g) => (
              <MiniAppTile key={g} glyph={g} isLightMode={isLightMode} size="sm" shape="circle" />
            ))}
          </div>
          <div className="mt-auto pt-2">
            <AuraCard isLightMode={isLightMode} className="px-2 py-2 flex items-center justify-around rounded-full">
              <MiniAppTile glyph="phone" isLightMode={isLightMode} size="sm" shape="circle" />
              <MiniAppTile glyph="message" isLightMode={isLightMode} size="sm" shape="circle" />
              <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                <LayoutGrid size={12} />
              </div>
              <MiniAppTile glyph="globe" isLightMode={isLightMode} size="sm" shape="circle" />
              <MiniAppTile glyph="camera" isLightMode={isLightMode} size="sm" shape="circle" />
            </AuraCard>
          </div>
        </PhoneFrame>
      );

    // 3. App Drawer
    case 3:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <AuraCard isLightMode={isLightMode} className="h-7 px-2.5 rounded-full flex items-center gap-1.5 mb-2.5">
            <Search size={10} className="opacity-55" />
            <span className="text-[8px] opacity-55">Search 24 apps…</span>
          </AuraCard>
          <p className="text-[7px] font-semibold opacity-45 uppercase tracking-wider mb-1.5">Recent</p>
          <div className="grid grid-cols-4 gap-1 mb-2.5">
            <MiniAppTile glyph="phone" label="Phone" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="music" label="Music" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="note" label="Notes" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="globe" label="Browser" isLightMode={isLightMode} size="sm" />
          </div>
          <div className="flex gap-1 mb-2 overflow-hidden">
            {['All', 'Media', 'Tools', 'Work'].map((c, i) => (
              <span
                key={c}
                className={`px-2 py-0.5 rounded-full text-[7px] font-medium ${
                  i === 0
                    ? isLightMode
                      ? 'bg-[#17191d] text-white'
                      : 'bg-white text-[#0b0d11]'
                    : isLightMode
                    ? 'bg-black/6 text-[#17191d]/70'
                    : 'bg-white/8 opacity-70'
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <p className="text-[7px] font-semibold opacity-45 mb-1.5">A – Z</p>
          <div className="grid grid-cols-4 gap-y-2 gap-x-1">
            <MiniAppTile glyph="book" label="Books" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="calculator" label="Calc" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="calendar" label="Calendar" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="camera" label="Camera" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="clock" label="Clock" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="compass" label="Compass" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="users" label="Contacts" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="folder" label="Files" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="image" label="Gallery" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="activity" label="Health" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="mail" label="Mail" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="map" label="Maps" isLightMode={isLightMode} size="sm" />
          </div>
        </PhoneFrame>
      );

    // 4. App Drawer – App Search
    case 4:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <AuraCard isLightMode={isLightMode} className="h-8 px-2.5 rounded-full flex items-center justify-between mb-3">
            <span className="flex items-center gap-1.5 text-[9px] font-medium">
              <Search size={11} className="text-[#3e7e8b]" />
              cal<span className="w-[1px] h-3 bg-[#b0935a]" />
            </span>
            <X size={10} className="opacity-55" />
          </AuraCard>
          <p className="text-[7px] opacity-45 mb-2">2 matching applications</p>
          <AuraCard isLightMode={isLightMode} className="p-2 space-y-2 mb-3">
            <div className="flex items-center gap-2">
              <MiniAppTile glyph="calculator" isLightMode={isLightMode} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-semibold">Calculator</p>
                <p className="text-[7px] opacity-50">Tools · Pinned on Page 1</p>
              </div>
              <span className="text-[7px] text-[#3e7e8b]">Open</span>
            </div>
            <div className="h-[1px] bg-white/8" />
            <div className="flex items-center gap-2">
              <MiniAppTile glyph="calendar" isLightMode={isLightMode} size="sm" badge={1} />
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-semibold">Calendar</p>
                <p className="text-[7px] opacity-50">Productivity · 1 event today</p>
              </div>
              <span className="text-[7px] text-[#3e7e8b]">Open</span>
            </div>
          </AuraCard>
          <p className="text-[7px] opacity-45 mb-1.5">Quick actions</p>
          <div className="space-y-1.5">
            <div className={`px-2.5 py-2 rounded-xl text-[8px] flex items-center justify-between ${isLightMode ? 'bg-black/5' : 'bg-white/5'}`}>
              <span>Search web for “cal”</span>
              <span className="opacity-45">↗</span>
            </div>
            <div className={`px-2.5 py-2 rounded-xl text-[8px] flex items-center justify-between ${isLightMode ? 'bg-black/5' : 'bg-white/5'}`}>
              <span>Add calendar event</span>
              <span className="opacity-45">+</span>
            </div>
          </div>
          <div className="mt-auto grid grid-cols-7 gap-1 pt-2 opacity-65">
            {'QWERTYUIOPASDFGHJKLZXCV'.split('').slice(0, 21).map((k) => (
              <div key={k} className={`h-4 rounded text-[6.5px] flex items-center justify-center ${isLightMode ? 'bg-black/7' : 'bg-white/10'}`}>
                {k}
              </div>
            ))}
          </div>
        </PhoneFrame>
      );

    // 5. Global Search Screen
    case 5:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <div className="pt-2 mb-3">
            <p className="text-[12px] font-display font-semibold mb-2">Search</p>
            <AuraCard isLightMode={isLightMode} className="h-8 px-2.5 rounded-full flex items-center gap-1.5">
              <Search size={11} className="text-[#b0935a]" />
              <span className="text-[8.5px] opacity-55">Apps, contacts, files, settings…</span>
            </AuraCard>
          </div>
          <p className="text-[7px] opacity-45 mb-1.5">Suggested scopes</p>
          <div className="flex flex-wrap gap-1 mb-3">
            {['Apps', 'Contacts', 'Notes', 'Files', 'Settings', 'Web'].map((t) => (
              <span key={t} className="px-2 py-0.5 rounded-full bg-white/8 text-[7px] border border-white/8">
                {t}
              </span>
            ))}
          </div>
          <p className="text-[7px] opacity-45 mb-1.5">Recent queries</p>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-3">
            <AuraLinkRow glyph="clock" label="Aura intensity settings" isLightMode={isLightMode} />
            <AuraLinkRow glyph="users" label="Karthik Kumar" isLightMode={isLightMode} />
            <AuraLinkRow glyph="note" label="Design system checklist" isLightMode={isLightMode} />
          </AuraCard>
          <p className="text-[7px] opacity-45 mb-1.5">Frequent apps</p>
          <div className="grid grid-cols-4 gap-1">
            <MiniAppTile glyph="phone" label="Phone" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="mail" label="Mail" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="music" label="Music" isLightMode={isLightMode} size="sm" />
            <MiniAppTile glyph="settings" label="Settings" isLightMode={isLightMode} size="sm" />
          </div>
        </PhoneFrame>
      );

    // 6. Search Results Screen
    case 6:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <AuraCard isLightMode={isLightMode} className="h-8 px-2.5 rounded-full flex items-center justify-between mb-3">
            <span className="flex items-center gap-1.5 text-[8.5px]">
              <Search size={11} className="text-[#3e7e8b]" /> aura
            </span>
            <X size={10} className="opacity-50" />
          </AuraCard>
          <p className="text-[7px] opacity-45 mb-1">Settings</p>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-2.5">
            <AuraLinkRow glyph="star" label="Aura Color Customization" sub="Appearance" isLightMode={isLightMode} />
            <AuraLinkRow glyph="zap" label="Aura Intensity" value="68%" isLightMode={isLightMode} />
          </AuraCard>
          <p className="text-[7px] opacity-45 mb-1">Wallpapers</p>
          <div className="grid grid-cols-2 gap-1.5 mb-2.5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 relative">
              <img src={WP_CHARCOAL} alt="Aura Charcoal" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 left-1.5 text-[7px] font-medium text-white">Aura Charcoal</span>
            </div>
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 relative">
              <img src={WP_RIBBON} alt="Aura Ribbon" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 left-1.5 text-[7px] font-medium text-white">Aura Ribbon</span>
            </div>
          </div>
          <p className="text-[7px] opacity-45 mb-1">Notes</p>
          <AuraCard isLightMode={isLightMode} className="p-2.5">
            <p className="text-[8.5px] font-medium">Minimal Aura Palette</p>
            <p className="text-[7px] opacity-55 mt-0.5 line-clamp-2">
              Blend muted emerald, teal, slate blue, soft violet and warm antique gold along thin glass borders.
            </p>
          </AuraCard>
        </PhoneFrame>
      );

    // 7. Recent Applications Screen
    case 7:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Recent Apps" subtitle="3 active sessions" isLightMode={isLightMode} back={false} right={<span className="text-[7.5px] text-[#b0935a]">Clear all</span>} />
          <div className="flex-1 flex flex-col justify-center gap-2.5">
            <AuraCard isLightMode={isLightMode} className="p-2.5">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-[8.5px] font-semibold">
                  <MiniAppTile glyph="music" size="sm" isLightMode={isLightMode} /> Music
                </span>
                <Lock size={9} className="opacity-55" />
              </div>
              <div className="h-20 rounded-xl bg-gradient-to-br from-[#1d2e33] via-[#171d29] to-[#2c2536] p-2.5 flex flex-col justify-between">
                <p className="text-[8px] font-medium">Coastal Rain</p>
                <div className="flex items-center justify-between">
                  <span className="text-[6.5px] opacity-60">Aarav Menon</span>
                  <Play size={10} />
                </div>
              </div>
            </AuraCard>
            <AuraCard isLightMode={isLightMode} className="p-2.5 opacity-85 scale-[0.96]">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-[8.5px] font-semibold">
                  <MiniAppTile glyph="note" size="sm" isLightMode={isLightMode} /> Notes
                </span>
              </div>
              <div className="h-14 rounded-xl bg-white/5 p-2 space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-white/25" />
                <div className="h-1.5 w-1/2 rounded bg-white/15" />
              </div>
            </AuraCard>
          </div>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            <div className="h-6 rounded-lg bg-white/8 text-[7.5px] flex items-center justify-center">Split screen</div>
            <div className="h-6 rounded-lg bg-white/8 text-[7.5px] flex items-center justify-center">Screenshot</div>
          </div>
        </PhoneFrame>
      );

    // 8. Application Folder – Open View
    case 8:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={WP_CHARCOAL} dim={0.48}>
          <div className="flex-1 flex flex-col items-center justify-center">
            <AuraCard isLightMode={isLightMode} className="w-full p-3.5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <Folder size={12} className="text-[#b0935a]" />
                  <p className="text-[11px] font-semibold">Essentials</p>
                </div>
                <span className="text-[7px] opacity-50">6 apps</span>
              </div>
              <div className="grid grid-cols-3 gap-y-3 gap-x-2">
                <MiniAppTile glyph="clock" label="Clock" isLightMode={isLightMode} />
                <MiniAppTile glyph="cloud" label="Weather" isLightMode={isLightMode} />
                <MiniAppTile glyph="folder" label="Files" isLightMode={isLightMode} />
                <MiniAppTile glyph="settings" label="Settings" isLightMode={isLightMode} />
                <MiniAppTile glyph="compass" label="Compass" isLightMode={isLightMode} />
                <MiniAppTile glyph="languages" label="Translate" isLightMode={isLightMode} />
              </div>
              <div className="mt-3 pt-2 border-t border-white/10 flex justify-between text-[7px] opacity-60">
                <span>Rename folder</span>
                <span>Add app +</span>
              </div>
            </AuraCard>
          </div>
        </PhoneFrame>
      );

    // 9. Application Details / App Information
    case 9:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="App Info" isLightMode={isLightMode} />
          <div className="flex flex-col items-center text-center py-2 mb-2">
            <MiniAppTile glyph="music" size="lg" isLightMode={isLightMode} style="glass" />
            <p className="text-[11px] font-semibold mt-1.5">Music</p>
            <p className="text-[7px] opacity-50 font-mono-nums">v4.2.1 · 184 MB · Media</p>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mb-2.5">
            {['Open', 'Edit icon', 'Force stop'].map((b) => (
              <div key={b} className="h-7 rounded-xl bg-white/7 border border-white/10 text-[7.5px] font-medium flex items-center justify-center">
                {b}
              </div>
            ))}
          </div>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraToggleRow label="Show on home screen" on isLightMode={isLightMode} />
            <AuraToggleRow label="Notification badges" on isLightMode={isLightMode} />
            <AuraToggleRow label="Hide in app drawer" on={false} isLightMode={isLightMode} />
            <AuraLinkRow label="Permissions" value="Audio, Storage" isLightMode={isLightMode} />
            <AuraLinkRow label="Storage & cache" value="184 MB" isLightMode={isLightMode} />
          </AuraCard>
          <div className="mt-auto">
            <div className="h-7 rounded-xl border border-rose-500/35 text-rose-400 text-[8px] font-medium flex items-center justify-center">
              Uninstall application
            </div>
          </div>
        </PhoneFrame>
      );

    // 39. Welcome Screen
    case 39:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={WP_CHARCOAL} dim={0.08}>
          <div className="flex-1 flex flex-col justify-between py-4">
            <div className="pt-8 text-center">
              <div className="w-12 h-12 mx-auto rounded-2xl aura-surface flex items-center justify-center mb-4">
                <div className="w-5 h-5 rounded-md border border-white/70 rotate-45" />
              </div>
              <p className="font-display text-[19px] font-semibold tracking-tight">Vela</p>
              <p className="text-[8.5px] opacity-65 mt-1.5 px-3 leading-relaxed">
                A classic, calm launcher shaped by subtle ambient aura light.
              </p>
            </div>
            <div className="space-y-2">
              <PrimaryAuraButton>Get Started</PrimaryAuraButton>
              <p className="text-center text-[7px] opacity-45">Private · Offline-first · Ad-free</p>
            </div>
          </div>
        </PhoneFrame>
      );

    // 40. Initial Setup Screen
    case 40:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Quick Setup" subtitle="Step 1 of 3" isLightMode={isLightMode} />
          <p className="text-[8.5px] opacity-65 mb-2.5">Choose your starting grid & style.</p>
          <AuraCard isLightMode={isLightMode} className="p-2.5 mb-2.5">
            <p className="text-[8px] font-semibold mb-1.5">Grid Density</p>
            <div className="grid grid-cols-3 gap-1">
              {['3 × 5', '4 × 5', '5 × 6'].map((g, i) => (
                <div
                  key={g}
                  className={`py-1.5 rounded-lg text-center text-[8px] font-mono-nums ${
                    i === 1 ? 'bg-[#3e7e8b]/35 border border-[#3e7e8b]/70' : 'bg-white/6 opacity-65'
                  }`}
                >
                  {g}
                </div>
              ))}
            </div>
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-2.5 mb-2.5">
            <p className="text-[8px] font-semibold mb-1.5">Starter Icon Style</p>
            <div className="flex justify-around">
              <MiniAppTile glyph="compass" label="Linework" style="linework" size="sm" />
              <MiniAppTile glyph="compass" label="Glass" style="glass" size="sm" />
              <MiniAppTile glyph="compass" label="Studio" style="studio" size="sm" />
            </div>
          </AuraCard>
          <div className="mt-auto">
            <PrimaryAuraButton>Continue</PrimaryAuraButton>
          </div>
        </PhoneFrame>
      );

    // 41. Default Launcher Permission Screen
    case 41:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Set Home App" subtitle="Step 2 of 3" isLightMode={isLightMode} />
          <div className="flex-1 flex flex-col justify-center items-center text-center px-2">
            <div className="w-12 h-12 rounded-2xl aura-surface flex items-center justify-center mb-3">
              <LayoutGrid size={20} className="text-[#3e7e8b]" />
            </div>
            <p className="text-[11px] font-semibold">Make Vela your default launcher</p>
            <p className="text-[7.5px] opacity-55 mt-1 leading-relaxed">
              Your home screen, icons, and gestures stay instant whenever you press Home.
            </p>
            <AuraCard isLightMode={isLightMode} className="w-full p-2.5 mt-4 space-y-1.5 text-left">
              <div className="flex items-center justify-between text-[8px]">
                <span className="font-medium">Vela Launcher</span>
                <Check size={11} className="text-[#3d8b74]" />
              </div>
              <div className="h-[1px] bg-white/8" />
              <div className="flex items-center justify-between text-[8px] opacity-50">
                <span>System Launcher</span>
              </div>
            </AuraCard>
          </div>
          <PrimaryAuraButton>Set as Default</PrimaryAuraButton>
        </PhoneFrame>
      );

    // 42. Choose Your Wallpaper Screen
    case 42:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Choose Backdrop" subtitle="Step 3 of 3" isLightMode={isLightMode} />
          <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
            {[
              { name: 'Aura Charcoal', src: WP_CHARCOAL, sel: true },
              { name: 'Aura Ribbon', src: WP_RIBBON, sel: false },
              { name: 'Dusk Horizon', src: WP_DUSK, sel: false },
            ].map((w) => (
              <div
                key={w.name}
                className={`relative rounded-xl overflow-hidden border ${
                  w.sel ? 'border-[#b0935a]' : 'border-white/12'
                }`}
              >
                <img src={w.src} alt={w.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 p-1.5 text-[7px] font-medium text-white bg-gradient-to-t from-black/80 to-transparent">
                  {w.name}
                </span>
              </div>
            ))}
            <div className="rounded-xl border border-dashed border-white/25 flex flex-col items-center justify-center text-[7.5px] opacity-65">
              <span>+ Upload</span>
              <span className="opacity-60">from Gallery</span>
            </div>
          </div>
          <div className="mt-2.5">
            <PrimaryAuraButton>Finish Setup</PrimaryAuraButton>
          </div>
        </PhoneFrame>
      );

    // 43. Customization Introduction
    case 43:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={WP_CHARCOAL} dim={0.3}>
          <div className="pt-3 mb-3 text-center">
            <p className="text-[12px] font-display font-semibold">Craft every detail</p>
            <p className="text-[7.5px] opacity-55 mt-0.5">Designed to stay calm & effortless</p>
          </div>
          <div className="space-y-2 flex-1">
            {[
              { g: 'star' as const, t: 'Ambient Aura Edges', d: 'Tune subtle emerald-to-gold card lighting' },
              { g: 'folder' as const, t: 'Smart Folders', d: 'Drop any icon onto another to group cleanly' },
              { g: 'settings' as const, t: 'Icon Pack Support', d: 'Swap full packs or upload custom icons' },
            ].map((f) => (
              <AuraCard key={f.t} isLightMode={isLightMode} className="p-2.5 flex items-center gap-2">
                <MiniAppTile glyph={f.g} size="sm" isLightMode={isLightMode} />
                <div className="min-w-0">
                  <p className="text-[8.5px] font-semibold truncate">{f.t}</p>
                  <p className="text-[7px] opacity-55">{f.d}</p>
                </div>
              </AuraCard>
            ))}
          </div>
          <PrimaryAuraButton>Enter Home Screen</PrimaryAuraButton>
        </PhoneFrame>
      );

    // 44. No Search Results Screen
    case 44:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <AuraCard isLightMode={isLightMode} className="h-8 px-2.5 rounded-full flex items-center justify-between mb-3">
            <span className="flex items-center gap-1.5 text-[8.5px]">
              <Search size={11} className="text-[#6d5c8a]" /> zzzqw
            </span>
            <X size={10} className="opacity-50" />
          </AuraCard>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-3">
            <div className="w-11 h-11 rounded-2xl aura-surface flex items-center justify-center mb-2.5 opacity-85">
              <Search size={18} className="opacity-65" />
            </div>
            <p className="text-[10.5px] font-semibold">No matching results</p>
            <p className="text-[7.5px] opacity-55 mt-1 leading-relaxed">
              We couldn’t find any apps, notes, or settings for “zzzqw”.
            </p>
            <div className="mt-3 px-3 py-1.5 rounded-full bg-white/10 text-[7.5px] font-medium">
              Clear search
            </div>
          </div>
        </PhoneFrame>
      );

    // 45. Empty Widget State
    case 45:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Widgets" subtitle="0 active" isLightMode={isLightMode} />
          <div className="flex-1 flex flex-col items-center justify-center text-center px-3">
            <div className="w-14 h-10 rounded-2xl border border-dashed border-white/25 flex items-center justify-center mb-3">
              <LayoutGrid size={16} className="opacity-45" />
            </div>
            <p className="text-[10.5px] font-semibold">Your canvas is clear</p>
            <p className="text-[7.5px] opacity-55 mt-1 leading-relaxed">
              Add a minimal clock, weather, music, or battery Aura card to personalize your screen.
            </p>
          </div>
          <PrimaryAuraButton>Browse Widgets</PrimaryAuraButton>
        </PhoneFrame>
      );

    // 46. No Hidden Apps State
    case 46:
    default:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Hidden Vault" subtitle="Protected" isLightMode={isLightMode} />
          <div className="flex-1 flex flex-col items-center justify-center text-center px-3">
            <div className="w-11 h-11 rounded-2xl aura-surface flex items-center justify-center mb-2.5">
              <EyeOff size={18} className="text-[#3e7e8b]" />
            </div>
            <p className="text-[10.5px] font-semibold">No hidden apps</p>
            <p className="text-[7.5px] opacity-55 mt-1 leading-relaxed">
              Long-press any app inside the drawer and select Hide to keep it private here.
            </p>
          </div>
          <PrimaryAuraButton variant="ghost">Manage Installed Apps</PrimaryAuraButton>
        </PhoneFrame>
      );
  }
}
