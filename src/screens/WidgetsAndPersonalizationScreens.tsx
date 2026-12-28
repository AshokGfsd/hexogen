import { Check, CloudSun, Pause, Upload } from 'lucide-react';
import {
  AuraCard,
  AuraLinkRow,
  AuraSlider,
  AuraToggleRow,
  MiniAppTile,
  PhoneFrame,
  PrimaryAuraButton,
  ScreenHeader,
} from './primitives';

const WP_CHARCOAL = '/src/assets/images/wallpaper_aura_charcoal_1798436291538.jpg';
const WP_RIBBON = '/src/assets/images/wallpaper_aura_horizon_1798436294240.jpg';
const WP_DUSK = '/src/assets/images/wallpaper_dusk_horizon_1798379172220.jpg';
const WP_ALPINE = '/src/assets/images/wallpaper_alpine_dawn_1798379172218.jpg';

export function renderWidgetsOrPersonalizationScreen(
  id: number,
  isLightMode: boolean
) {
  switch (id) {
    // 10. Widget Overview
    case 10:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Widgets" subtitle="4 active cards" isLightMode={isLightMode} right={<span className="text-[7.5px] text-[#3e7e8b]">+ Add</span>} />
          <div className="space-y-2">
            <AuraCard isLightMode={isLightMode} className="p-2.5 flex items-center justify-between">
              <div>
                <p className="text-[7px] opacity-55">LOCAL · LONDON</p>
                <p className="font-mono-nums text-[14px] font-semibold">09:41</p>
              </div>
              <p className="font-mono-nums text-[14px] opacity-65">04:11</p>
            </AuraCard>
            <AuraCard isLightMode={isLightMode} className="p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <CloudSun size={14} className="text-[#b0935a]" />
                <div>
                  <p className="text-[8.5px] font-semibold">Chennai</p>
                  <p className="text-[6.5px] opacity-55">Humidity 68%</p>
                </div>
              </div>
              <span className="font-mono-nums text-[15px]">29°</span>
            </AuraCard>
            <AuraCard isLightMode={isLightMode} className="p-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8.5px] font-semibold">Coastal Rain</p>
                  <p className="text-[6.5px] opacity-55">Aarav Menon</p>
                </div>
                <div className="w-6 h-6 rounded-full bg-[#3e7e8b]/40 flex items-center justify-center">
                  <Pause size={9} />
                </div>
              </div>
              <div className="h-1 rounded-full bg-white/12 overflow-hidden">
                <div className="w-2/3 h-full rounded-full bg-[#3e7e8b]" />
              </div>
            </AuraCard>
            <AuraCard isLightMode={isLightMode} className="p-2.5 grid grid-cols-2 gap-2">
              <div>
                <p className="text-[7px] opacity-55">Battery</p>
                <p className="font-mono-nums text-[12px] font-semibold text-[#3d8b74]">82%</p>
              </div>
              <div>
                <p className="text-[7px] opacity-55">Storage</p>
                <p className="font-mono-nums text-[12px] font-semibold">82 GB</p>
              </div>
            </AuraCard>
          </div>
        </PhoneFrame>
      );

    // 11. Widget Selection Screen
    case 11:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Add Widget" subtitle="Aura Glass Library" isLightMode={isLightMode} />
          <div className="flex gap-1 mb-2.5">
            {['All', 'Clock', 'Weather', 'Media'].map((c, i) => (
              <span key={c} className={`px-2 py-0.5 rounded-full text-[7px] ${i === 0 ? 'bg-white text-[#0b0d11]' : 'bg-white/8 opacity-70'}`}>
                {c}
              </span>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { name: 'Editorial Clock', size: '4 × 2', preview: '09:41' },
              { name: 'Weather Forecast', size: '4 × 1', preview: '29° Clear' },
              { name: 'Now Playing Mini', size: '4 × 1', preview: 'Coastal Rain' },
              { name: 'Battery & Storage', size: '4 × 1', preview: '82% · 64%' },
            ].map((w) => (
              <AuraCard key={w.name} isLightMode={isLightMode} className="p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[8.5px] font-semibold">{w.name}</p>
                  <p className="text-[7px] opacity-50 font-mono-nums">{w.size} · {w.preview}</p>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-[7px]">Add</span>
              </AuraCard>
            ))}
          </div>
        </PhoneFrame>
      );

    // 12. Widget Customization Screen
    case 12:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Edit Widget" subtitle="Weather Card" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 my-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CloudSun size={18} className="text-[#b0935a]" />
              <div>
                <p className="text-[9.5px] font-semibold">Chennai</p>
                <p className="text-[7px] opacity-60">Partly cloudy · 29°C</p>
              </div>
            </div>
            <span className="font-mono-nums text-[17px]">29°</span>
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-3 space-y-2.5 mt-2">
            <AuraSlider label="Surface opacity" value="72%" pct={72} isLightMode={isLightMode} />
            <AuraSlider label="Corner radius" value="20px" pct={58} isLightMode={isLightMode} />
            <AuraSlider label="Aura border edge" value="65%" pct={65} isLightMode={isLightMode} />
            <AuraToggleRow label="Show forecast summary" on isLightMode={isLightMode} />
            <AuraToggleRow label="Compact padding" on={false} isLightMode={isLightMode} />
          </AuraCard>
          <div className="mt-auto">
            <PrimaryAuraButton>Save Widget Style</PrimaryAuraButton>
          </div>
        </PhoneFrame>
      );

    // 13. Wallpaper Gallery
    case 13:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Wallpapers" subtitle="Curated Dark Aura" isLightMode={isLightMode} right={<Upload size={11} className="opacity-70" />} />
          <div className="grid grid-cols-2 gap-1.5 flex-1 min-h-0">
            {[
              { name: 'Aura Charcoal', src: WP_CHARCOAL, sel: true },
              { name: 'Aura Ribbon', src: WP_RIBBON },
              { name: 'Dusk Horizon', src: WP_DUSK },
              { name: 'Alpine Dawn', src: WP_ALPINE },
            ].map((w) => (
              <div key={w.name} className={`relative rounded-xl overflow-hidden border ${w.sel ? 'border-[#b0935a]' : 'border-white/12'}`}>
                <img src={w.src} alt={w.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 p-1.5 text-[7px] font-medium text-white bg-gradient-to-t from-black/80 to-transparent">
                  {w.name}
                </span>
              </div>
            ))}
          </div>
        </PhoneFrame>
      );

    // 14. Wallpaper Preview Screen
    case 14:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={WP_RIBBON} dim={0.14}>
          <ScreenHeader title="Preview" subtitle="Aura Ribbon" isLightMode={false} />
          <div className="pt-4 text-center">
            <p className="font-display font-mono-nums text-[36px] leading-none">9:41</p>
            <p className="text-[8px] opacity-65 mt-1">Sunday · December 27</p>
          </div>
          <div className="mt-auto space-y-2">
            <AuraCard isLightMode={false} className="p-2.5 space-y-2">
              <AuraSlider label="Background dim" value="14%" pct={24} />
              <AuraSlider label="Subtle blur" value="0px" pct={0} />
            </AuraCard>
            <PrimaryAuraButton>Apply Wallpaper</PrimaryAuraButton>
          </div>
        </PhoneFrame>
      );

    // 15. Apply Wallpaper Screen
    case 15:
      return (
        <PhoneFrame isLightMode={isLightMode} wallpaperUrl={WP_CHARCOAL} dim={0.45}>
          <div className="flex-1 flex flex-col justify-end">
            <AuraCard isLightMode={isLightMode} className="p-3 space-y-2">
              <p className="text-[10.5px] font-semibold">Set wallpaper</p>
              {['Home screen', 'Lock screen', 'Both screens'].map((opt, i) => (
                <div
                  key={opt}
                  className={`px-2.5 py-2 rounded-xl flex items-center justify-between text-[8.5px] ${
                    i === 2 ? 'bg-[#3e7e8b]/30 border border-[#3e7e8b]/60' : 'bg-white/6'
                  }`}
                >
                  <span>{opt}</span>
                  {i === 2 && <Check size={11} className="text-[#3d8b74]" />}
                </div>
              ))}
              <AuraToggleRow label="Sync Aura accent colors" on isLightMode={isLightMode} />
              <PrimaryAuraButton>Confirm</PrimaryAuraButton>
            </AuraCard>
          </div>
        </PhoneFrame>
      );

    // 16. Icon Pack Gallery
    case 16:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Icon Packs" subtitle="6 installed" isLightMode={isLightMode} right={<span className="text-[7px] text-[#3e7e8b]">Import</span>} />
          <div className="space-y-1.5">
            {[
              { name: 'Linework', sub: 'Minimal outline glyphs', st: 'linework' as const, active: true },
              { name: 'Glass', sub: 'Translucent aura tiles', st: 'glass' as const },
              { name: 'Studio', sub: 'Soft layered gradients', st: 'studio' as const },
              { name: 'Matte Ink', sub: 'Warm paper silhouettes', st: 'matte' as const },
            ].map((pk) => (
              <AuraCard
                key={pk.name}
                isLightMode={isLightMode}
                className={`p-2 flex items-center justify-between ${pk.active ? 'ring-1 ring-[#3e7e8b]/70' : ''}`}
              >
                <div>
                  <p className="text-[8.5px] font-semibold">{pk.name}</p>
                  <p className="text-[6.5px] opacity-55">{pk.sub}</p>
                </div>
                <div className="flex gap-1">
                  <MiniAppTile glyph="phone" style={pk.st} size="sm" />
                  <MiniAppTile glyph="camera" style={pk.st} size="sm" />
                </div>
              </AuraCard>
            ))}
          </div>
        </PhoneFrame>
      );

    // 17. Icon Pack Preview
    case 17:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Linework Pack" subtitle="240 adaptive icons" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 grid grid-cols-4 gap-y-2.5 gap-x-1 my-1">
            {(['phone','message','globe','camera','image','music','calendar','clock','calculator','note','mail','map'] as const).map((g) => (
              <MiniAppTile key={g} glyph={g} style="linework" size="sm" isLightMode={isLightMode} />
            ))}
          </AuraCard>
          <div className="grid grid-cols-3 gap-1.5 mt-2.5">
            {['Squircle', 'Circle', 'Rounded'].map((s, i) => (
              <div key={s} className={`py-1.5 rounded-lg text-center text-[7.5px] ${i === 0 ? 'bg-white/14 font-semibold' : 'bg-white/5 opacity-65'}`}>
                {s}
              </div>
            ))}
          </div>
          <div className="mt-auto">
            <PrimaryAuraButton>Apply Icon Pack</PrimaryAuraButton>
          </div>
        </PhoneFrame>
      );

    // 18. Icon Customization Screen
    case 18:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Edit Icon" subtitle="Camera" isLightMode={isLightMode} />
          <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 border border-white/10 mb-2.5">
            <MiniAppTile glyph="camera" style="glass" size="lg" />
            <div>
              <p className="text-[9.5px] font-semibold">Camera</p>
              <p className="text-[7px] opacity-55">Glass · Squircle</p>
            </div>
          </div>
          <div className="space-y-2.5">
            <div>
              <p className="text-[7px] opacity-50 mb-1">Label</p>
              <div className="h-7 px-2.5 rounded-xl bg-white/7 border border-white/10 flex items-center text-[8.5px]">
                Camera
              </div>
            </div>
            <div>
              <p className="text-[7px] opacity-50 mb-1">Tint swatch</p>
              <div className="flex gap-1.5">
                {['#3d8b74', '#3e7e8b', '#46608c', '#6d5c8a', '#b0935a'].map((c) => (
                  <span key={c} className="w-5 h-5 rounded-full border border-white/25" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="px-2.5 py-2 rounded-xl border border-dashed border-white/20 text-center text-[7.5px] opacity-75">
              Upload custom PNG / SVG
            </div>
          </div>
          <div className="mt-auto">
            <PrimaryAuraButton>Save Changes</PrimaryAuraButton>
          </div>
        </PhoneFrame>
      );

    // 19. Home Screen Layout Customization
    case 19:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Home Layout" isLightMode={isLightMode} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[1, 2].map((p) => (
              <AuraCard key={p} isLightMode={isLightMode} className="p-2 aspect-[9/14] flex flex-col justify-between">
                <span className="text-[7px] opacity-55 font-mono-nums">Page {p}</span>
                <div className="grid grid-cols-4 gap-1 opacity-75">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span key={i} className="aspect-square rounded bg-white/15" />
                  ))}
                </div>
                <div className="h-2 rounded-full bg-white/15" />
              </AuraCard>
            ))}
          </div>
          <AuraCard isLightMode={isLightMode} className="px-2.5 py-1 divide-y divide-white/8">
            <AuraToggleRow label="Dock background" on isLightMode={isLightMode} />
            <AuraToggleRow label="Show app labels" on isLightMode={isLightMode} />
            <AuraLinkRow label="Search position" value="Above dock" isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );

    // 20. Grid & Icon Size Settings
    case 20:
    default:
      return (
        <PhoneFrame isLightMode={isLightMode}>
          <ScreenHeader title="Grid & Icons" isLightMode={isLightMode} />
          <AuraCard isLightMode={isLightMode} className="p-3 grid grid-cols-4 gap-2 mb-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl bg-white/8 border border-white/12 flex items-center justify-center">
                <span className="w-3 h-3 rounded-md bg-white/25" />
              </div>
            ))}
          </AuraCard>
          <AuraCard isLightMode={isLightMode} className="p-3 space-y-3">
            <AuraSlider label="Columns" value="4" pct={50} isLightMode={isLightMode} />
            <AuraSlider label="Rows" value="5" pct={65} isLightMode={isLightMode} />
            <AuraSlider label="Icon scale" value="54px" pct={55} isLightMode={isLightMode} />
            <AuraSlider label="Vertical gap" value="16px" pct={42} isLightMode={isLightMode} />
          </AuraCard>
        </PhoneFrame>
      );
  }
}
