import React from 'react';
import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Signal,
  Wifi,
} from 'lucide-react';
import { GlyphName } from '../launcher/types';
import { GlyphIcon } from '../components/AppIcon';

export interface PhoneScreenProps {
  screenId: number;
  title: string;
  isLightMode?: boolean;
  onSelectScreen?: (id: number) => void;
}

export function PhoneFrame({
  children,
  isLightMode = false,
  wallpaperUrl,
  dim = 0.25,
  className = '',
}: {
  children: React.ReactNode;
  isLightMode?: boolean;
  wallpaperUrl?: string;
  dim?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19.5] w-full overflow-hidden rounded-[28px] border flex flex-col select-none ${
        isLightMode
          ? 'bg-[#f4f6f8] border-slate-300/90 text-slate-900'
          : 'bg-[#0b0d11] border-white/12 text-slate-100'
      } ${className}`}
      style={{
        boxShadow: isLightMode
          ? '0 18px 40px -20px rgba(15,23,42,0.22)'
          : '0 22px 48px -22px rgba(0,0,0,0.85)',
      }}
    >
      {/* Subtle ambient background */}
      {wallpaperUrl ? (
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={wallpaperUrl}
            alt="Wallpaper"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: isLightMode ? '#f8fafc' : '#050608',
              opacity: dim,
            }}
          />
        </div>
      ) : (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isLightMode
              ? 'radial-gradient(circle at 18% 12%, rgba(62,126,139,0.08), transparent 50%), radial-gradient(circle at 86% 88%, rgba(176,147,90,0.08), transparent 52%)'
              : 'radial-gradient(circle at 15% 10%, rgba(61,139,116,0.08), transparent 44%), radial-gradient(circle at 85% 92%, rgba(109,92,138,0.09), transparent 48%), radial-gradient(circle at 50% 100%, rgba(176,147,90,0.06), transparent 42%)',
          }}
        />
      )}

      {/* Status bar */}
      <div className="relative z-10 h-6 px-4 pt-1 flex items-center justify-between text-[8.5px] font-semibold tracking-tight opacity-90 shrink-0">
        <span className="font-mono-nums">9:41</span>
        <div className="w-10 h-2.5 rounded-full bg-black/45" />
        <div className="flex items-center gap-1">
          <Signal size={8} />
          <Wifi size={8} />
          <BatteryCharging size={9} />
        </div>
      </div>

      {/* Main screen content */}
      <div className="relative z-10 flex-1 flex flex-col px-3 pt-1.5 pb-2 min-h-0 overflow-hidden">
        {children}
      </div>

      {/* Bottom gesture indicator */}
      <div className="relative z-10 pb-1.5 pt-0.5 flex justify-center shrink-0">
        <div
          className={`w-16 h-[2.5px] rounded-full ${
            isLightMode ? 'bg-slate-900/35' : 'bg-white/35'
          }`}
        />
      </div>
    </div>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  isLightMode = false,
  back = true,
  right,
}: {
  title: string;
  subtitle?: string;
  isLightMode?: boolean;
  back?: boolean;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-1.5 mb-2.5 shrink-0">
      <div className="flex items-center gap-1.5 min-w-0">
        {back && (
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
              isLightMode
                ? 'bg-slate-900/6 text-slate-800'
                : 'bg-white/7 text-white/85'
            }`}
          >
            <ChevronLeft size={12} />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-tight leading-tight truncate">
            {title}
          </p>
          {subtitle && (
            <p className={`text-[8px] truncate ${isLightMode ? 'text-slate-500' : 'text-white/50'}`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

export function AuraCard({
  children,
  isLightMode = false,
  className = '',
}: {
  children: React.ReactNode;
  isLightMode?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl ${
        isLightMode ? 'aura-surface-light' : 'aura-surface'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function MiniAppTile({
  glyph,
  label,
  color = '#3e7e8b',
  isLightMode = false,
  style = 'linework',
  size = 'md',
  shape = 'squircle',
  badge,
}: {
  glyph: GlyphName;
  label?: string;
  color?: string;
  isLightMode?: boolean;
  style?: 'linework' | 'glass' | 'studio' | 'matte';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'squircle' | 'circle' | 'rounded';
  badge?: number;
}) {
  const dim = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8.5 h-8.5';
  const iconSz = size === 'sm' ? 12 : size === 'lg' ? 18 : 15;
  const radius =
    shape === 'circle' ? 'rounded-full' : shape === 'rounded' ? 'rounded-lg' : 'rounded-[11px]';

  const bgClass =
    style === 'linework'
      ? isLightMode
        ? 'bg-white/75 border border-slate-900/15 text-slate-800'
        : 'bg-[#12151c]/82 border border-white/14 text-white/90'
      : style === 'glass'
      ? 'aura-surface text-white/92'
      : style === 'matte'
      ? 'bg-[#efeae1] border border-black/8 text-slate-900'
      : 'text-white shadow-sm';

  return (
    <div className="flex flex-col items-center gap-1 min-w-0">
      <div
        className={`relative ${dim} ${radius} flex items-center justify-center shrink-0 ${bgClass}`}
        style={
          style === 'studio'
            ? { background: `linear-gradient(145deg, ${color} 0%, #151922 100%)` }
            : style === 'matte'
            ? { color }
            : undefined
        }
      >
        <GlyphIcon name={glyph} size={iconSz} strokeWidth={1.7} />
        {badge && (
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#b0935a] text-[#090b0e] text-[6.5px] font-bold flex items-center justify-center font-mono-nums">
            {badge}
          </span>
        )}
      </div>
      {label && (
        <span
          className={`text-[7.5px] font-medium leading-none truncate max-w-[44px] ${
            isLightMode ? 'text-slate-700' : 'text-white/78'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

export function AuraToggleRow({
  label,
  sub,
  on = true,
  isLightMode = false,
}: {
  label: string;
  sub?: string;
  on?: boolean;
  isLightMode?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5">
      <div className="min-w-0">
        <p className="text-[9px] font-medium leading-tight truncate">{label}</p>
        {sub && (
          <p className={`text-[7px] truncate ${isLightMode ? 'text-slate-500' : 'text-white/45'}`}>
            {sub}
          </p>
        )}
      </div>
      <div
        className={`w-6 h-3.5 rounded-full p-0.5 flex items-center shrink-0 ${
          on
            ? 'bg-[#3e7e8b] justify-end'
            : isLightMode
            ? 'bg-slate-300 justify-start'
            : 'bg-white/15 justify-start'
        }`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
      </div>
    </div>
  );
}

export function AuraLinkRow({
  glyph,
  label,
  sub,
  value,
  isLightMode = false,
}: {
  glyph?: GlyphName;
  label: string;
  sub?: string;
  value?: string;
  isLightMode?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5">
      <div className="flex items-center gap-2 min-w-0">
        {glyph && (
          <div
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
              isLightMode ? 'bg-slate-900/6 text-slate-700' : 'bg-white/8 text-white/80'
            }`}
          >
            <GlyphIcon name={glyph} size={11} strokeWidth={1.7} />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[9px] font-medium truncate leading-tight">{label}</p>
          {sub && (
            <p className={`text-[7px] truncate ${isLightMode ? 'text-slate-500' : 'text-white/45'}`}>
              {sub}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {value && (
          <span className={`text-[7.5px] font-mono-nums ${isLightMode ? 'text-slate-500' : 'text-white/45'}`}>
            {value}
          </span>
        )}
        <ChevronRight size={10} className="opacity-40" />
      </div>
    </div>
  );
}

export function AuraSlider({
  label,
  value,
  pct,
  isLightMode = false,
}: {
  label: string;
  value: string;
  pct: number;
  isLightMode?: boolean;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[8px]">
        <span className={isLightMode ? 'text-slate-700' : 'text-white/75'}>{label}</span>
        <span className="font-mono-nums opacity-60">{value}</span>
      </div>
      <div className={`h-1 rounded-full relative ${isLightMode ? 'bg-slate-300/80' : 'bg-white/12'}`}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #3d8b74 0%, #3e7e8b 45%, #6d5c8a 80%, #b0935a 100%)',
          }}
        />
        <span
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-sm border border-black/15"
          style={{ left: `calc(${pct}% - 5px)` }}
        />
      </div>
    </div>
  );
}

export function PrimaryAuraButton({
  children,
  variant = 'solid',
}: {
  children: React.ReactNode;
  variant?: 'solid' | 'ghost';
}) {
  if (variant === 'ghost') {
    return (
      <div className="w-full h-7 rounded-xl aura-surface flex items-center justify-center text-[8.5px] font-medium text-white/90">
        {children}
      </div>
    );
  }
  return (
    <div className="w-full h-7.5 rounded-xl bg-white text-[#0b0d11] flex items-center justify-center text-[8.5px] font-semibold shadow-sm">
      {children}
    </div>
  );
}
