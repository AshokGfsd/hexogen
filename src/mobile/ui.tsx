import React from 'react';
import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Signal,
  Wifi,
} from 'lucide-react';
import { AURA_PALETTES, FONT_OPTIONS } from '../launcher/defaults';
import { LauncherConfig } from '../launcher/types';

export function resolveMobileIsLight(config: LauncherConfig): boolean {
  if (config.displayMode === 'light') return true;
  if (config.displayMode === 'system' && typeof window !== 'undefined') {
    return !window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export function resolveMobileIsOled(config: LauncherConfig): boolean {
  return config.displayMode === 'oled';
}

export function getAuraVars(config: LauncherConfig): React.CSSProperties {
  const palette =
    AURA_PALETTES.find((p) => p.id === config.auraPalette) ?? AURA_PALETTES[0];
  const font =
    FONT_OPTIONS.find((f) => f.id === config.fontFamily) ?? FONT_OPTIONS[0];
  const isOled = resolveMobileIsOled(config);
  const intensity = config.auraEnabled ? config.auraIntensity / 100 : 0;

  return {
    '--aura-intensity': String(intensity),
    '--aura-c1': palette.colors[0],
    '--aura-c2': palette.colors[1],
    '--aura-c3': palette.colors[2],
    '--aura-c4': palette.colors[3],
    '--aura-c5': palette.colors[4],
    '--aura-bg-surface': isOled
      ? 'rgba(5, 6, 9, 0.9)'
      : 'rgba(16, 19, 25, 0.78)',
    '--aura-bg-solid': isOled ? '#000000' : '#0f1218',
    fontFamily: font.cssFamily,
  } as React.CSSProperties;
}

export function triggerHaptic(config: LauncherConfig, ms = 8) {
  if (
    config.hapticFeedback !== false &&
    typeof navigator !== 'undefined' &&
    'vibrate' in navigator
  ) {
    try {
      navigator.vibrate(ms);
    } catch {
      // ignore unsupported vibration errors
    }
  }
}

export function MobileStatusBar({
  isLight,
  showPunchHole,
  timeLabel,
  refreshRate,
  onTap,
}: {
  isLight: boolean;
  showPunchHole?: boolean;
  timeLabel: string;
  refreshRate?: string;
  onTap?: () => void;
}) {
  return (
    <div
      onClick={onTap}
      className={`shrink-0 safe-top-pad px-5 pb-1.5 flex items-center justify-between text-[11px] font-medium z-20 select-none ${
        isLight ? 'text-slate-900' : 'text-white/90'
      }`}
    >
      <span className="font-mono-nums tracking-tight">{timeLabel}</span>
      {/* Centered punch-hole cutout matching Infinix GT 10 Pro geometry */}
      {showPunchHole && (
        <div
          aria-hidden="true"
          className="hidden lg:block w-3.5 h-3.5 rounded-full bg-black border border-white/10 shadow-inner"
        />
      )}
      <div className="flex items-center gap-1.5 opacity-90">
        {refreshRate === '120' && (
          <span className="text-[9px] font-mono-nums opacity-55 mr-0.5">
            120
          </span>
        )}
        <Signal size={11} />
        <Wifi size={11} />
        <BatteryCharging size={12} />
      </div>
    </div>
  );
}

export function MobileHeader({
  title,
  subtitle,
  isLight,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  isLight: boolean;
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <div className="shrink-0 px-4 pt-1 pb-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-95 ${
              isLight
                ? 'bg-black/6 text-slate-900 hover:bg-black/10'
                : 'bg-white/8 text-white hover:bg-white/12'
            }`}
          >
            <ChevronLeft size={18} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="font-display text-[17px] font-semibold leading-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] opacity-55 leading-tight truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

export function AuraPanel({
  children,
  isLight,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  isLight: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const base = isLight ? 'aura-surface-light' : 'aura-surface';
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`rounded-[20px] text-left w-full transition-transform duration-150 active:scale-[0.985] gpu-120hz ${base} ${className}`}
      >
        {children}
      </button>
    );
  }
  return (
    <div className={`rounded-[20px] gpu-120hz ${base} ${className}`}>
      {children}
    </div>
  );
}

export function SettingToggleRow({
  label,
  sub,
  checked,
  isLight,
  onChange,
}: {
  label: string;
  sub?: string;
  checked: boolean;
  isLight: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left transition-opacity active:opacity-80"
    >
      <div className="min-w-0">
        <p className="text-[13px] font-medium leading-tight">{label}</p>
        {sub && (
          <p className="text-[11px] opacity-55 leading-snug mt-0.5">{sub}</p>
        )}
      </div>
      <span
        className={`w-10 h-6 rounded-full p-0.5 shrink-0 transition-colors flex items-center ${
          checked
            ? 'bg-[#3e7e8b] justify-end'
            : isLight
            ? 'bg-black/15 justify-start'
            : 'bg-white/15 justify-start'
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}

export function SettingNavRow({
  icon,
  label,
  sub,
  value,
  isLight,
  onClick,
}: {
  icon?: React.ReactNode;
  label: string;
  sub?: string;
  value?: string;
  isLight: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left transition-opacity active:opacity-75"
    >
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <span
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              isLight ? 'bg-black/6 text-slate-700' : 'bg-white/8 text-slate-200'
            }`}
          >
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-[13px] font-medium leading-tight truncate">
            {label}
          </p>
          {sub && (
            <p className="text-[11px] opacity-55 leading-tight truncate mt-0.5">
              {sub}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {value && (
          <span className="text-[11px] opacity-60 font-mono-nums">{value}</span>
        )}
        <ChevronRight size={15} className="opacity-45" />
      </div>
    </button>
  );
}

export function SettingSliderRow({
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
  onChange: (v: number) => void;
}) {
  return (
    <div className="py-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12.5px] font-medium">{label}</span>
        <span className="text-[11.5px] opacity-65 font-mono-nums">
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
        onChange={(e) => onChange(Number(e.target.value))}
        className="launcher-range w-full"
      />
    </div>
  );
}

export function AuraPrimaryBtn({
  children,
  onClick,
  variant = 'solid',
  isLight = false,
  className = '',
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'solid' | 'ghost' | 'danger';
  isLight?: boolean;
  className?: string;
}) {
  const cls =
    variant === 'solid'
      ? isLight
        ? 'bg-[#12161d] text-white'
        : 'bg-white text-[#090b0e]'
      : variant === 'danger'
      ? 'border border-rose-500/40 text-rose-400 bg-rose-500/8'
      : isLight
      ? 'bg-black/6 text-slate-900'
      : 'bg-white/10 text-white border border-white/10';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full min-h-[44px] px-4 rounded-2xl text-[13px] font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.98] gpu-120hz ${cls} ${className}`}
    >
      {children}
    </button>
  );
}
