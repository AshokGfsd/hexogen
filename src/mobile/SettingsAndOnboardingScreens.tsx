import React, { useRef } from 'react';
import {
  Bell,
  Check,
  Database,
  EyeOff,
  Folder,
  Hand,
  Info,
  LayoutGrid,
  Lock,
  Palette,
  Search,
  Shield,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Type,
  Upload,
} from 'lucide-react';
import {
  APP_CATALOG,
  AURA_PALETTES,
  FONT_OPTIONS,
  ICON_PACK_OPTIONS,
  THEME_PRESETS,
  WALLPAPERS,
} from '../launcher/defaults';
import { parseImportedConfig } from '../launcher/logic';
import {
  AutoLockTimerId,
  DisplayModeId,
  GestureActionId,
  LauncherConfig,
  PageTransitionId,
  RefreshRateId,
} from '../launcher/types';
import { AppIcon } from '../components/AppIcon';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { INFINIX_GT10_PRO_SPEC, NavParams, ScreenId } from './screenRouter';
import {
  AuraPanel,
  AuraPrimaryBtn,
  MobileHeader,
  SettingNavRow,
  SettingSliderRow,
  SettingToggleRow,
} from './ui';

export interface SettingsScreensProps {
  screenId: ScreenId;
  params: NavParams;
  config: LauncherConfig;
  isLight: boolean;
  onUpdateConfig: (patch: Partial<LauncherConfig>) => void;
  onNavigate: (id: ScreenId, params?: NavParams) => void;
  onBack: () => void;
  onNotify: (msg: string) => void;
  onImportFullConfig: (next: LauncherConfig) => void;
}

export function renderSettingsOrOnboardingScreen(
  p: SettingsScreensProps
): React.ReactNode {
  switch (p.screenId) {
    case 21:
      return <AppearanceScreen {...p} />;
    case 22:
      return <AuraColorScreen {...p} />;
    case 23:
      return <AuraIntensityScreen {...p} />;
    case 24:
      return <ThemeSelectionScreen {...p} />;
    case 25:
      return <DisplayModeScreen {...p} />;
    case 26:
      return <FontCustomizationScreen {...p} />;
    case 27:
      return <AnimationSettingsScreen {...p} />;
    case 28:
      return <GestureCustomizationScreen {...p} />;
    case 29:
      return <HomeScreenEffectsScreen {...p} />;
    case 30:
      return <MainSettingsScreen {...p} />;
    case 31:
      return <AppManagementScreen {...p} />;
    case 32:
      return <HiddenAppsScreen {...p} />;
    case 33:
      return <NotificationSettingsScreen {...p} />;
    case 34:
      return <PrivacySecurityScreen {...p} />;
    case 35:
      return <BackupRestoreScreen {...p} />;
    case 36:
      return <DefaultLauncherSetupScreen {...p} />;
    case 37:
      return <PermissionsGuideScreen {...p} />;
    case 38:
      return <AboutAppScreen {...p} />;
    case 39:
      return <WelcomeScreen {...p} />;
    case 40:
      return <InitialSetupScreen {...p} />;
    case 41:
      return <DefaultLauncherOnboardingScreen {...p} />;
    case 42:
      return <ChooseWallpaperOnboardingScreen {...p} />;
    case 43:
      return <CustomizationIntroScreen {...p} />;
    case 44:
      return <NoSearchResultsScreen {...p} />;
    case 45:
      return <EmptyWidgetStateScreen {...p} />;
    case 46:
    default:
      return <NoHiddenAppsStateScreen {...p} />;
  }
}

function AppearanceScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Appearance"
        subtitle="Aura & surface tuning"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-3.5 divide-y ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        <SettingNavRow
          icon={<Sparkles size={15} />}
          label="Aura Color Palette"
          value={p.config.auraPalette}
          isLight={p.isLight}
          onClick={() => p.onNavigate(22)}
        />
        <SettingNavRow
          icon={<SlidersHorizontal size={15} />}
          label="Aura Intensity"
          value={`${p.config.auraIntensity}%`}
          isLight={p.isLight}
          onClick={() => p.onNavigate(23)}
        />
        <SettingNavRow
          icon={<Palette size={15} />}
          label="Theme Presets"
          isLight={p.isLight}
          onClick={() => p.onNavigate(24)}
        />
        <SettingNavRow
          icon={<Smartphone size={15} />}
          label="Display Mode (OLED / Light)"
          value={(p.config.displayMode ?? 'dark').toUpperCase()}
          isLight={p.isLight}
          onClick={() => p.onNavigate(25)}
        />
        <SettingNavRow
          icon={<Type size={15} />}
          label="Font Customization"
          value={p.config.fontFamily}
          isLight={p.isLight}
          onClick={() => p.onNavigate(26)}
        />
        <SettingNavRow
          icon={<LayoutGrid size={15} />}
          label="Home Screen Effects"
          isLight={p.isLight}
          onClick={() => p.onNavigate(29)}
        />
      </AuraPanel>
    </div>
  );
}

function AuraColorScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Aura Colors"
        subtitle="Ambient edge gradient"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel isLight={p.isLight} className="p-3.5 mb-3">
        <SettingToggleRow
          label="Enable Aura edge light"
          checked={p.config.auraEnabled}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ auraEnabled: v })}
        />
      </AuraPanel>
      <div className="flex-1 overflow-y-auto custom-scroll space-y-2.5">
        {AURA_PALETTES.map((pal) => {
          const sel = p.config.auraPalette === pal.id;
          return (
            <AuraPanel
              key={pal.id}
              isLight={p.isLight}
              onClick={() => {
                p.onUpdateConfig({ auraPalette: pal.id, auraEnabled: true });
                p.onNotify(`Aura set to ${pal.name}`);
              }}
              className={`p-3.5 ${sel ? 'ring-1 ring-[#b0935a]' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[13px] font-semibold">{pal.name}</p>
                  <p className="text-[11px] opacity-55">{pal.description}</p>
                </div>
                {sel && <Check size={15} className="text-[#b0935a]" />}
              </div>
              <div
                className="h-2 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${pal.colors.join(', ')})`,
                }}
              />
            </AuraPanel>
          );
        })}
      </div>
    </div>
  );
}

function AuraIntensityScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Aura Intensity"
        subtitle="Natural glass reflection"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel isLight={p.isLight} className="p-5 mb-4 text-center">
        <p className="text-[11px] opacity-55 uppercase tracking-wider">
          Live Preview Card
        </p>
        <p className="font-display text-[22px] font-semibold mt-1">
          {p.config.auraIntensity}%
        </p>
        <p className="text-[11px] opacity-55 mt-0.5">
          Thin muted border glow — zero neon glare
        </p>
      </AuraPanel>

      <AuraPanel isLight={p.isLight} className="px-4 py-2 mb-4">
        <SettingSliderRow
          label="Edge border intensity"
          value={p.config.auraIntensity}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => p.onUpdateConfig({ auraIntensity: v })}
        />
        <SettingToggleRow
          label="Aura lighting active"
          checked={p.config.auraEnabled}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ auraEnabled: v })}
        />
      </AuraPanel>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Whisper', val: 35 },
          { label: 'Balanced', val: 68 },
          { label: 'Vivid', val: 92 },
        ].map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => p.onUpdateConfig({ auraIntensity: pr.val })}
            className={`py-2.5 rounded-xl text-[12px] font-medium ${
              p.config.auraIntensity === pr.val
                ? 'bg-[#3e7e8b] text-white'
                : p.isLight
                ? 'bg-black/6'
                : 'bg-white/8'
            }`}
          >
            {pr.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ThemeSelectionScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Theme Presets"
        subtitle="One-tap curated setups"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 overflow-y-auto custom-scroll space-y-2.5 pb-2">
        {THEME_PRESETS.map((t) => {
          const active = p.config.themeId === t.id;
          return (
            <AuraPanel
              key={t.id}
              isLight={p.isLight}
              onClick={() => {
                p.onUpdateConfig({ ...t.patch, activeImportedPackId: null });
                p.onNotify(`Applied ${t.name}`);
              }}
              className={`p-3.5 flex items-center gap-3 ${
                active ? 'ring-1 ring-[#b0935a]' : ''
              }`}
            >
              <div
                className="w-12 h-12 rounded-2xl shrink-0 border border-white/15"
                style={{ background: t.previewGradient }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold">{t.name}</p>
                <p className="text-[11px] opacity-55 line-clamp-2">
                  {t.description}
                </p>
              </div>
              {active && <Check size={16} className="text-[#b0935a]" />}
            </AuraPanel>
          );
        })}
      </div>
    </div>
  );
}

function DisplayModeScreen(p: SettingsScreensProps) {
  const mode = p.config.displayMode ?? 'dark';
  const options: Array<{ id: DisplayModeId; name: string; desc: string }> = [
    {
      id: 'dark',
      name: 'Deep Charcoal',
      desc: 'Refined #090B0E minimalist dark canvas',
    },
    {
      id: 'oled',
      name: 'Pure OLED Black (GT 10 Pro)',
      desc: 'True #000000 turns off AMOLED subpixels to save battery',
    },
    {
      id: 'light',
      name: 'Daylight Linen',
      desc: 'Bright architectural light surfaces',
    },
    {
      id: 'system',
      name: 'Follow System',
      desc: 'Sync automatically with Android 13 theme',
    },
  ];
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Display Mode"
        subtitle="AMOLED & Light modes"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="space-y-2.5">
        {options.map((o) => (
          <AuraPanel
            key={o.id}
            isLight={p.isLight}
            onClick={() => {
              p.onUpdateConfig({ displayMode: o.id });
              p.onNotify(`Mode: ${o.name}`);
            }}
            className={`p-4 flex items-center justify-between ${
              mode === o.id ? 'ring-1 ring-[#3e7e8b]' : ''
            }`}
          >
            <div>
              <p className="text-[13px] font-semibold">{o.name}</p>
              <p className="text-[11px] opacity-55 mt-0.5">{o.desc}</p>
            </div>
            {mode === o.id && <Check size={16} className="text-[#3e7e8b]" />}
          </AuraPanel>
        ))}
      </div>
    </div>
  );
}

function FontCustomizationScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Typography"
        subtitle="Launcher font family"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="space-y-2.5 mb-4">
        {FONT_OPTIONS.map((f) => {
          const sel = p.config.fontFamily === f.id;
          return (
            <AuraPanel
              key={f.id}
              isLight={p.isLight}
              onClick={() => p.onUpdateConfig({ fontFamily: f.id })}
              className={`p-4 flex items-center justify-between ${
                sel ? 'ring-1 ring-[#b0935a]' : ''
              }`}
            >
              <div style={{ fontFamily: f.cssFamily }}>
                <p className="text-[15px] font-semibold">{f.name}</p>
                <p className="text-[11.5px] opacity-60">{f.sample} · 09:41</p>
              </div>
              {sel && <Check size={16} className="text-[#b0935a]" />}
            </AuraPanel>
          );
        })}
      </div>
      <AuraPanel isLight={p.isLight} className="px-4 py-2">
        <SettingSliderRow
          label="Label size"
          value={p.config.labelSize}
          min={10}
          max={13}
          unit="px"
          onChange={(v) => p.onUpdateConfig({ labelSize: v })}
        />
      </AuraPanel>
    </div>
  );
}

function AnimationSettingsScreen(p: SettingsScreensProps) {
  const transitions: PageTransitionId[] = [
    'depth',
    'slide',
    'cube',
    'accordion',
    'fade',
  ];
  const rates: RefreshRateId[] = ['auto', '60', '90', '120'];

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Animations & 120Hz"
        subtitle="Infinix GT 10 Pro tuned"
        isLight={p.isLight}
        onBack={p.onBack}
      />

      <AuraPanel isLight={p.isLight} className="p-3.5 mb-3">
        <p className="text-[11.5px] font-medium mb-2">
          Target Refresh Rate (AMOLED)
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {rates.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => p.onUpdateConfig({ targetRefreshRate: r })}
              className={`py-2 rounded-xl text-[11.5px] font-mono-nums ${
                (p.config.targetRefreshRate ?? '120') === r
                  ? 'bg-[#3e7e8b] text-white font-semibold'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {r === 'auto' ? 'Auto' : `${r}Hz`}
            </button>
          ))}
        </div>
      </AuraPanel>

      <AuraPanel isLight={p.isLight} className="p-3.5 mb-3">
        <p className="text-[11.5px] font-medium mb-2">Page Transition</p>
        <div className="grid grid-cols-3 gap-1.5">
          {transitions.map((tr) => (
            <button
              key={tr}
              type="button"
              onClick={() => p.onUpdateConfig({ pageTransition: tr })}
              className={`py-2 rounded-xl text-[11.5px] capitalize ${
                p.config.pageTransition === tr
                  ? 'bg-white text-[#090b0e] font-semibold'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {tr}
            </button>
          ))}
        </div>
      </AuraPanel>

      <AuraPanel isLight={p.isLight} className="px-4 py-1.5">
        <div className="py-2">
          <p className="text-[11.5px] font-medium mb-2">Speed</p>
          <div className="grid grid-cols-3 gap-1.5">
            {([0.65, 1, 1.4] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => p.onUpdateConfig({ animationSpeed: sp })}
                className={`py-1.5 rounded-xl font-mono-nums text-[11.5px] ${
                  p.config.animationSpeed === sp
                    ? 'bg-[#b0935a] text-[#090b0e] font-semibold'
                    : p.isLight
                    ? 'bg-black/6'
                    : 'bg-white/8'
                }`}
              >
                {sp}×
              </button>
            ))}
          </div>
        </div>
        <SettingToggleRow
          label="Reduced motion"
          checked={p.config.reducedMotion}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ reducedMotion: v })}
        />
      </AuraPanel>
    </div>
  );
}

function GestureCustomizationScreen(p: SettingsScreensProps) {
  const actions: Array<{ id: GestureActionId; label: string }> = [
    { id: 'drawer', label: 'App Drawer' },
    { id: 'search', label: 'Global Search' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'quick-settings', label: 'Quick Controls' },
    { id: 'none', label: 'None' },
  ];

  const rows: Array<{
    key: 'swipeUpAction' | 'swipeDownAction' | 'doubleTapAction' | 'pinchAction' | 'twoFingerAction';
    label: string;
    value: GestureActionId;
  }> = [
    { key: 'swipeUpAction', label: 'Swipe up', value: p.config.swipeUpAction },
    { key: 'swipeDownAction', label: 'Swipe down', value: p.config.swipeDownAction },
    { key: 'doubleTapAction', label: 'Double tap', value: p.config.doubleTapAction },
    { key: 'pinchAction', label: 'Pinch in', value: p.config.pinchAction ?? 'quick-settings' },
    { key: 'twoFingerAction', label: 'Two-finger swipe', value: p.config.twoFingerAction ?? 'notifications' },
  ];

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Gestures"
        subtitle="Touch shortcuts"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-3.5 divide-y mb-3 ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        {rows.map((r) => (
          <div
            key={r.key}
            className="py-2.5 flex items-center justify-between gap-3"
          >
            <span className="text-[12.5px] font-medium">{r.label}</span>
            <select
              value={r.value}
              onChange={(e) =>
                p.onUpdateConfig({ [r.key]: e.target.value as GestureActionId })
              }
              className="bg-white/10 text-[11.5px] rounded-lg px-2.5 py-1.5 outline-none border border-white/10"
            >
              {actions.map((a) => (
                <option key={a.id} value={a.id} className="text-slate-900">
                  {a.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </AuraPanel>
      <AuraPanel isLight={p.isLight} className="px-4 py-1">
        <SettingToggleRow
          label="Subtle haptic feedback"
          sub="Uses vibration engine on touch"
          checked={p.config.hapticFeedback !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ hapticFeedback: v })}
        />
      </AuraPanel>
    </div>
  );
}

function HomeScreenEffectsScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Screen Effects"
        subtitle="Depth & glass layers"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-4 py-1.5 divide-y mb-3 ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        <SettingToggleRow
          label="Wallpaper parallax"
          checked={p.config.showParallax !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ showParallax: v })}
        />
        <SettingToggleRow
          label="Ambient edge vignette"
          checked={p.config.edgeVignette !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ edgeVignette: v })}
        />
        <SettingToggleRow
          label="Dock glass blur"
          checked={p.config.dockBlur !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ dockBlur: v })}
        />
        <SettingToggleRow
          label="Folder zoom blur"
          checked={p.config.folderBlur !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ folderBlur: v })}
        />
      </AuraPanel>
      <AuraPanel isLight={p.isLight} className="px-4 py-2">
        <SettingSliderRow
          label="Wallpaper dim"
          value={p.config.wallpaperDim}
          min={0}
          max={65}
          unit="%"
          onChange={(v) => p.onUpdateConfig({ wallpaperDim: v })}
        />
      </AuraPanel>
    </div>
  );
}

function MainSettingsScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Settings"
        subtitle="Vela Launcher · GT 10 Pro"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 overflow-y-auto custom-scroll space-y-3 pb-2">
        <AuraPanel
          isLight={p.isLight}
          className={`px-3.5 divide-y ${
            p.isLight ? 'divide-black/8' : 'divide-white/8'
          }`}
        >
          <SettingNavRow
            icon={<Sparkles size={15} />}
            label="Appearance & Aura"
            isLight={p.isLight}
            onClick={() => p.onNavigate(21)}
          />
          <SettingNavRow
            icon={<LayoutGrid size={15} />}
            label="Home Screen & Grid"
            isLight={p.isLight}
            onClick={() => p.onNavigate(19)}
          />
          <SettingNavRow
            icon={<Palette size={15} />}
            label="Icon Packs & Shape"
            value={p.config.iconPack}
            isLight={p.isLight}
            onClick={() => p.onNavigate(16)}
          />
          <SettingNavRow
            icon={<Folder size={15} />}
            label="Widgets"
            isLight={p.isLight}
            onClick={() => p.onNavigate(10)}
          />
          <SettingNavRow
            icon={<Hand size={15} />}
            label="Gestures & 120Hz Motion"
            isLight={p.isLight}
            onClick={() => p.onNavigate(27)}
          />
        </AuraPanel>

        <AuraPanel
          isLight={p.isLight}
          className={`px-3.5 divide-y ${
            p.isLight ? 'divide-black/8' : 'divide-white/8'
          }`}
        >
          <SettingNavRow
            icon={<Lock size={15} />}
            label="App Management"
            value={`${APP_CATALOG.length}`}
            isLight={p.isLight}
            onClick={() => p.onNavigate(31)}
          />
          <SettingNavRow
            icon={<EyeOff size={15} />}
            label="Hidden Applications"
            isLight={p.isLight}
            onClick={() => p.onNavigate(32)}
          />
          <SettingNavRow
            icon={<Bell size={15} />}
            label="Notifications"
            isLight={p.isLight}
            onClick={() => p.onNavigate(33)}
          />
          <SettingNavRow
            icon={<Shield size={15} />}
            label="Privacy & Security"
            isLight={p.isLight}
            onClick={() => p.onNavigate(34)}
          />
          <SettingNavRow
            icon={<Database size={15} />}
            label="Backup & Restore"
            isLight={p.isLight}
            onClick={() => p.onNavigate(35)}
          />
        </AuraPanel>

        <AuraPanel
          isLight={p.isLight}
          className={`px-3.5 divide-y ${
            p.isLight ? 'divide-black/8' : 'divide-white/8'
          }`}
        >
          <SettingNavRow
            icon={<Smartphone size={15} />}
            label="Default Launcher & APK"
            isLight={p.isLight}
            onClick={() => p.onNavigate(36)}
          />
          <SettingNavRow
            icon={<Check size={15} />}
            label="Permissions Guide"
            isLight={p.isLight}
            onClick={() => p.onNavigate(37)}
          />
          <SettingNavRow
            icon={<Info size={15} />}
            label="About Vela"
            value="v1.0"
            isLight={p.isLight}
            onClick={() => p.onNavigate(38)}
          />
        </AuraPanel>
      </div>
    </div>
  );
}

function AppManagementScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="App Management"
        subtitle={`${APP_CATALOG.length} installed`}
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 overflow-y-auto custom-scroll">
        <AuraPanel
          isLight={p.isLight}
          className={`px-3.5 divide-y ${
            p.isLight ? 'divide-black/8' : 'divide-white/8'
          }`}
        >
          {APP_CATALOG.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => p.onNavigate(9, { appId: app.id })}
              className="w-full py-2.5 flex items-center gap-3 text-left"
            >
              <AppIcon
                app={app}
                pack={p.config.iconPack}
                shape={p.config.iconShape}
                size={36}
                accentColor={p.config.accentColor}
                override={p.config.appOverrides[app.id]}
                showBadge={false}
                isLightWallpaper={p.isLight}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium truncate">
                  {p.config.appOverrides[app.id]?.customName ?? app.name}
                </p>
                <p className="text-[10.5px] opacity-55">
                  {app.category}
                  {p.config.appOverrides[app.id]?.hidden ? ' · Hidden' : ''}
                </p>
              </div>
              <span className="text-[11px] text-[#3e7e8b]">Info</span>
            </button>
          ))}
        </AuraPanel>
      </div>
    </div>
  );
}

function HiddenAppsScreen(p: SettingsScreensProps) {
  const hiddenApps = APP_CATALOG.filter(
    (a) => p.config.appOverrides[a.id]?.hidden
  );

  if (hiddenApps.length === 0) {
    return <NoHiddenAppsStateScreen {...p} />;
  }

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Hidden Vault"
        subtitle={`${hiddenApps.length} protected`}
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-3.5 divide-y ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        {hiddenApps.map((app) => (
          <div
            key={app.id}
            className="py-3 flex items-center justify-between gap-2"
          >
            <div>
              <p className="text-[13px] font-semibold">{app.name}</p>
              <p className="text-[11px] opacity-55">Hidden from drawer & search</p>
            </div>
            <button
              type="button"
              onClick={() => {
                p.onUpdateConfig({
                  appOverrides: {
                    ...p.config.appOverrides,
                    [app.id]: {
                      ...p.config.appOverrides[app.id],
                      hidden: false,
                    },
                  },
                });
                p.onNotify(`Restored ${app.name}`);
              }}
              className="px-3 py-1 rounded-full bg-[#3e7e8b]/20 text-[#3e7e8b] text-[11px] font-medium"
            >
              Unhide
            </button>
          </div>
        ))}
      </AuraPanel>
    </div>
  );
}

function NotificationSettingsScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Notifications"
        subtitle="Badges & quiet dimming"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-4 py-1.5 divide-y mb-3 ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        <SettingToggleRow
          label="Numeric app badges"
          checked={p.config.showBadges}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ showBadges: v })}
        />
        <SettingToggleRow
          label="Minimal dot indicator"
          checked={Boolean(p.config.notificationDots)}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ notificationDots: v })}
        />
        <SettingToggleRow
          label="Quiet hours dimming"
          checked={p.config.quietHoursDim !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ quietHoursDim: v })}
        />
      </AuraPanel>
      <AuraPanel isLight={p.isLight} className="p-4">
        <p className="text-[12px] font-medium mb-2.5">Badge Accent Color</p>
        <div className="flex gap-2.5">
          {['#b0935a', '#3e7e8b', '#3d8b74', '#6d5c8a', '#e11d48'].map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Badge color ${c}`}
              onClick={() => p.onUpdateConfig({ badgeColor: c })}
              className={`w-8 h-8 rounded-full border-2 ${
                (p.config.badgeColor ?? '#b0935a') === c
                  ? 'border-white scale-110'
                  : 'border-transparent'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </AuraPanel>
    </div>
  );
}

function PrivacySecurityScreen(p: SettingsScreensProps) {
  const timers: Array<{ id: AutoLockTimerId; label: string }> = [
    { id: 'immediate', label: 'Immediate' },
    { id: '1m', label: '1 min' },
    { id: '5m', label: '5 min' },
  ];
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Privacy & Security"
        subtitle="Local-only · zero tracking"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-4 py-1.5 divide-y mb-3 ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        <SettingToggleRow
          label="Biometric lock for Vault"
          checked={p.config.biometricVaultLock !== false}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ biometricVaultLock: v })}
        />
        <SettingToggleRow
          label="Lock home screen layout"
          checked={Boolean(p.config.layoutLocked)}
          isLight={p.isLight}
          onChange={(v) => p.onUpdateConfig({ layoutLocked: v })}
        />
      </AuraPanel>
      <AuraPanel isLight={p.isLight} className="p-4">
        <p className="text-[12px] font-medium mb-2">Vault Auto-Lock</p>
        <div className="grid grid-cols-3 gap-1.5">
          {timers.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => p.onUpdateConfig({ autoLockTimer: t.id })}
              className={`py-2 rounded-xl text-[11.5px] ${
                (p.config.autoLockTimer ?? 'immediate') === t.id
                  ? 'bg-[#3e7e8b] text-white font-semibold'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </AuraPanel>
    </div>
  );
}

function BackupRestoreScreen(p: SettingsScreensProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(p.config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vela-launcher-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    p.onNotify('Exported vela-launcher-backup.json');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const result = parseImportedConfig(reader.result);
      if (result.config) {
        p.onImportFullConfig(result.config);
        p.onNotify('Restored launcher backup');
      } else {
        p.onNotify(result.error ?? 'Invalid backup JSON');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Backup & Restore"
        subtitle="Full JSON layout export"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel isLight={p.isLight} className="p-4 space-y-3 mb-3">
        <div>
          <p className="text-[13.5px] font-semibold">Current Configuration</p>
          <p className="text-[11px] opacity-55 mt-0.5">
            Includes Aura palette, 120Hz prefs, grid, dock, widgets & icon overrides.
          </p>
        </div>
        <AuraPrimaryBtn isLight={p.isLight} onClick={exportJson}>
          Export Backup JSON
        </AuraPrimaryBtn>
      </AuraPanel>

      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleImport}
      />
      <AuraPrimaryBtn
        variant="ghost"
        isLight={p.isLight}
        onClick={() => fileRef.current?.click()}
      >
        <Upload size={14} /> Import Backup JSON
      </AuraPrimaryBtn>
    </div>
  );
}

function DefaultLauncherSetupScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Default Home & APK"
        subtitle="Infinix GT 10 Pro · XOS 13"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 overflow-y-auto custom-scroll space-y-3 pb-2">
        <AuraPanel isLight={p.isLight} className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold">Install on GT 10 Pro Now</p>
            <span className="text-[10.5px] text-[#3d8b74] font-medium">PWA</span>
          </div>
          <p className="text-[11px] opacity-60 leading-relaxed">
            Install directly from Chrome for fullscreen 120Hz standalone use with offline caching.
          </p>
          <PWAInstallButton className="w-full" />
        </AuraPanel>

        <AuraPanel isLight={p.isLight} className="p-4 space-y-1.5">
          <p className="text-[13px] font-semibold">Native Android APK Build</p>
          <p className="text-[11px] opacity-60 leading-relaxed">
            This cloud preview cannot run Gradle/Android SDK to compile a binary .apk directly. Export the repo and run{' '}
            <code className="text-[#b0935a]">bash android-build/build-apk.sh</code> on a PC with Android Studio/JDK 17.
          </p>
          <p className="text-[11px] opacity-60 leading-relaxed pt-1">
            After installing the APK on Infinix GT 10 Pro:
            <br />
            1. Open <strong>Settings → App management</strong>
            <br />
            2. Tap <strong>Default apps → Home app</strong>
            <br />
            3. Choose <strong>Vela Launcher</strong>
          </p>
        </AuraPanel>

        <AuraPanel isLight={p.isLight} className="px-4 py-1">
          <SettingToggleRow
            label="Mark Vela as active launcher"
            checked={Boolean(p.config.isDefaultLauncher)}
            isLight={p.isLight}
            onChange={(v) => p.onUpdateConfig({ isDefaultLauncher: v })}
          />
        </AuraPanel>
      </div>
    </div>
  );
}

function PermissionsGuideScreen(p: SettingsScreensProps) {
  const perms = [
    { name: 'Notification Access', desc: 'Numeric badges & dots', status: 'Ready' },
    { name: 'Wallpaper Storage', desc: 'Aura palette extraction', status: 'Ready' },
    { name: 'Local Files', desc: 'JSON backups & icon packs', status: 'Ready' },
    { name: 'Accessibility', desc: 'Optional double-tap lock', status: 'Optional' },
  ];
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="Permissions"
        subtitle="Transparent usage guide"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel
        isLight={p.isLight}
        className={`px-3.5 divide-y ${
          p.isLight ? 'divide-black/8' : 'divide-white/8'
        }`}
      >
        {perms.map((pm) => (
          <div
            key={pm.name}
            className="py-3 flex items-center justify-between gap-2"
          >
            <div>
              <p className="text-[13px] font-medium">{pm.name}</p>
              <p className="text-[11px] opacity-55">{pm.desc}</p>
            </div>
            <span className="text-[10.5px] font-medium text-[#3d8b74]">
              {pm.status}
            </span>
          </div>
        ))}
      </AuraPanel>
    </div>
  );
}

function AboutAppScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-3 min-h-0">
      <MobileHeader
        title="About Vela"
        subtitle="Aura Edition v1.0.0"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel isLight={p.isLight} className="p-4 text-center mb-3">
        <div className="w-14 h-14 mx-auto rounded-2xl aura-surface flex items-center justify-center mb-3">
          <div className="w-6 h-6 rounded-md border-2 border-[#b0935a] rotate-45" />
        </div>
        <h2 className="font-display text-[18px] font-semibold">Vela Launcher</h2>
        <p className="text-[11px] opacity-60 mt-1">
          All 46 interactive screens · Local-only · Zero ads
        </p>
      </AuraPanel>
      <AuraPanel isLight={p.isLight} className="p-4 space-y-1.5 text-[11.5px]">
        <p className="font-semibold mb-1">Optimized Device Profile</p>
        <p className="opacity-70">{INFINIX_GT10_PRO_SPEC.model}</p>
        <p className="opacity-70">
          {INFINIX_GT10_PRO_SPEC.panel} · {INFINIX_GT10_PRO_SPEC.resolution}
        </p>
        <p className="opacity-70">
          {INFINIX_GT10_PRO_SPEC.aspectRatio} · {INFINIX_GT10_PRO_SPEC.refreshRate}
        </p>
        <p className="opacity-70">{INFINIX_GT10_PRO_SPEC.os}</p>
      </AuraPanel>
    </div>
  );
}

// Onboarding Screens (39–43)
function WelcomeScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-8 text-center">
      <div className="pt-12">
        <div className="w-16 h-16 mx-auto rounded-3xl aura-surface flex items-center justify-center mb-5">
          <div className="w-7 h-7 rounded-lg border-2 border-white/85 rotate-45" />
        </div>
        <h1 className="font-display text-[28px] font-semibold tracking-tight">
          Vela Launcher
        </h1>
        <p className="text-[13px] opacity-65 mt-2 leading-relaxed">
          Classic minimalist design shaped by subtle ambient Aura light — tuned for 120Hz AMOLED displays.
        </p>
      </div>
      <div className="space-y-3">
        <AuraPrimaryBtn isLight={p.isLight} onClick={() => p.onNavigate(40)}>
          Get Started
        </AuraPrimaryBtn>
        <p className="text-[11px] opacity-45">
          Private · Offline-first · Infinix GT 10 Pro ready
        </p>
      </div>
    </div>
  );
}

function InitialSetupScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-4 min-h-0">
      <MobileHeader
        title="Quick Setup"
        subtitle="Step 1 of 4"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <AuraPanel isLight={p.isLight} className="p-4 mb-3">
        <p className="text-[12px] font-semibold mb-2.5">Grid Density</p>
        <div className="grid grid-cols-3 gap-2">
          {([3, 4, 5] as const).map((cols) => (
            <button
              key={cols}
              type="button"
              onClick={() => p.onUpdateConfig({ columns: cols })}
              className={`py-2.5 rounded-xl font-mono-nums text-[12px] ${
                p.config.columns === cols
                  ? 'bg-[#3e7e8b] text-white font-semibold'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {cols} × {p.config.rows}
            </button>
          ))}
        </div>
      </AuraPanel>
      <AuraPanel isLight={p.isLight} className="p-4 mb-4">
        <p className="text-[12px] font-semibold mb-2.5">Starter Icon Style</p>
        <div className="grid grid-cols-3 gap-2">
          {ICON_PACK_OPTIONS.slice(0, 3).map((pk) => (
            <button
              key={pk.id}
              type="button"
              onClick={() => p.onUpdateConfig({ iconPack: pk.id })}
              className={`py-2.5 rounded-xl text-[12px] ${
                p.config.iconPack === pk.id
                  ? 'bg-white text-[#090b0e] font-semibold'
                  : p.isLight
                  ? 'bg-black/6'
                  : 'bg-white/8'
              }`}
            >
              {pk.name}
            </button>
          ))}
        </div>
      </AuraPanel>
      <div className="mt-auto">
        <AuraPrimaryBtn isLight={p.isLight} onClick={() => p.onNavigate(41)}>
          Continue
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function DefaultLauncherOnboardingScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-5 pt-1 pb-4 min-h-0">
      <MobileHeader
        title="Set Home App"
        subtitle="Step 2 of 4"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-3xl aura-surface flex items-center justify-center mb-4">
          <LayoutGrid size={26} className="text-[#3e7e8b]" />
        </div>
        <h2 className="font-display text-[19px] font-semibold">
          Make Vela your default launcher
        </h2>
        <p className="text-[12px] opacity-60 mt-2 leading-relaxed max-w-[260px]">
          On Infinix GT 10 Pro (XOS 13), select Vela under Default apps → Home app after installing the APK.
        </p>
      </div>
      <div className="space-y-2">
        <AuraPrimaryBtn
          isLight={p.isLight}
          onClick={() => {
            p.onUpdateConfig({ isDefaultLauncher: true });
            p.onNavigate(42);
          }}
        >
          Continue
        </AuraPrimaryBtn>
        <AuraPrimaryBtn
          variant="ghost"
          isLight={p.isLight}
          onClick={() => p.onNavigate(42)}
        >
          Skip for now
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function ChooseWallpaperOnboardingScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-4 min-h-0">
      <MobileHeader
        title="Choose Backdrop"
        subtitle="Step 3 of 4"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="grid grid-cols-2 gap-2.5 flex-1 min-h-0 overflow-y-auto pb-2">
        {WALLPAPERS.slice(0, 4).map((w) => {
          const sel = p.config.wallpaperId === w.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => p.onUpdateConfig({ wallpaperId: w.id })}
              className={`rounded-2xl overflow-hidden relative border min-h-[140px] ${
                sel ? 'border-[#b0935a] ring-1 ring-[#b0935a]' : 'border-white/15'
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
              <span className="absolute inset-x-0 bottom-0 p-2 text-[11px] font-medium text-white bg-gradient-to-t from-black/80 to-transparent text-left">
                {w.name}
              </span>
            </button>
          );
        })}
      </div>
      <div className="pt-2">
        <AuraPrimaryBtn isLight={p.isLight} onClick={() => p.onNavigate(43)}>
          Next
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function CustomizationIntroScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-4 pt-1 pb-4 min-h-0">
      <MobileHeader
        title="All Set"
        subtitle="Step 4 of 4"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="space-y-2.5 flex-1">
        {[
          { t: 'Ambient Aura Edges', d: 'Blend emerald, teal, blue, violet & antique gold' },
          { t: 'Pure OLED & 120Hz', d: 'Tuned for Infinix GT 10 Pro AMOLED panel' },
          { t: '46 Live Screens', d: 'Every search, widget, setting & empty state works' },
        ].map((item) => (
          <AuraPanel key={item.t} isLight={p.isLight} className="p-4">
            <p className="text-[13.5px] font-semibold">{item.t}</p>
            <p className="text-[11.5px] opacity-60 mt-0.5">{item.d}</p>
          </AuraPanel>
        ))}
      </div>
      <AuraPrimaryBtn
        isLight={p.isLight}
        onClick={() => {
          p.onUpdateConfig({ onboardingDone: true });
          p.onNotify('Welcome to Vela Launcher');
          p.onNavigate(1);
        }}
      >
        Enter Home Screen
      </AuraPrimaryBtn>
    </div>
  );
}

// Empty States (44–46)
function NoSearchResultsScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-5 pt-4 pb-5 text-center justify-center items-center gap-3">
      <div className="w-14 h-14 rounded-2xl aura-surface flex items-center justify-center">
        <Search size={22} className="opacity-70" />
      </div>
      <h2 className="font-display text-[17px] font-semibold">
        No matching results
      </h2>
      <p className="text-[12px] opacity-60 max-w-[240px]">
        We couldn’t find any apps, wallpapers, or settings for “{p.params.query ?? 'zzzqw'}”.
      </p>
      <div className="w-full max-w-[220px] pt-2">
        <AuraPrimaryBtn isLight={p.isLight} onClick={() => p.onNavigate(5)}>
          Clear Search
        </AuraPrimaryBtn>
      </div>
    </div>
  );
}

function EmptyWidgetStateScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-5 pt-1 pb-5 min-h-0">
      <MobileHeader
        title="Widgets"
        subtitle="0 active"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-3">
        <div className="w-20 h-14 rounded-2xl border border-dashed border-white/25 flex items-center justify-center">
          <LayoutGrid size={22} className="opacity-45" />
        </div>
        <h2 className="font-display text-[17px] font-semibold">
          Your canvas is clear
        </h2>
        <p className="text-[12px] opacity-60 max-w-[240px]">
          Add an Editorial Clock, Weather, Music, or Battery Aura card to personalize your home screen.
        </p>
      </div>
      <AuraPrimaryBtn isLight={p.isLight} onClick={() => p.onNavigate(11)}>
        Browse Widgets
      </AuraPrimaryBtn>
    </div>
  );
}

function NoHiddenAppsStateScreen(p: SettingsScreensProps) {
  return (
    <div className="flex-1 flex flex-col px-5 pt-1 pb-5 min-h-0">
      <MobileHeader
        title="Hidden Vault"
        subtitle="Protected"
        isLight={p.isLight}
        onBack={p.onBack}
      />
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-3">
        <div className="w-14 h-14 rounded-2xl aura-surface flex items-center justify-center">
          <EyeOff size={22} className="text-[#3e7e8b]" />
        </div>
        <h2 className="font-display text-[17px] font-semibold">No hidden apps</h2>
        <p className="text-[12px] opacity-60 max-w-[240px]">
          Open any app’s Info screen and toggle “Hide in app drawer” to protect it here.
        </p>
      </div>
      <AuraPrimaryBtn
        variant="ghost"
        isLight={p.isLight}
        onClick={() => p.onNavigate(31)}
      >
        Manage Installed Apps
      </AuraPrimaryBtn>
    </div>
  );
}
