import { useEffect, useState } from 'react';
import {
  Bluetooth,
  CloudSun,
  Moon,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { ClockStyleId, QuickSystemState, SearchStyleId } from '../launcher/types';

function useLiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function ClockWidget({
  style,
  tone,
  accentColor,
  onClick,
}: {
  style: ClockStyleId;
  tone: 'light' | 'dark';
  accentColor: string;
  onClick: () => void;
}) {
  const now = useLiveClock();
  const hours24 = now.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const textClass = tone === 'dark' ? 'text-slate-900' : 'text-white';
  const mutedClass = tone === 'dark' ? 'text-slate-700' : 'text-white/80';

  if (style === 'analog') {
    const hourDeg = ((hours24 % 12) + now.getMinutes() / 60) * 30;
    const minDeg = now.getMinutes() * 6;
    const secDeg = now.getSeconds() * 6;
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Open Clock app"
        className="w-full flex items-center justify-between gap-4 px-2 py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl transition-transform active:scale-[0.98]"
      >
        <div>
          <p className={`text-sm font-medium ${mutedClass}`}>{dayName}</p>
          <p className={`font-display text-2xl font-semibold tracking-tight ${textClass}`}>
            {dateStr}
          </p>
        </div>
        <div
          className={`relative w-20 h-20 rounded-full border flex items-center justify-center backdrop-blur-md ${
            tone === 'dark'
              ? 'bg-white/60 border-slate-900/15'
              : 'bg-slate-950/35 border-white/25'
          }`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <line
                key={deg}
                x1="50"
                y1="10"
                x2="50"
                y2={deg % 90 === 0 ? '18' : '14'}
                stroke={tone === 'dark' ? '#0f172a' : '#f8fafc'}
                strokeOpacity={deg % 90 === 0 ? 0.7 : 0.3}
                strokeWidth={deg % 90 === 0 ? 2.5 : 1.5}
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
            <line
              x1="50"
              y1="50"
              x2="50"
              y2="29"
              stroke={tone === 'dark' ? '#0f172a' : '#ffffff'}
              strokeWidth="3.5"
              strokeLinecap="round"
              transform={`rotate(${hourDeg} 50 50)`}
            />
            <line
              x1="50"
              y1="50"
              x2="50"
              y2="20"
              stroke={tone === 'dark' ? '#0f172a' : '#ffffff'}
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${minDeg} 50 50)`}
            />
            <line
              x1="50"
              y1="55"
              x2="50"
              y2="16"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              transform={`rotate(${secDeg} 50 50)`}
            />
            <circle cx="50" cy="50" r="3" fill={accentColor} />
          </svg>
        </div>
      </button>
    );
  }

  if (style === 'dual') {
    const londonTime = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/London',
      hour12: false,
    }).format(now);
    const localStr = `${String(hours24).padStart(2, '0')}:${minutes}`;
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Open Clock app"
        className={`w-full grid grid-cols-2 gap-3 p-3.5 rounded-2xl text-left transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          tone === 'dark'
            ? 'aura-surface-light text-slate-900'
            : 'aura-surface text-white'
        }`}
      >
        <div>
          <p className={`text-[11px] font-medium ${mutedClass}`}>Local · {dateStr}</p>
          <p className="font-mono-nums text-2xl font-semibold tracking-tight mt-0.5">
            {localStr}
          </p>
        </div>
        <div className="border-l border-current/15 pl-3">
          <p className={`text-[11px] font-medium ${mutedClass}`}>London · GMT</p>
          <p className="font-mono-nums text-2xl font-semibold tracking-tight mt-0.5">
            {londonTime}
          </p>
        </div>
      </button>
    );
  }

  if (style === 'editorial') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Open Clock app"
        className="w-full px-1 py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl transition-transform active:scale-[0.98]"
      >
        <p className={`text-xs font-medium tracking-wide ${mutedClass}`}>
          {dayName} · {dateStr}
        </p>
        <p className={`font-display text-6xl leading-none font-medium tracking-tight mt-1 font-mono-nums ${textClass}`}>
          {hours12}
          <span style={{ color: '#b0935a' }}>:</span>
          {minutes}
        </p>
      </button>
    );
  }

  // minimal
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open Clock app"
      className="w-full text-center py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl transition-transform active:scale-[0.98]"
    >
      <p className={`font-display text-5xl leading-none font-semibold tracking-tight font-mono-nums drop-shadow-sm ${textClass}`}>
        {hours12}:{minutes}
      </p>
      <p className={`text-xs font-medium mt-1.5 drop-shadow-sm ${mutedClass}`}>
        {dayName} · {dateStr}
      </p>
    </button>
  );
}

export function WeatherWidget({
  tone,
  onClick,
}: {
  tone: 'light' | 'dark';
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open Weather forecast"
      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-left transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
        tone === 'dark'
          ? 'aura-surface-light text-slate-900'
          : 'aura-surface text-white'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <CloudSun size={22} className="shrink-0 text-[#b0935a]" />
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">Chennai</p>
          <p className={`text-[11px] truncate ${tone === 'dark' ? 'text-slate-600' : 'text-white/70'}`}>
            Partly cloudy · H 31° L 25°
          </p>
        </div>
      </div>
      <span className="font-mono-nums text-2xl font-semibold shrink-0">29°</span>
    </button>
  );
}

const TRACKS = [
  { title: 'Coastal Rain', artist: 'Aarav Menon', duration: '3:42' },
  { title: 'Morning Mist', artist: 'Nila Quartet', duration: '4:15' },
  { title: 'Late Tram', artist: 'Surya & Co.', duration: '2:58' },
];

export function MusicWidget({
  tone,
  accentColor,
  onOpenApp,
}: {
  tone: 'light' | 'dark';
  accentColor: string;
  onOpenApp: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [progress, setProgress] = useState(34);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 600);
    return () => window.clearInterval(id);
  }, [playing]);

  const track = TRACKS[trackIndex];

  return (
    <div
      className={`w-full px-3.5 py-2.5 rounded-2xl ${
        tone === 'dark'
          ? 'aura-surface-light text-slate-900'
          : 'aura-surface text-white'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenApp}
          className="min-w-0 text-left focus-visible:outline-none focus-visible:underline"
        >
          <p className="text-xs font-semibold truncate">{track.title}</p>
          <p className={`text-[11px] truncate ${tone === 'dark' ? 'text-slate-600' : 'text-white/70'}`}>
            {track.artist}
          </p>
        </button>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Previous track"
            onClick={() => {
              setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
              setProgress(12);
            }}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-current/10 transition-colors"
          >
            <SkipBack size={14} />
          </button>
          <button
            type="button"
            aria-label={playing ? 'Pause music' : 'Play music'}
            onClick={() => setPlaying((v) => !v)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm transition-transform active:scale-95"
            style={{ backgroundColor: accentColor }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
          </button>
          <button
            type="button"
            aria-label="Next track"
            onClick={() => {
              setTrackIndex((i) => (i + 1) % TRACKS.length);
              setProgress(8);
            }}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-current/10 transition-colors"
          >
            <SkipForward size={14} />
          </button>
        </div>
      </div>
      <div className="w-full h-1 rounded-full bg-current/15 mt-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progress}%`, backgroundColor: accentColor }}
        />
      </div>
    </div>
  );
}

export function QuickControlsWidget({
  tone,
  accentColor,
  state,
  onChange,
}: {
  tone: 'light' | 'dark';
  accentColor: string;
  state: QuickSystemState;
  onChange: (next: QuickSystemState) => void;
}) {
  const toggles: Array<{
    key: 'wifi' | 'bluetooth' | 'dnd' | 'sound';
    label: string;
    icon: typeof Wifi;
  }> = [
    { key: 'wifi', label: 'Wi-Fi', icon: Wifi },
    { key: 'bluetooth', label: 'BT', icon: Bluetooth },
    { key: 'dnd', label: 'Focus', icon: Moon },
    { key: 'sound', label: 'Sound', icon: state.sound ? Volume2 : VolumeX },
  ];

  return (
    <div
      className={`w-full p-2.5 rounded-2xl space-y-2.5 ${
        tone === 'dark'
          ? 'aura-surface-light text-slate-900'
          : 'aura-surface text-white'
      }`}
    >
      <div className="grid grid-cols-4 gap-1.5">
        {toggles.map(({ key, label, icon: Icon }) => {
          const active = state[key];
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              aria-label={`Toggle ${label}`}
              onClick={() => onChange({ ...state, [key]: !active })}
              className={`flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-[10px] font-medium transition-all active:scale-95 ${
                active
                  ? 'text-white shadow-sm'
                  : tone === 'dark'
                  ? 'bg-slate-900/8 text-slate-700 hover:bg-slate-900/15'
                  : 'bg-white/10 text-white/80 hover:bg-white/18'
              }`}
              style={active ? { backgroundColor: accentColor } : undefined}
            >
              <Icon size={15} />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2 px-1">
        <Sun size={14} className="shrink-0 opacity-75" />
        <input
          type="range"
          min={45}
          max={100}
          value={state.brightness}
          aria-label="Screen brightness"
          onChange={(e) => onChange({ ...state, brightness: Number(e.target.value) })}
          className="launcher-range w-full"
        />
        <span className="font-mono-nums text-[10px] w-8 text-right opacity-80">
          {state.brightness}%
        </span>
      </div>
    </div>
  );
}

export function BatteryWidget({
  tone,
  accentColor,
}: {
  tone: 'light' | 'dark';
  accentColor: string;
}) {
  const batteryPct = 82;
  const storagePct = 64;
  const circ = 2 * Math.PI * 16;

  return (
    <div
      className={`w-full grid grid-cols-2 gap-2 px-3 py-2.5 rounded-2xl ${
        tone === 'dark'
          ? 'aura-surface-light text-slate-900'
          : 'aura-surface text-white'
      }`}
    >
      {[
        { label: 'Battery', pct: batteryPct, color: accentColor },
        { label: 'Storage', pct: storagePct, color: '#3d8b74' },
      ].map((ring) => (
        <div key={ring.label} className="flex items-center gap-2.5">
          <div className="relative w-10 h-10 shrink-0">
            <svg viewBox="0 0 40 40" className="w-full h-full -rotate-90">
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="3.5"
              />
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke={ring.color}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - ring.pct / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-mono-nums text-[10px] font-semibold">
              {ring.pct}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">{ring.label}</p>
            <p className={`text-[10px] truncate ${tone === 'dark' ? 'text-slate-600' : 'text-white/70'}`}>
              {ring.label === 'Battery' ? 'Balanced' : '82 GB free'}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SearchBarWidget({
  style,
  tone,
  onOpenSearch,
}: {
  style: SearchStyleId;
  tone: 'light' | 'dark';
  onOpenSearch: () => void;
}) {
  if (style === 'hidden') return null;

  const radius =
    style === 'pill' ? 'rounded-full' : style === 'bar' ? 'rounded-xl' : 'rounded-none border-b';
  const surface =
    style === 'minimal'
      ? tone === 'dark'
        ? 'bg-transparent border-slate-900/25 text-slate-800'
        : 'bg-transparent border-white/25 text-white'
      : tone === 'dark'
      ? 'aura-surface-light text-slate-700 hover:bg-white/85'
      : 'aura-surface text-white/85 hover:bg-slate-900/75';

  return (
    <button
      type="button"
      onClick={onOpenSearch}
      aria-label="Search apps"
      className={`w-full h-10 px-3.5 flex items-center justify-between gap-2 text-xs transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${radius} ${surface}`}
    >
      <span className="flex items-center gap-2 truncate">
        <Search size={14} className="shrink-0 opacity-75" />
        <span className="truncate opacity-80">Search apps, actions…</span>
      </span>
      <span className="font-mono-nums text-[10px] opacity-55 shrink-0">Swipe up</span>
    </button>
  );
}
