import { useRef, useState } from 'react';
import {
  Archive,
  Check,
  Download,
  Grid,
  LayoutTemplate,
  Palette,
  Play,
  RotateCcw,
  Shapes,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  APP_BY_ID,
  AURA_PALETTES,
  FONT_OPTIONS,
  ICON_PACK_OPTIONS,
  ICON_SHAPE_OPTIONS,
  THEME_PRESETS,
  WALLPAPERS,
} from '../launcher/defaults';
import {
  parseImportedConfig,
  parseImportedIconPack,
} from '../launcher/logic';
import {
  AuraPaletteId,
  ClockStyleId,
  CustomIconPack,
  DockStyleId,
  DrawerAnimationId,
  GestureActionId,
  HomeEffectId,
  IconPackId,
  IconShapeId,
  IndicatorStyleId,
  LaunchAnimationId,
  LauncherConfig,
  LauncherFontId,
  PageTransitionId,
  SearchPositionId,
  SearchStyleId,
} from '../launcher/types';
import { AppIcon } from './AppIcon';

export type CustomizerTabId =
  | 'themes'
  | 'icons'
  | 'layout'
  | 'widgets'
  | 'motion'
  | 'backup';

const TABS: Array<{ id: CustomizerTabId; label: string; icon: typeof Palette }> = [
  { id: 'themes', label: 'Themes', icon: Palette },
  { id: 'icons', label: 'Icons', icon: Shapes },
  { id: 'layout', label: 'Layout', icon: Grid },
  { id: 'widgets', label: 'Widgets', icon: LayoutTemplate },
  { id: 'motion', label: 'Motion', icon: Play },
  { id: 'backup', label: 'Backup', icon: Archive },
];

interface CustomizePanelProps {
  config: LauncherConfig;
  activeTab: CustomizerTabId;
  onTabChange: (tab: CustomizerTabId) => void;
  onUpdate: (patch: Partial<LauncherConfig>) => void;
  onApplyPreset: (presetId: string) => void;
  onSelectPack: (pack: IconPackId, importedPackId?: string | null) => void;
  onAddPage: () => void;
  onRemovePage: () => void;
  onImportPack: (pack: CustomIconPack) => void;
  onDeleteImportedPack: (packId: string) => void;
  onImportConfig: (next: LauncherConfig) => void;
  onResetAll: () => void;
  onNotify: (msg: string) => void;
  onCloseMobile?: () => void;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2.5">
      {children}
    </h4>
  );
}

function SegmentedRow<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (val: T) => void;
}) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              active
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full py-2.5 flex items-center justify-between gap-3 text-left group"
    >
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
          {label}
        </p>
        {description && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            {description}
          </p>
        )}
      </div>
      <div
        className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
          checked ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </div>
    </button>
  );
}

function RangeRow({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {label}
        </span>
        <span className="font-mono-nums text-slate-500 dark:text-slate-400">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
        className="launcher-range w-full"
      />
    </div>
  );
}

export function CustomizePanel({
  config,
  activeTab,
  onTabChange,
  onUpdate,
  onApplyPreset,
  onSelectPack,
  onAddPage,
  onRemovePage,
  onImportPack,
  onDeleteImportedPack,
  onImportConfig,
  onResetAll,
  onNotify,
  onCloseMobile,
}: CustomizePanelProps) {
  const wallpaperFileRef = useRef<HTMLInputElement>(null);
  const packFileRef = useRef<HTMLInputElement>(null);
  const configFileRef = useRef<HTMLInputElement>(null);
  const [packText, setPackText] = useState('');
  const [packError, setPackError] = useState<string | null>(null);
  const [backupError, setBackupError] = useState<string | null>(null);

  const handleWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdate({
          wallpaperId: 'custom',
          customWallpaperUrl: reader.result,
        });
        onNotify('Custom wallpaper applied');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImportPackFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedIconPack(content);
      if (parsed.error || !parsed.pack) {
        setPackError(parsed.error ?? 'Invalid icon pack.');
        return;
      }
      setPackError(null);
      onImportPack(parsed.pack);
      onNotify(`Imported icon pack "${parsed.pack.name}"`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleImportPackJson = () => {
    const parsed = parseImportedIconPack(packText);
    if (parsed.error || !parsed.pack) {
      setPackError(parsed.error ?? 'Invalid JSON.');
      return;
    }
    setPackError(null);
    setPackText('');
    onImportPack(parsed.pack);
    onNotify(`Imported icon pack "${parsed.pack.name}"`);
  };

  const handleExportSamplePack = () => {
    const sample: CustomIconPack = {
      id: 'vela-custom-sample',
      name: 'Emerald Studio Pack',
      author: 'Custom',
      basePack: config.iconPack,
      overrides: {
        phone: { color: '#059669', label: 'Call' },
        messages: { color: '#0d9488', label: 'Chat' },
        browser: { color: '#0284c7', label: 'Web' },
        camera: { color: '#334155', label: 'Lens' },
        music: { color: '#c2410c', label: 'Audio' },
      },
    };
    const blob = new Blob([JSON.stringify(sample, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vela-icon-pack-template.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Icon pack template downloaded');
  };

  const handleExportConfig = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vela-launcher-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Launcher setup exported');
  };

  const handleImportConfigFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedConfig(content);
      if (parsed.error || !parsed.config) {
        setBackupError(parsed.error ?? 'Could not restore backup.');
        return;
      }
      setBackupError(null);
      onImportConfig(parsed.config);
      onNotify('Launcher setup restored');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const sampleApps = [APP_BY_ID.phone, APP_BY_ID.camera, APP_BY_ID.music];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
      {/* Mobile sheet grab bar + header */}
      {onCloseMobile && (
        <div className="shrink-0 pt-2.5 pb-1 px-5 border-b border-slate-200 dark:border-slate-800">
          <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" />
          <div className="flex items-center justify-between pb-2">
            <h3 className="font-display text-base font-semibold">Customize</h3>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close customization sheet"
              className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Tab rail — all 6 tabs visible cleanly without horizontal clipping */}
      <nav
        aria-label="Customization sections"
        className="px-2 pt-2 pb-1.5 border-b border-slate-200 dark:border-slate-800 grid grid-cols-6 gap-1 shrink-0"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-selected={active}
              className={`py-2 px-1 rounded-lg text-[10px] font-medium flex flex-col items-center justify-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={14} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Scrollable tab body */}
      <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-6">
        {activeTab === 'themes' && (
          <>
            <div>
              <SectionLabel>Curated Presets</SectionLabel>
              <div className="space-y-2">
                {THEME_PRESETS.map((preset) => {
                  const active = config.themeId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset.id)}
                      className={`w-full p-2.5 rounded-xl border flex items-center gap-3 text-left transition-all ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div
                        className="w-11 h-11 rounded-lg shrink-0 shadow-sm border border-black/10"
                        style={{ background: preset.previewGradient }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold truncate">
                          {preset.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                          {preset.description}
                        </p>
                      </div>
                      {active && (
                        <Check size={15} className="text-blue-600 shrink-0 mr-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-semibold">Wallpaper</h4>
                <button
                  type="button"
                  onClick={() => wallpaperFileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Upload size={12} />
                  Upload photo
                </button>
                <input
                  ref={wallpaperFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleWallpaperUpload}
                  className="hidden"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                {WALLPAPERS.map((wp) => {
                  const active = config.wallpaperId === wp.id;
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() =>
                        onUpdate({
                          wallpaperId: wp.id,
                          accentColor: wp.accentColor,
                        })
                      }
                      aria-label={`Select wallpaper ${wp.name}`}
                      className={`group relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all ${
                        active
                          ? 'border-blue-600 scale-[0.98]'
                          : 'border-transparent hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      {wp.kind === 'image' ? (
                        <img
                          src={wp.value}
                          alt={wp.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full"
                          style={{ background: wp.value }}
                        />
                      )}
                      <span className="absolute inset-x-0 bottom-0 px-1 py-1 text-[9px] font-medium text-white bg-gradient-to-t from-black/75 to-transparent truncate">
                        {wp.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <RangeRow
                label="Wallpaper dim"
                value={config.wallpaperDim}
                min={0}
                max={65}
                unit="%"
                onChange={(v) => onUpdate({ wallpaperDim: v })}
              />
              <RangeRow
                label="Wallpaper blur"
                value={config.wallpaperBlur}
                min={0}
                max={20}
                unit="px"
                onChange={(v) => onUpdate({ wallpaperBlur: v })}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold">Ambient Aura Lighting</h4>
                <button
                  type="button"
                  role="switch"
                  aria-checked={config.auraEnabled}
                  aria-label="Toggle ambient aura border"
                  onClick={() => onUpdate({ auraEnabled: !config.auraEnabled })}
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                    config.auraEnabled ? 'bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                      config.auraEnabled ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-2">
                {AURA_PALETTES.map((pal) => {
                  const active = config.auraPalette === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => onUpdate({ auraPalette: pal.id as AuraPaletteId })}
                      className={`w-full p-2 rounded-xl border flex items-center justify-between gap-3 text-left transition-all ${
                        active
                          ? 'border-teal-600/80 bg-teal-50/50 dark:bg-teal-950/25'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{pal.name}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          {pal.description}
                        </p>
                      </div>
                      <div className="flex items-center -space-x-1 shrink-0">
                        {pal.colors.map((c) => (
                          <span
                            key={c}
                            className="w-3.5 h-3.5 rounded-full border border-white/20"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              <RangeRow
                label="Aura intensity"
                value={config.auraIntensity}
                min={0}
                max={100}
                unit="%"
                onChange={(v) => onUpdate({ auraIntensity: v })}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>Accent Color</SectionLabel>
              <div className="flex items-center gap-2 flex-wrap">
                {ACCENT_SWATCHES.map((swatch) => {
                  const active = config.accentColor === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      aria-label={`Accent ${swatch.name}`}
                      onClick={() => onUpdate({ accentColor: swatch.hex })}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform active:scale-90 ${
                        active
                          ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white dark:ring-offset-slate-900'
                          : ''
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {active && <Check size={14} className="text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {activeTab === 'icons' && (
          <>
            <div>
              <SectionLabel>Icon Packs</SectionLabel>
              <div className="space-y-2">
                {ICON_PACK_OPTIONS.map((pk) => {
                  const active =
                    config.iconPack === pk.id && !config.activeImportedPackId;
                  const needsDarkBacking = pk.id === 'glass' || pk.id === 'linework';
                  return (
                    <button
                      key={pk.id}
                      type="button"
                      onClick={() => onSelectPack(pk.id, null)}
                      className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-all ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold">{pk.name}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {pk.description}
                        </p>
                      </div>
                      <div
                        className={`flex items-center -space-x-1.5 shrink-0 p-1 rounded-lg ${
                          needsDarkBacking
                            ? 'bg-gradient-to-br from-slate-700 to-slate-900'
                            : pk.id === 'dynamic'
                            ? 'bg-slate-100'
                            : 'bg-slate-100/90 dark:bg-slate-800/80'
                        }`}
                      >
                        {sampleApps.map((sample) => (
                          <AppIcon
                            key={sample.id}
                            app={sample}
                            pack={pk.id}
                            shape={config.iconShape}
                            size={26}
                            accentColor={config.accentColor}
                            showBadge={false}
                            isLightWallpaper={pk.id === 'matte' || pk.id === 'dynamic'}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {config.importedPacks.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <SectionLabel>Imported Packs</SectionLabel>
                <div className="space-y-2">
                  {config.importedPacks.map((pk) => {
                    const active = config.activeImportedPackId === pk.id;
                    return (
                      <div
                        key={pk.id}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                          active
                            ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectPack(pk.basePack, pk.id)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <p className="text-xs font-semibold truncate">{pk.name}</p>
                          <p className="text-[11px] text-slate-500">
                            Base: {pk.basePack} · {Object.keys(pk.overrides).length} overrides
                          </p>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete pack ${pk.name}`}
                          onClick={() => onDeleteImportedPack(pk.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>Icon Shape</SectionLabel>
              <div className="grid grid-cols-3 gap-2">
                {ICON_SHAPE_OPTIONS.map((sh) => {
                  const active = config.iconShape === sh.id;
                  return (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => onUpdate({ iconShape: sh.id as IconShapeId })}
                      className={`py-2.5 px-2 rounded-xl border flex flex-col items-center gap-1.5 transition-colors ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <AppIcon
                        app={APP_BY_ID.browser}
                        pack={config.iconPack}
                        shape={sh.id}
                        size={28}
                        accentColor={config.accentColor}
                        showBadge={false}
                      />
                      <span className="text-[11px] font-medium">{sh.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <RangeRow
                label="Icon size"
                value={config.iconSize}
                min={44}
                max={68}
                unit="px"
                onChange={(v) => onUpdate({ iconSize: v })}
              />
              <RangeRow
                label="Label size"
                value={config.labelSize}
                min={10}
                max={13}
                unit="px"
                onChange={(v) => onUpdate({ labelSize: v })}
              />
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Label contrast
                </p>
                <SegmentedRow
                  value={config.labelTone}
                  onChange={(v) => onUpdate({ labelTone: v })}
                  options={[
                    { value: 'auto', label: 'Auto' },
                    { value: 'light', label: 'Light' },
                    { value: 'dark', label: 'Dark' },
                  ]}
                />
              </div>
              <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
                <ToggleRow
                  label="Home screen labels"
                  checked={config.showHomeLabels}
                  onToggle={() =>
                    onUpdate({ showHomeLabels: !config.showHomeLabels })
                  }
                />
                <ToggleRow
                  label="Dock labels"
                  checked={config.showDockLabels}
                  onToggle={() =>
                    onUpdate({ showDockLabels: !config.showDockLabels })
                  }
                />
                <ToggleRow
                  label="Notification badges"
                  checked={config.showBadges}
                  onToggle={() => onUpdate({ showBadges: !config.showBadges })}
                />
              </div>
            </div>

            {/* Custom Icon Pack Import */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold">Import Icon Pack JSON</h4>
                <button
                  type="button"
                  onClick={handleExportSamplePack}
                  className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <Download size={11} />
                  Template
                </button>
              </div>
              <textarea
                rows={3}
                value={packText}
                onChange={(e) => setPackText(e.target.value)}
                placeholder='{"name":"My Pack","basePack":"linework","overrides":{"phone":{"color":"#059669"}}}'
                aria-label="Paste icon pack JSON"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {packError && (
                <p className="text-[11px] text-rose-600 dark:text-rose-400">
                  {packError}
                </p>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleImportPackJson}
                  className="flex-1 h-9 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  Apply JSON Pack
                </button>
                <button
                  type="button"
                  onClick={() => packFileRef.current?.click()}
                  className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Upload size={13} />
                  File
                </button>
                <input
                  ref={packFileRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportPackFile}
                  className="hidden"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'layout' && (
          <>
            <div className="space-y-4">
              <div>
                <SectionLabel>Grid Columns</SectionLabel>
                <SegmentedRow<3 | 4 | 5>
                  value={config.columns}
                  onChange={(v) => onUpdate({ columns: v })}
                  options={[
                    { value: 3, label: '3 Col' },
                    { value: 4, label: '4 Col' },
                    { value: 5, label: '5 Col' },
                  ]}
                />
              </div>
              <RangeRow
                label="Horizontal spacing"
                value={config.gridGapX}
                min={6}
                max={24}
                unit="px"
                onChange={(v) => onUpdate({ gridGapX: v })}
              />
              <RangeRow
                label="Vertical spacing"
                value={config.gridGapY}
                min={10}
                max={32}
                unit="px"
                onChange={(v) => onUpdate({ gridGapY: v })}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">
                  Home Pages ({config.pages.length})
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={config.pages.length <= 1}
                    onClick={onRemovePage}
                    className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Remove
                  </button>
                  <button
                    type="button"
                    onClick={onAddPage}
                    className="h-8 px-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium"
                  >
                    Add page
                  </button>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Page indicator
                </p>
                <SegmentedRow<IndicatorStyleId>
                  value={config.indicatorStyle}
                  onChange={(v) => onUpdate({ indicatorStyle: v })}
                  options={[
                    { value: 'dots', label: 'Dots' },
                    { value: 'bar', label: 'Line' },
                    { value: 'numbers', label: '1/2' },
                    { value: 'hidden', label: 'Off' },
                  ]}
                />
              </div>
              <ToggleRow
                label="Show status bar"
                checked={config.showStatusBar}
                onToggle={() =>
                  onUpdate({ showStatusBar: !config.showStatusBar })
                }
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div>
                <SectionLabel>Dock Style</SectionLabel>
                <SegmentedRow<DockStyleId>
                  value={config.dockStyle}
                  onChange={(v) => onUpdate({ dockStyle: v })}
                  options={[
                    { value: 'glass', label: 'Glass' },
                    { value: 'solid', label: 'Solid' },
                    { value: 'subtle', label: 'Subtle' },
                    { value: 'hidden', label: 'None' },
                  ]}
                />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Pinned dock apps
                </p>
                <SegmentedRow<3 | 4 | 5>
                  value={config.dockCount}
                  onChange={(v) => onUpdate({ dockCount: v })}
                  options={[
                    { value: 3, label: '3 Apps' },
                    { value: 4, label: '4 Apps' },
                    { value: 5, label: '5 Apps' },
                  ]}
                />
              </div>
              <RangeRow
                label="Dock corner radius"
                value={config.dockRadius}
                min={10}
                max={36}
                unit="px"
                onChange={(v) => onUpdate({ dockRadius: v })}
              />
            </div>
          </>
        )}

        {activeTab === 'widgets' && (
          <>
            <div>
              <SectionLabel>Clock Style</SectionLabel>
              <SegmentedRow<ClockStyleId>
                value={config.clockStyle}
                onChange={(v) => onUpdate({ clockStyle: v })}
                options={[
                  { value: 'minimal', label: 'Minimal' },
                  { value: 'editorial', label: 'Editorial' },
                  { value: 'analog', label: 'Analog' },
                  { value: 'dual', label: 'Dual' },
                ]}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <SectionLabel>Search Bar</SectionLabel>
              <SegmentedRow<SearchStyleId>
                value={config.searchStyle}
                onChange={(v) => onUpdate({ searchStyle: v })}
                options={[
                  { value: 'pill', label: 'Pill' },
                  { value: 'bar', label: 'Bar' },
                  { value: 'minimal', label: 'Line' },
                  { value: 'hidden', label: 'Off' },
                ]}
              />
              {config.searchStyle !== 'hidden' && (
                <div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Position
                  </p>
                  <SegmentedRow<SearchPositionId>
                    value={config.searchPosition}
                    onChange={(v) => onUpdate({ searchPosition: v })}
                    options={[
                      { value: 'top', label: 'Above clock' },
                      { value: 'dock', label: 'Above dock' },
                    ]}
                  />
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200/70 dark:divide-slate-800">
              <ToggleRow
                label="Clock & Date"
                description="Live time widget with 4 visual styles"
                checked={config.showClockWidget}
                onToggle={() =>
                  onUpdate({ showClockWidget: !config.showClockWidget })
                }
              />
              <ToggleRow
                label="Weather"
                description="Compact conditions card"
                checked={config.showWeatherWidget}
                onToggle={() =>
                  onUpdate({ showWeatherWidget: !config.showWeatherWidget })
                }
              />
              <ToggleRow
                label="Music Player"
                description="Play, pause, and skip tracks"
                checked={config.showMusicWidget}
                onToggle={() =>
                  onUpdate({ showMusicWidget: !config.showMusicWidget })
                }
              />
              <ToggleRow
                label="Quick Controls"
                description="Wi-Fi, focus, sound, and brightness dimmer"
                checked={config.showQuickControlsWidget}
                onToggle={() =>
                  onUpdate({
                    showQuickControlsWidget: !config.showQuickControlsWidget,
                  })
                }
              />
              <ToggleRow
                label="Battery & Storage Rings"
                description="Circular gauge overview"
                checked={config.showBatteryWidget}
                onToggle={() =>
                  onUpdate({ showBatteryWidget: !config.showBatteryWidget })
                }
              />
            </div>
          </>
        )}

        {activeTab === 'motion' && (
          <div className="space-y-5">
            <div>
              <SectionLabel>Home Page Transition</SectionLabel>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'slide', name: 'Spring Slide' },
                    { id: 'depth', name: 'Depth Stack' },
                    { id: 'cube', name: 'Cube 3D' },
                    { id: 'accordion', name: 'Accordion' },
                    { id: 'fade', name: 'Fade Scale' },
                  ] as Array<{ id: PageTransitionId; name: string }>
                ).map((item) => {
                  const active = config.pageTransition === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onUpdate({ pageTransition: item.id })}
                      className={`h-10 px-3 rounded-xl border text-xs font-medium text-left transition-colors ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>App Drawer Animation</SectionLabel>
              <SegmentedRow<DrawerAnimationId>
                value={config.drawerAnimation}
                onChange={(v) => onUpdate({ drawerAnimation: v })}
                options={[
                  { value: 'slide', label: 'Slide Up' },
                  { value: 'fade', label: 'Fade Zoom' },
                  { value: 'reveal', label: 'Blur Reveal' },
                ]}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>App Launch Animation</SectionLabel>
              <SegmentedRow<LaunchAnimationId>
                value={config.launchAnimation}
                onChange={(v) => onUpdate({ launchAnimation: v })}
                options={[
                  { value: 'zoom', label: 'Zoom' },
                  { value: 'rise', label: 'Rise Up' },
                  { value: 'flip', label: 'Flip' },
                ]}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>Animation Speed</SectionLabel>
              <SegmentedRow<0.65 | 1 | 1.4>
                value={config.animationSpeed}
                onChange={(v) => onUpdate({ animationSpeed: v })}
                options={[
                  { value: 0.65, label: 'Crisp' },
                  { value: 1, label: 'Smooth' },
                  { value: 1.4, label: 'Relaxed' },
                ]}
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>Typography</SectionLabel>
              <div className="grid grid-cols-2 gap-2">
                {FONT_OPTIONS.map((font) => {
                  const active = config.fontFamily === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => onUpdate({ fontFamily: font.id as LauncherFontId })}
                      className={`p-2.5 rounded-xl border text-left transition-colors ${
                        active
                          ? 'border-teal-600/80 bg-teal-50/50 dark:bg-teal-950/25'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <p className="text-xs font-semibold truncate" style={{ fontFamily: font.cssFamily }}>
                        {font.name}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{font.sample}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <SectionLabel>Gestures & Effects</SectionLabel>
              <div className="space-y-2">
                {(
                  [
                    { label: 'Swipe up', key: 'swipeUpAction' },
                    { label: 'Swipe down', key: 'swipeDownAction' },
                    { label: 'Double tap', key: 'doubleTapAction' },
                  ] as const
                ).map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-600 dark:text-slate-400">{item.label}</span>
                    <select
                      aria-label={item.label}
                      value={config[item.key]}
                      onChange={(e) =>
                        onUpdate({ [item.key]: e.target.value as GestureActionId })
                      }
                      className="h-8 px-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="drawer">App Drawer</option>
                      <option value="search">Global Search</option>
                      <option value="notifications">Notifications</option>
                      <option value="quick-settings">Quick Settings</option>
                      <option value="none">None</option>
                    </select>
                  </div>
                ))}
              </div>
              <div className="pt-1">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Home screen effect
                </p>
                <SegmentedRow<HomeEffectId>
                  value={config.homeEffect}
                  onChange={(v) => onUpdate({ homeEffect: v })}
                  options={[
                    { value: 'ambient-edge', label: 'Aura Edge' },
                    { value: 'parallax', label: 'Parallax' },
                    { value: 'vignette', label: 'Vignette' },
                    { value: 'clean', label: 'Clean' },
                  ]}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <ToggleRow
                label="Reduce motion"
                description="Minimize springs, flips, and parallax transforms"
                checked={config.reducedMotion}
                onToggle={() =>
                  onUpdate({ reducedMotion: !config.reducedMotion })
                }
              />
            </div>
          </div>
        )}

        {activeTab === 'backup' && (
          <div className="space-y-5">
            <div>
              <SectionLabel>Export Setup</SectionLabel>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                Save your wallpaper settings, icon packs, custom icon overrides, folders, widgets, and transition curves as a portable JSON file.
              </p>
              <button
                type="button"
                onClick={handleExportConfig}
                className="w-full h-10 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Download size={14} />
                Download Backup JSON
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>Restore Setup</SectionLabel>
              <button
                type="button"
                onClick={() => configFileRef.current?.click()}
                className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Upload size={14} />
                Import Backup JSON
              </button>
              <input
                ref={configFileRef}
                type="file"
                accept="application/json"
                onChange={handleImportConfigFile}
                className="hidden"
              />
              {backupError && (
                <p className="text-[11px] text-rose-600 dark:text-rose-400 mt-2">
                  {backupError}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <SectionLabel>Reset Launcher</SectionLabel>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Restore default wallpaper, Studio icons, layout, and widgets.
              </p>
              <button
                type="button"
                onClick={onResetAll}
                className="w-full h-10 rounded-xl border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              >
                <RotateCcw size={14} />
                Reset to Defaults
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
