import React, { useRef, useState } from 'react';
import {
  Check,
  CloudSun,
  Image as ImageIcon,
  Music,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  APP_BY_ID,
  APP_CATALOG,
  GLYPH_OPTIONS,
  ICON_PACK_OPTIONS,
  ICON_SHAPE_OPTIONS,
  WALLPAPERS,
} from '../launcher/defaults';
import {
  CustomIconPack,
  GlyphName,
  IconPackId,
  LauncherConfig,
  WallpaperTargetId,
} from '../launcher/types';
import { AppIcon } from '../components/AppIcon';
import { NavParams, ScreenId } from './screenRouter';
import {
  AuraPanel,
  AuraPrimaryBtn,
  MobileHeader,
  SettingSliderRow,
  SettingToggleRow,
} from './ui';

export interface PersonalizationScreensProps {
  screenId: ScreenId;
  params: NavParams;
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  isLight: boolean;
  onUpdateConfig: (patch: Partial<LauncherConfig>) => void;
  onNavigate: (id: ScreenId, params?: NavParams) => void;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function renderPersonalizationScreen(
  p: PersonalizationScreensProps
): React.ReactNode {
  switch (p.screenId) {
    case 10:
      return <WidgetOverviewScreen {...p} />;
    case 11:
      return <WidgetSelectionScreen {...p} />;
    case 12:
      return <WidgetCustomizationScreen {...p} />;
    case 13:
      return <WallpaperGalleryScreen {...p} />;
    case 14:
      return <WallpaperPreviewScreen {...p} />;
    case 15:
      return <ApplyWallpaperScreen {...p} />;
    case 16:
      return <IconPackGalleryScreen {...p} />;
    case 17:
      return <IconPackPreviewScreen {...p} />;
    case 18:
      return <IconCustomizationScreen {...p} />;
    case 19:
      return <HomeLayoutScreen {...p} />;
    case 20:
      return <GridIconSizeScreen {...p} />;
    default:
      return <WidgetOverviewScreen {...p} />;
  }
}

function WidgetOverviewScreen(p: PersonalizationScreensProps) {
  const { config, isLight } = p;
  const activeCount = [
    config.showClockWidget,
    config.showWeatherWidget,
    config.showMusicWidget,
    config.showBatteryWidget,
    config.showQuickControlsWidget,
  ].filter(Boolean).length;

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Widgets"
        subtitle={`${activeCount} active cards`}
        isLight={isLight}
        onBack={p.onBack}
        right={
          <button
            type="button"
            onClick={() => p.onNavigate(11)}
            className="px-3 py-1.5 rounded-full bg-[#3e7e8b] text-white text-[11px] font-medium flex items-center gap-1"
          >
            <Plus size={12} /> Add
          </button>
        }
      />

      {activeCount === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 px-4">
          <p className="text-[14px] font-semibold">No active widgets</p>
          <AuraPrimaryBtn isLight={isLight} onClick={() => p.onNavigate(45)}>
            Open Empty Widget State
          </AuraPrimaryBtn>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto custom-scroll space-y-2.5 pb-2">
          {config.showClockWidget && (
            <AuraPanel
              isLight={isLight}
              onClick={() => p.onNavigate(12, { widgetId: 'clock' })}
              className="p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-[10.5px] opacity-55 uppercase tracking-wider">
                  Editorial Clock
                </p>
                <p className="font-display font-mono-nums text-[28px] leading-tight">
                  09:41
                </p>
              </div>
              <span className="text-[11px] text-[#3e7e8b]">Edit</span>
            </AuraPanel>
          )}
          {config.showWeatherWidget && (
            <AuraPanel
              isLight={isLight}
              onClick={() => p.onNavigate(12, { widgetId: 'weather' })}
              className="p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <CloudSun size={22} className="text-[#b0935a]" />
                <div>
                  <p className="text-[13.5px] font-semibold">Chennai</p>
                  <p className="text-[11px] opacity-55">Clear · H 31° L 25°</p>
                </div>
              </div>
              <span className="font-mono-nums text-[20px]">29°</span>
            </AuraPanel>
          )}
          {config.showMusicWidget && (
            <AuraPanel
              isLight={isLight}
              onClick={() => p.onNavigate(12, { widgetId: 'music' })}
              className="p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Music size={20} className="text-[#6d5c8a]" />
                <div>
                  <p className="text-[13px] font-semibold">Coastal Rain</p>
                  <p className="text-[11px] opacity-55">Aarav Menon</p>
                </div>
              </div>
              <span className="text-[11px] text-[#3e7e8b]">Edit</span>
            </AuraPanel>
          )}
          {config.showBatteryWidget && (
            <AuraPanel
              isLight={isLight}
              onClick={() => p.onNavigate(12, { widgetId: 'battery' })}
              className="p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-[10.5px] opacity-55">Battery</p>
                <p className="font-mono-nums text-[18px] font-semibold">82%</p>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] opacity-55">Storage</p>
                <p className="font-mono-nums text-[18px] font-semibold">
                  168 GB
                </p>
              </div>
            </AuraPanel>
          )}
          <div className="pt-2">
            <AuraPrimaryBtn
              variant="ghost"
              isLight={isLight}
              onClick={() => {
                p.onUpdateConfig({
                  showClockWidget: false,
                  showWeatherWidget: false,
                  showMusicWidget: false,
                  showBatteryWidget: false,
                  showQuickControlsWidget: false,
                });
                p.onNavigate(45);
              }}
            >
              <Trash2 size={14} /> Clear All Widgets (Screen 45)
            </AuraPrimaryBtn>
          </div>
        </div>
      )}
    </div>
  );
}

function WidgetSelectionScreen(p: PersonalizationScreensProps) {
  const { config, isLight } = p;
  const items = [
    {
      key: 'showClockWidget' as const,
      title: 'Editorial Clock',
      sub: '4 × 2 · Minimal tabular numerals',
      on: config.showClockWidget,
    },
    {
      key: 'showWeatherWidget' as const,
      title: 'Weather Forecast',
      sub: '4 × 1 · Live Aura card',
      on: config.showWeatherWidget,
    },
    {
      key: 'showMusicWidget' as const,
      title: 'Now Playing Mini',
      sub: '4 × 1 · Audio transport card',
      on: config.showMusicWidget,
    },
    {
      key: 'showBatteryWidget' as const,
      title: 'Battery & Storage',
      sub: '4 × 1 · AMOLED telemetry',
      on: config.showBatteryWidget,
    },
    {
      key: 'showQuickControlsWidget' as const,
      title: 'Quick Controls',
      sub: '4 × 1 · Wi-Fi, Focus, Brightness',
      on: config.showQuickControlsWidget,
    },
  ];

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Add Widget"
        subtitle="Aura Glass Library"
        isLight={isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 overflow-y-auto custom-scroll space-y-2.5">
        {items.map((w) => (
          <AuraPanel
            key={w.key}
            isLight={isLight}
            className="p-3.5 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-semibold">{w.title}</p>
              <p className="text-[11px] opacity-55">{w.sub}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                p.onUpdateConfig({ [w.key]: !w.on });
                p.onNotify(w.on ? `Removed ${w.title}` : `Added ${w.title}`);
              }}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium shrink-0 ${
                w.on
                  ? 'bg-[#3d8b74]/25 text-[#3d8b74]'
                  : 'bg-white text-[#090b0e]'
              }`}
            >
              {w.on ? 'Active' : '+ Add'}
            </button>
          </AuraPanel>
        ))}
      </div>
    </div>
  );
}

function WidgetCustomizationScreen(p: PersonalizationScreensProps) {
  const { config, isLight } = p;
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Edit Widget"
        subtitle="Live card tuning"
        isLight={isLight}
        onBack={p.onBack}
      />

      <AuraPanel
        isLight={isLight}
        className="px-4 py-3.5 mb-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <CloudSun size={22} className="text-[#b0935a]" />
          <div>
            <p className="text-[13px] font-semibold">Chennai</p>
            <p className="text-[11px] opacity-60">
              {config.widgetShowForecast !== false
                ? 'Partly cloudy · H 31° L 25°'
                : 'Partly cloudy'}
            </p>
          </div>
        </div>
        <span className="font-mono-nums text-[22px]">29°</span>
      </AuraPanel>

      <AuraPanel isLight={isLight} className="px-4 py-2 mb-4">
        <SettingSliderRow
          label="Surface opacity"
          value={config.widgetOpacity ?? 72}
          min={20}
          max={100}
          unit="%"
          onChange={(v) => p.onUpdateConfig({ widgetOpacity: v })}
        />
        <SettingSliderRow
          label="Corner radius"
          value={config.widgetRadius ?? 20}
          min={8}
          max={32}
          unit="px"
          onChange={(v) => p.onUpdateConfig({ widgetRadius: v })}
        />
        <SettingSliderRow
          label="Aura border edge"
          value={config.auraIntensity}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => p.onUpdateConfig({ auraIntensity: v })}
        />
        <SettingToggleRow
          label="Show forecast summary"
          checked={config.widgetShowForecast !== false}
          isLight={isLight}
          onChange={(v) => p.onUpdateConfig({ widgetShowForecast: v })}
        />
        <SettingToggleRow
          label="Compact padding"
          checked={Boolean(config.widgetCompact)}
          isLight={isLight}
          onChange={(v) => p.onUpdateConfig({ widgetCompact: v })}
        />
      </AuraPanel>

      <div className="mt-auto">
        <AuraPrimaryBtn
          isLight={isLight}
          onClick={() => {
            p.onNotify('Saved widget style');
            p.onBack();
          }}
        >
          Save Widget Style
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function WallpaperGalleryScreen(p: PersonalizationScreensProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        p.onUpdateConfig({
          wallpaperId: 'custom',
          customWallpaperUrl: reader.result,
        });
        p.onNotify('Uploaded custom wallpaper');
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Wallpapers"
        subtitle="AMOLED Dark Aura & Custom"
        isLight={p.isLight}
        onBack={p.onBack}
        right={
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              p.isLight ? 'bg-black/6' : 'bg-white/10'
            }`}
          >
            <Upload size={15} />
          </button>
        }
      />
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      <div className="flex-1 overflow-y-auto custom-scroll grid grid-cols-2 gap-2.5 pb-2">
        {WALLPAPERS.map((w) => {
          const sel = p.config.wallpaperId === w.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => p.onNavigate(14, { wallpaperId: w.id })}
              className={`aspect-[9/15] rounded-2xl overflow-hidden relative border text-left transition-transform active:scale-[0.98] ${
                sel ? 'border-[#b0935a] ring-1 ring-[#b0935a]' : 'border-white/12'
              }`}
            >
              {w.kind === 'image' ? (
                <img
                  src={w.value}
                  alt={w.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full" style={{ background: w.value }} />
              )}
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/85 to-transparent flex items-center justify-between">
                <span className="text-[11px] font-medium text-white">
                  {w.name}
                </span>
                {sel && <Check size={12} className="text-[#b0935a]" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WallpaperPreviewScreen(p: PersonalizationScreensProps) {
  const wpId = p.params.wallpaperId ?? p.config.wallpaperId;
  const wp = WALLPAPERS.find((w) => w.id === wpId) ?? WALLPAPERS[0];

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0 relative">
      <div className="rounded-3xl overflow-hidden flex-1 relative border border-white/12 mb-3">
        {wp.kind === 'image' ? (
          <img
            src={wp.value}
            alt={wp.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full" style={{ background: wp.value }} />
        )}
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: p.config.wallpaperDim / 100 }}
        />
        <div className="absolute top-12 inset-x-0 text-center text-white">
          <p className="font-display font-mono-nums text-[44px] leading-none">
            09:41
          </p>
          <p className="text-[12px] opacity-75 mt-1">{wp.name}</p>
        </div>
      </div>

      <AuraPanel isLight={p.isLight} className="px-4 py-1.5 mb-3">
        <SettingSliderRow
          label="Dim overlay"
          value={p.config.wallpaperDim}
          min={0}
          max={65}
          unit="%"
          onChange={(v) => p.onUpdateConfig({ wallpaperDim: v })}
        />
        <SettingSliderRow
          label="Blur depth"
          value={p.config.wallpaperBlur}
          min={0}
          max={24}
          unit="px"
          onChange={(v) => p.onUpdateConfig({ wallpaperBlur: v })}
        />
      </AuraPanel>

      <div className="grid grid-cols-2 gap-2">
        <AuraPrimaryBtn variant="ghost" isLight={p.isLight} onClick={p.onBack}>
          Back
        </AuraPrimaryBtn>
        <AuraPrimaryBtn
          isLight={p.isLight}
          onClick={() => p.onNavigate(15, { wallpaperId: wp.id })}
        >
          Apply
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function ApplyWallpaperScreen(p: PersonalizationScreensProps) {
  const wpId = p.params.wallpaperId ?? p.config.wallpaperId;
  const wp = WALLPAPERS.find((w) => w.id === wpId) ?? WALLPAPERS[0];
  const [target, setTarget] = useState<WallpaperTargetId>(
    p.config.wallpaperTarget ?? 'both'
  );

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Apply Wallpaper"
        subtitle={wp.name}
        isLight={p.isLight}
        onBack={p.onBack}
      />

      <div className="space-y-2.5 mb-4">
        {(
          [
            { id: 'home', label: 'Home Screen', desc: 'Behind icons & Aura dock' },
            { id: 'lock', label: 'Lock Screen', desc: 'Clock & notification veil' },
            { id: 'both', label: 'Home & Lock Screen', desc: 'Seamless transition' },
          ] as const
        ).map((opt) => (
          <AuraPanel
            key={opt.id}
            isLight={p.isLight}
            onClick={() => setTarget(opt.id)}
            className={`p-4 flex items-center justify-between ${
              target === opt.id ? 'ring-1 ring-[#b0935a]' : ''
            }`}
          >
            <div>
              <p className="text-[13px] font-semibold">{opt.label}</p>
              <p className="text-[11px] opacity-55">{opt.desc}</p>
            </div>
            {target === opt.id && <Check size={16} className="text-[#b0935a]" />}
          </AuraPanel>
        ))}
      </div>

      <AuraPanel isLight={p.isLight} className="px-4 py-1.5 mb-4">
        <SettingToggleRow
          label="Sync Aura colors from wallpaper"
          checked={p.config.syncAuraFromWallpaper !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ syncAuraFromWallpaper: v })}
        />
      </AuraPanel>

      <div className="mt-auto">
        <AuraPrimaryBtn
          isLight={p.isLight}
          onClick={() => {
            p.onUpdateConfig({
              wallpaperId: wp.id,
              wallpaperTarget: target,
              accentColor: wp.accentColor,
            });
            p.onNotify(`Applied ${wp.name}`);
            p.onNavigate(1);
          }}
        >
          <ImageIcon size={15} /> Confirm Wallpaper
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function IconPackGalleryScreen(p: PersonalizationScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Icon Packs"
        subtitle="6 built-in styles"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 overflow-y-auto custom-scroll space-y-2.5 pb-2">
        {ICON_PACK_OPTIONS.map((pack) => {
          const active = p.config.iconPack === pack.id;
          return (
            <AuraPanel
              key={pack.id}
              isLight={p.isLight}
              onClick={() => p.onNavigate(17, { packId: pack.id })}
              className={`p-3.5 ${active ? 'ring-1 ring-[#3e7e8b]' : ''}`}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <p className="text-[13px] font-semibold">{pack.name}</p>
                  <p className="text-[11px] opacity-55">{pack.description}</p>
                </div>
                {active && (
                  <span className="text-[10.5px] font-medium text-[#3e7e8b]">
                    Active
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {['phone', 'camera', 'music', 'mail'].map((id) => (
                  <AppIcon
                    key={id}
                    app={APP_BY_ID[id]}
                    pack={pack.id}
                    shape={p.config.iconShape}
                    size={36}
                    accentColor={p.config.accentColor}
                    showBadge={false}
                    isLightWallpaper={pack.id === 'matte'}
                  />
                ))}
              </div>
            </AuraPanel>
          );
        })}
      </div>
    </div>
  );
}

function IconPackPreviewScreen(p: PersonalizationScreensProps) {
  const packId = (p.params.packId ?? p.config.iconPack) as IconPackId;
  const packMeta =
    ICON_PACK_OPTIONS.find((x) => x.id === packId) ?? ICON_PACK_OPTIONS[0];

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title={packMeta.name}
        subtitle={packMeta.description}
        isLight={p.isLight}
        onBack={p.onBack}
      />

      <AuraPanel isLight={p.isLight} className="p-4 mb-4">
        <div className="grid grid-cols-4 gap-y-4 gap-x-2">
          {APP_CATALOG.slice(0, 12).map((app) => (
            <div key={app.id} className="flex flex-col items-center gap-1">
              <AppIcon
                app={app}
                pack={packId}
                shape={p.config.iconShape}
                size={46}
                accentColor={p.config.accentColor}
                showBadge={false}
                isLightWallpaper={packId === 'matte'}
              />
              <span className="text-[10px] opacity-65 truncate max-w-full">
                {app.name}
              </span>
            </div>
          ))}
        </div>
      </AuraPanel>

      <div className="mt-auto space-y-2">
        <AuraPrimaryBtn
          isLight={p.isLight}
          onClick={() => {
            p.onUpdateConfig({ iconPack: packId, activeImportedPackId: null });
            p.onNotify(`Applied ${packMeta.name} pack`);
            p.onNavigate(1);
          }}
        >
          Apply {packMeta.name} Pack
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function IconCustomizationScreen(p: PersonalizationScreensProps) {
  const appId = p.params.appId ?? 'music';
  const app = APP_BY_ID[appId] ?? APP_BY_ID.music;
  const existing = p.config.appOverrides[app.id] ?? {};
  const [label, setLabel] = useState(existing.customName ?? app.name);
  const [glyph, setGlyph] = useState<GlyphName>(
    existing.customGlyph ?? app.glyph
  );
  const [color, setColor] = useState(existing.customColor ?? app.primaryColor);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        p.onUpdateConfig({
          appOverrides: {
            ...p.config.appOverrides,
            [app.id]: { ...existing, customImageUrl: reader.result },
          },
        });
        p.onNotify('Custom icon image applied');
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Customize Icon"
        subtitle={app.name}
        isLight={p.isLight}
        onBack={p.onBack}
      />

      <div className="flex flex-col items-center py-2 mb-3">
        <AppIcon
          app={app}
          pack={p.config.iconPack}
          shape={p.config.iconShape}
          size={66}
          accentColor={p.config.accentColor}
          override={{
            ...existing,
            customGlyph: glyph,
            customColor: color,
            customName: label,
          }}
          importedPack={p.importedPack}
          showBadge={false}
          isLightWallpaper={p.isLight}
        />
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll space-y-3 pb-2">
        <AuraPanel isLight={p.isLight} className="p-3.5 space-y-2">
          <label className="text-[11px] opacity-55">Custom Label</label>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full h-9 rounded-lg px-3 bg-white/8 outline-none text-[13px]"
          />
        </AuraPanel>

        <AuraPanel isLight={p.isLight} className="p-3.5">
          <p className="text-[11px] opacity-55 mb-2">Icon Shape</p>
          <div className="grid grid-cols-3 gap-1.5">
            {ICON_SHAPE_OPTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => p.onUpdateConfig({ iconShape: s.id })}
                className={`py-1.5 rounded-lg text-[11px] ${
                  p.config.iconShape === s.id
                    ? 'bg-[#3e7e8b] text-white'
                    : p.isLight
                    ? 'bg-black/6'
                    : 'bg-white/8'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </AuraPanel>

        <AuraPanel isLight={p.isLight} className="p-3.5">
          <p className="text-[11px] opacity-55 mb-2">Glyph</p>
          <div className="grid grid-cols-6 gap-1.5">
            {GLYPH_OPTIONS.slice(0, 12).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGlyph(g)}
                className={`py-1.5 rounded-lg text-[9px] truncate ${
                  glyph === g
                    ? 'bg-[#b0935a] text-[#090b0e] font-semibold'
                    : 'bg-white/6 opacity-70'
                }`}
              >
                {g.slice(0, 4)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3">
            {['#3d8b74', '#3e7e8b', '#46608c', '#6d5c8a', '#b0935a', '#e11d48'].map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Color ${c}`}
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full border ${
                    color === c ? 'border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              )
            )}
          </div>
        </AuraPanel>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className={`w-full h-10 rounded-xl text-[12px] font-medium flex items-center justify-center gap-2 ${
            p.isLight ? 'bg-black/6' : 'bg-white/8 border border-white/10'
          }`}
        >
          <Upload size={13} /> Upload Custom PNG / SVG
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2">
        <AuraPrimaryBtn
          variant="ghost"
          isLight={p.isLight}
          onClick={() => {
            const next = { ...p.config.appOverrides };
            delete next[app.id];
            p.onUpdateConfig({ appOverrides: next });
            p.onNotify('Reset icon to default');
            p.onBack();
          }}
        >
          <RotateCcw size={13} /> Reset
        </AuraPrimaryBtn>
        <AuraPrimaryBtn
          isLight={p.isLight}
          onClick={() => {
            p.onUpdateConfig({
              appOverrides: {
                ...p.config.appOverrides,
                [app.id]: {
                  ...existing,
                  customName: label,
                  customGlyph: glyph,
                  customColor: color,
                },
              },
            });
            p.onNotify('Saved icon customization');
            p.onBack();
          }}
        >
          Save
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function HomeLayoutScreen(p: PersonalizationScreensProps) {
  const { config, isLight } = p;
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Home Layout"
        subtitle="Pages, dock & search bar"
        isLight={isLight}
        onBack={p.onBack}
      />

      <AuraPanel isLight={isLight} className="px-4 py-1.5 mb-3">
        <SettingToggleRow
          label="Show status bar"
          checked={config.showStatusBar}
          isLight={isLight}
          onChange={(v) => p.onUpdateConfig({ showStatusBar: v })}
        />
        <SettingToggleRow
          label="Home icon labels"
          checked={config.showHomeLabels}
          isLight={isLight}
          onChange={(v) => p.onUpdateConfig({ showHomeLabels: v })}
        />
        <SettingToggleRow
          label="Dock icon labels"
          checked={config.showDockLabels}
          isLight={isLight}
          onChange={(v) => p.onUpdateConfig({ showDockLabels: v })}
        />
      </AuraPanel>

      <AuraPanel isLight={isLight} className="p-3.5 mb-3">
        <p className="text-[11.5px] font-medium mb-2">Dock Icon Count</p>
        <div className="grid grid-cols-3 gap-1.5">
          {([3, 4, 5] as const).map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => p.onUpdateConfig({ dockCount: cnt })}
              className={`py-2 rounded-xl text-[12px] font-mono-nums ${
                config.dockCount === cnt
                  ? 'bg-[#3e7e8b] text-white'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {cnt} apps
            </button>
          ))}
        </div>
      </AuraPanel>

      <AuraPanel isLight={isLight} className="p-3.5 mb-3">
        <p className="text-[11.5px] font-medium mb-2">Dock Surface</p>
        <div className="grid grid-cols-4 gap-1.5">
          {(['glass', 'solid', 'subtle', 'hidden'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => p.onUpdateConfig({ dockStyle: d })}
              className={`py-1.5 rounded-lg text-[11px] capitalize ${
                config.dockStyle === d
                  ? 'bg-white text-[#090b0e] font-semibold'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </AuraPanel>

      <AuraPrimaryBtn isLight={isLight} onClick={() => p.onNavigate(20)}>
        Open Grid & Icon Size
      </AuraPrimaryBtn>
    </div>
  );
}

function GridIconSizeScreen(p: PersonalizationScreensProps) {
  const { config, isLight } = p;
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Grid & Icon Size"
        subtitle={`${config.columns} × ${config.rows} matrix`}
        isLight={isLight}
        onBack={p.onBack}
      />

      <AuraPanel isLight={isLight} className="p-4 mb-4">
        <div
          className="grid gap-2 justify-items-center"
          style={{
            gridTemplateColumns: `repeat(${config.columns}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: config.columns * 2 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-white/10 border border-white/15"
              style={{
                width: `${Math.max(24, Math.min(44, config.iconSize * 0.72))}px`,
                height: `${Math.max(24, Math.min(44, config.iconSize * 0.72))}px`,
              }}
            />
          ))}
        </div>
      </AuraPanel>

      <AuraPanel isLight={isLight} className="px-4 py-2 mb-4">
        <div className="py-2">
          <p className="text-[12px] font-medium mb-2">Columns</p>
          <div className="grid grid-cols-3 gap-1.5">
            {([3, 4, 5] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => p.onUpdateConfig({ columns: c })}
                className={`py-1.5 rounded-xl font-mono-nums text-[12px] ${
                  config.columns === c
                    ? 'bg-[#3e7e8b] text-white'
                    : p.isLight
                    ? 'bg-black/6'
                    : 'bg-white/8'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <SettingSliderRow
          label="Icon size"
          value={config.iconSize}
          min={40}
          max={64}
          unit="px"
          onChange={(v) => p.onUpdateConfig({ iconSize: v })}
        />
        <SettingSliderRow
          label="Label size"
          value={config.labelSize}
          min={10}
          max={13}
          unit="px"
          onChange={(v) => p.onUpdateConfig({ labelSize: v })}
        />
      </AuraPanel>

      <div className="mt-auto">
        <AuraPrimaryBtn isLight={isLight} onClick={() => p.onNavigate(1)}>
          Preview on Home Screen
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}
