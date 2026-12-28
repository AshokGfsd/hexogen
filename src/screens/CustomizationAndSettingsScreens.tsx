import { Check, Download, Shield, Sun } from 'lucide-react';
import {
  AuraCard,
  AuraLinkRow,
  AuraSlider,
  AuraToggleRow,
  PhoneFrame,
  PrimaryAuraButton,
  ScreenHeader,
} from './primitives';

export function renderCustomizationOrSettingsScreen(
  id: number,
  isLightMode: boolean
) {
  switch (id) {
    // 21. Appearance Settings
    case 21:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Appearance" subtitle="Visual system" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-2.5">
            <AuraLinkRow glyph="star" label="Aura Color Palette" value="Classic" isLightMode={isLightMode} />
            <AuraLinkRow glyph="zap" label="Aura Intensity" value="68%" isLightMode={isLightMode} />
            <AuraLinkRow glyph="image" label="Theme Preset" value="Obsidian" isLightMode={isLightMode} />
            <AuraLinkRow glyph="clock" label="Color Mode" value={isLightMode ? 'Light' : 'Dark'} isLightMode={isLightMode} />
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraLinkRow glyph="book" label="Typography" value="Jakarta" isLightMode={isLightMode} />
            <AuraLinkRow glyph="compass" label="Animations" value="Depth" isLightMode={isLightMode} />
            <AuraLinkRow glyph="shield" label="Home Effects" value="Aura Edge" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 22. Aura Color Customization
    case 22:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Aura Colors" subtitle="Edge spectrum" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 mb-3 text-center">
            <p className="text-[8px] opacity-60">Live Glass Preview</p>
            <p className="text-[11px] font-semibold mt-1">Natural edge reflection</p>
            <div
              className="h-1.5 w-full rounded-full mt-2.5"
              style={{
                background: 'linear-gradient(90deg, #3d8b74, #3e7e8b, #46608c, #6d5c8a, #b0935a)',
              }}
            />
          </AuraCard>
          <div className="space-y-1.5">
            {[
              { name: 'Classic Aura', c: ['#3d8b74', '#3e7e8b', '#46608c', '#6d5c8a', '#b0935a'], active: true },
              { name: 'Deep Sage', c: ['#2f7a62', '#3a8278', '#33656e', '#4d6b7c', '#908866'] },
              { name: 'Twilight Slate', c: ['#3f6a8a', '#445e8c', '#57568a', '#765e85', '#a68b67'] },
              { name: 'Warm Gold', c: ['#a88c56', '#8d7354', '#5c6678', '#466b73', '#3b7d6b'] },
            ].map((p) => (
              <div key={p.name} className={`p-2 rounded-xl border flex items-center justify-between ${p.active ? 'border-[#3e7e8b] bg-white/8' : 'border-white/10 bg-white/4'}`}>
                <span className="text-[8.5px] font-medium">{p.name}</span>
                <div className="flex -space-x-1">
                  {p.c.map((hex) => (
                    <span key={hex} className="w-3 h-3 rounded-full border border-white/25" style={{ backgroundColor: hex }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </PhoneFrame>
      );

    // 23. Aura Intensity Settings
    case 23:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Aura Intensity" subtitle="Subtle light balance" isLightMode={isLightMode} />
          <div className="grid grid-cols-2 gap-1.5 mb-3">
            <div className="p-2.5 rounded-2xl bg-[#11141a] border border-white/10 text-center">
              <p className="text-[7px] opacity-50">Whisper</p>
              <p className="font-mono-nums text-[12px]">25%</p>
            </div>
            <AuraCard isLightMode={isLightMode} className="p-2.5 text-center">
              <p className="text-[7px] opacity-65">Balanced</p>
              <p className="font-mono-nums text-[12px]">68%</p>
            </AuraCard>
          </div>
          <AuraCard isLightMode={isLightMode} className="p-3 space-y-3">
            <AuraSlider label="Edge border intensity" value="68%" pct={68} isLightMode={isLightMode} />
            <AuraSlider label="Ambient glow spread" value="32%" pct={32} isLightMode={isLightMode} />
            <AuraSlider label="Surface glass blur" value="18px" pct={60} isLightMode={isLightMode} />
            <AuraToggleRow label="Soften at night" on isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 24. Theme Selection
    case 24:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Themes" subtitle="Complete presets" isLightMode={isLightMode} />
          <div className="space-y-2">
            {[
              { name: 'Obsidian Aura', bg: 'linear-gradient(135deg,#0d1015,#1c2e2c,#3f3524)', active: true },
              { name: 'Graphite Ribbon', bg: 'linear-gradient(135deg,#101216,#26384d,#765e85)' },
              { name: 'Sage Adaptive', bg: 'linear-gradient(135deg,#2f4f43,#13251f)' },
              { name: 'Warm Matte', bg: 'linear-gradient(135deg,#f5efe6,#cfc2b1)' },
            ].map((t) => (
              <AuraCard key={t.name} isLightMode={isLightMode} className="p-2 flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg border border-white/15 shrink-0" style={{ background: t.bg }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[8.5px] font-semibold truncate">{t.name}</p>
                  <p className="text-[6.5px] opacity-55">Wallpaper · Icons · Aura</p>
                </div>
                {t.active && <Check size={11} className="text-[#3d8b74]" />}
              </AuraCard>
            ))}
          </div>
        </PhoneFrame>
      );

    // 25. Dark / Light Mode Selection
    case 25:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Color Mode" isLightMode={isLightMode} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <AuraCard isLightMode={false} className="p-2.5 text-center ring-1 ring-[#3e7e8b]">
              <div className="h-14 rounded-lg bg-[#0b0d11] border border-white/10 mb-1.5" />
              <p className="text-[8px] font-semibold text-white">Charcoal</p>
            </AuraCard>
            <div className="p-2.5 rounded-2xl bg-[#f4f6f8] border border-slate-300 text-center text-slate-900">
              <div className="h-14 rounded-lg bg-white border border-slate-200 mb-1.5 flex items-center justify-center">
                <Sun size={14} className="text-slate-500" />
              </div>
              <p className="text-[8px] font-semibold">Daylight</p>
            </div>
          </div>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraToggleRow label="Follow system schedule" on isLightMode={isLightMode} />
            <AuraToggleRow label="Pure black OLED mode" on={false} isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 26. Font Customization
    case 26:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Typography" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 mb-2.5">
            <p className="font-display text-[17px] leading-tight font-medium">Aa Bb Cc 09:41</p>
            <p className="text-[7.5px] opacity-55 mt-1">Classic readability with tabular numerals</p>
          </AuraCard>
          <div className="space-y-1.5 mb-2.5">
            {['Plus Jakarta Sans', 'Bricolage Grotesque', 'DM Sans', 'Manrope'].map((f, i) => (
              <div key={f} className={`px-2.5 py-2 rounded-xl flex items-center justify-between text-[8px] ${i === 0 ? 'bg-white/12 font-semibold' : 'bg-white/5 opacity-70'}`}>
                <span>{f}</span>
                {i === 0 && <Check size={10} className="text-[#3d8b74]" />}
              </div>
            ))}
          </div>
          <AuraSlider label="Label size" value="11px" pct={45} isLightMode={isLightMode} />
        </PhoneFrame>
      );

    // 27. Animation & Transition Settings
    case 27:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Animations" subtitle="Motion curves" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-2.5 mb-2.5">
            <p className="text-[7.5px] font-semibold mb-1.5">Page transition</p>
            <div className="grid grid-cols-3 gap-1">
              {['Depth', 'Slide', 'Cube', 'Fade', 'Stack', 'None'].map((m, i) => (
                <span key={m} className={`py-1.5 rounded-lg text-center text-[7px] ${i === 0 ? 'bg-[#3e7e8b]/35 border border-[#3e7e8b]/70' : 'bg-white/6 opacity-70'}`}>
                  {m}
                </span>
              ))}
            </div>
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-3 space-y-2.5">
            <AuraSlider label="Transition speed" value="1.0×" pct={55} isLightMode={isLightMode} />
            <AuraToggleRow label="Smooth drawer reveal" on isLightMode={isLightMode} />
            <AuraToggleRow label="Reduce motion" on={false} isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 28. Gesture Customization
    case 28:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Gestures" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraLinkRow label="Swipe up" value="App Drawer" isLightMode={isLightMode} />
            <AuraLinkRow label="Swipe down" value="Global Search" isLightMode={isLightMode} />
            <AuraLinkRow label="Double tap" value="Lock Screen" isLightMode={isLightMode} />
            <AuraLinkRow label="Pinch in" value="Overview" isLightMode={isLightMode} />
            <AuraLinkRow label="Two-finger swipe" value="Hidden Vault" isLightMode={isLightMode} />
          </AuraCard>
          <div className="mt-2.5">
            <AuraCard isLightMode={isLightMode} className="p-2.5">
              <AuraToggleRow label="Subtle haptic feedback" on isLightMode={isLightMode} />
            </AuraCard>
          </div>
        </PhoneFrame>
      );

    // 29. Home Screen Effects
    case 29:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Screen Effects" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-2.5">
            <AuraToggleRow label="Wallpaper parallax" sub="Subtle tilt depth" on isLightMode={isLightMode} />
            <AuraToggleRow label="Edge ambient vignette" on isLightMode={isLightMode} />
            <AuraToggleRow label="Dock glass blur" on isLightMode={isLightMode} />
            <AuraToggleRow label="Folder zoom blur" on isLightMode={isLightMode} />
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-3">
            <AuraSlider label="Wallpaper dim" value="10%" pct={18} isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 30. Main Settings Screen
    case 30:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Settings" subtitle="Vela Launcher" isLightMode={isLightMode} back={false} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-2.5">
            <AuraLinkRow glyph="star" label="Appearance & Aura" isLightMode={isLightMode} />
            <AuraLinkRow glyph="folder" label="Home Screen & Grid" isLightMode={isLightMode} />
            <AuraLinkRow glyph="compass" label="Gestures & Motion" isLightMode={isLightMode} />
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-2.5">
            <AuraLinkRow glyph="shield" label="Privacy & Hidden Vault" isLightMode={isLightMode} />
            <AuraLinkRow glyph="mail" label="Notifications" value="Badges" isLightMode={isLightMode} />
            <AuraLinkRow glyph="bookmark" label="Backup & Restore" isLightMode={isLightMode} />
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1">
            <AuraLinkRow glyph="settings" label="About Vela" value="v1.0" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 31. App Management
    case 31:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Applications" subtitle="24 installed" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraLinkRow glyph="globe" label="Browser" sub="Productivity · 212 MB" isLightMode={isLightMode} />
            <AuraLinkRow glyph="camera" label="Camera" sub="Media · 98 MB" isLightMode={isLightMode} />
            <AuraLinkRow glyph="music" label="Music" sub="Media · 184 MB" isLightMode={isLightMode} />
            <AuraLinkRow glyph="note" label="Notes" sub="Productivity · 42 MB" isLightMode={isLightMode} />
            <AuraLinkRow glyph="wallet" label="Wallet" sub="Finance · 68 MB" isLightMode={isLightMode} />
            <AuraLinkRow glyph="cloud" label="Weather" sub="Tools · 51 MB" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 32. Hidden Applications
    case 32:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Hidden Apps" subtitle="2 protected" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-3">
            <AuraToggleRow label="Wallet" sub="Biometric required" on isLightMode={isLightMode} />
            <AuraToggleRow label="Recorder" sub="Hidden from search" on isLightMode={isLightMode} />
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-2.5 flex items-center gap-2">
            <Shield size={13} className="text-[#3d8b74] shrink-0" />
            <p className="text-[7px] opacity-65">Hidden apps are masked from global search and recents.</p>
          </AuraCard>
        </PhoneFrame>
      );

    // 33. Notification Settings
    case 33:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Notifications" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8 mb-2.5">
            <AuraToggleRow label="Numeric app badges" on isLightMode={isLightMode} />
            <AuraToggleRow label="Subtle Aura dot indicator" on isLightMode={isLightMode} />
            <AuraToggleRow label="Quiet hours dimming" on={false} isLightMode={isLightMode} />
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-2.5">
            <p className="text-[7.5px] font-semibold mb-1">Badge color</p>
            <div className="flex gap-2">
              {['#b0935a', '#3e7e8b', '#6d5c8a', '#3d8b74'].map((c) => (
                <span key={c} className="w-5 h-5 rounded-full border border-white/25" style={{ backgroundColor: c }} />
              ))}
            </div>
          </AuraCard>
        </PhoneFrame>
      );

    // 34. Privacy & Security Settings
    case 34:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Privacy & Security" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-2.5 mb-2.5 flex items-center gap-2">
            <Shield size={15} className="text-[#3d8b74] shrink-0" />
            <div>
              <p className="text-[8.5px] font-semibold">Local-only storage</p>
              <p className="text-[6.5px] opacity-55">No analytics or cloud tracking</p>
            </div>
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraToggleRow label="Biometric lock for Vault" on isLightMode={isLightMode} />
            <AuraToggleRow label="Lock launcher layout" on={false} isLightMode={isLightMode} />
            <AuraLinkRow label="Auto-lock timer" value="Immediate" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 35. Backup & Restore
    case 35:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Backup & Restore" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 mb-2.5 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[8.5px] font-semibold">Latest snapshot</p>
              <span className="text-[7px] font-mono-nums opacity-55">Dec 27</span>
            </div>
            <p className="text-[7px] opacity-55">Includes Aura palette, layout, icon overrides & widgets.</p>
            <div className="h-7 rounded-xl bg-white text-[#0b0d11] text-[8px] font-semibold flex items-center justify-center gap-1">
              <Download size={10} /> Export JSON
            </div>
          </AuraCard>
          <PrimaryAuraButton variant="ghost">Import Backup File</PrimaryAuraButton>
        </PhoneFrame>
      );

    // 36. Default Launcher Setup
    case 36:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Default Home App" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 text-center mb-3">
            <div className="w-9 h-9 mx-auto rounded-full bg-[#3d8b74]/25 border border-[#3d8b74]/50 flex items-center justify-center mb-2">
              <Check size={16} className="text-[#3d8b74]" />
            </div>
            <p className="text-[9.5px] font-semibold">Vela is active</p>
            <p className="text-[7px] opacity-55 mt-0.5">Set as primary Android home screen</p>
          </AuraCard>
          <PrimaryAuraButton variant="ghost">Open System Home Settings</PrimaryAuraButton>
        </PhoneFrame>
      );

    // 37. Permissions Guide
    case 37:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Permissions" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraLinkRow glyph="mail" label="Notification access" sub="For numeric badges" value="Granted" isLightMode={isLightMode} />
            <AuraLinkRow glyph="image" label="Wallpaper access" sub="For Aura color sync" value="Granted" isLightMode={isLightMode} />
            <AuraLinkRow glyph="folder" label="Local storage" sub="Backup & icon packs" value="Granted" isLightMode={isLightMode} />
            <AuraLinkRow glyph="compass" label="Accessibility" sub="Optional double-tap lock" value="Off" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 38. About Application
    case 38:
    default:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="About" isLightMode={isLightMode} />
          <div className="text-center py-3">
            <div className="w-11 h-11 mx-auto rounded-2xl aura-surface flex items-center justify-center mb-2">
              <div className="w-4 h-4 rounded-sm border border-white/75 rotate-45" />
            </div>
            <p className="font-display text-[12px] font-semibold">Vela Launcher</p>
            <p className="font-mono-nums text-[7.5px] opacity-50 mt-0.5">Version 1.0.0 · Aura Edition</p>
          </div>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraLinkRow label="Release notes" isLightMode={isLightMode} />
            <AuraLinkRow label="Open-source licenses" isLightMode={isLightMode} />
            <AuraLinkRow label="Privacy commitment" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );
  }
}
