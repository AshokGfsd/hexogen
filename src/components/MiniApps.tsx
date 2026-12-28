import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CloudSun,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { AppDefinition, LaunchAnimationId } from '../launcher/types';
import { NOTES_STORAGE_KEY } from '../launcher/defaults';
import { evaluateExpression } from '../launcher/logic';
import { GlyphIcon } from './AppIcon';

interface MiniAppProps {
  app: AppDefinition;
  displayName: string;
  accentColor: string;
  launchAnimation: LaunchAnimationId;
  onClose: () => void;
  onOpenSettings: () => void;
}

interface NoteEntry {
  id: string;
  text: string;
  updatedAt: string;
}

function CalculatorMiniApp({ accentColor }: { accentColor: string }) {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');

  const press = (val: string) => {
    if (val === 'C') {
      setExpr('');
      setResult('0');
      return;
    }
    if (val === '⌫') {
      const next = expr.slice(0, -1);
      setExpr(next);
      setResult(next ? evaluateExpression(next) : '0');
      return;
    }
    if (val === '=') {
      const out = evaluateExpression(expr);
      setResult(out);
      setExpr(out === 'Error' ? '' : out);
      return;
    }
    const next = expr + val;
    setExpr(next);
  };

  const keys = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '⌫', '='],
  ];

  return (
    <div className="flex flex-col h-full justify-between p-4 gap-4">
      <div className="flex-1 flex flex-col justify-end text-right px-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        <p className="font-mono-nums text-sm text-slate-500 min-h-[20px] truncate">
          {expr || ' '}
        </p>
        <p
          data-testid="calc-display"
          className="font-mono-nums text-4xl font-semibold text-slate-900 dark:text-white tracking-tight mt-1 truncate"
        >
          {result}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {keys.flat().map((k) => {
          const isOp = ['÷', '×', '-', '+'].includes(k);
          const isEq = k === '=';
          return (
            <button
              key={k}
              type="button"
              onClick={() => press(k)}
              className={`h-12 rounded-2xl text-base font-semibold transition-transform active:scale-95 ${
                isEq
                  ? 'text-white shadow-sm'
                  : isOp
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:bg-slate-200/80 dark:hover:bg-slate-800/80'
              }`}
              style={isEq ? { backgroundColor: accentColor } : undefined}
            >
              {k}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NotesMiniApp({ accentColor }: { accentColor: string }) {
  const [notes, setNotes] = useState<NoteEntry[]>(() => {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as NoteEntry[];
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'n1',
        text: 'Try switching icon packs to Linework or Dynamic in the studio.',
        updatedAt: 'Today',
      },
      {
        id: 'n2',
        text: 'Drag one icon onto another to create a custom folder.',
        updatedAt: 'Today',
      },
    ];
  });
  const [draft, setDraft] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  const addNote = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      { id: `note-${Date.now()}`, text: trimmed, updatedAt: 'Just now' },
      ...prev,
    ]);
    setDraft('');
  };

  return (
    <div className="flex flex-col h-full p-4 gap-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addNote()}
          placeholder="Write a quick note…"
          aria-label="New note"
          className="flex-1 h-10 px-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={addNote}
          aria-label="Add note"
          className="h-10 px-3.5 rounded-xl text-white flex items-center justify-center transition-transform active:scale-95"
          style={{ backgroundColor: accentColor }}
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto custom-scroll space-y-2">
        {notes.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-8">No notes saved yet.</p>
        ) : (
          notes.map((n) => (
            <div
              key={n.id}
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                  {n.text}
                </p>
                <p className="text-[10px] text-slate-400 mt-1">{n.updatedAt}</p>
              </div>
              <button
                type="button"
                aria-label={`Delete note ${n.text}`}
                onClick={() => setNotes((prev) => prev.filter((item) => item.id !== n.id))}
                className="p-1.5 text-slate-400 hover:text-rose-500 shrink-0 rounded-lg transition-colors"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ClockMiniApp({ accentColor }: { accentColor: string }) {
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (!running) return;
    const start = Date.now() - elapsedMs;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - start);
    }, 50);
    return () => window.clearInterval(id);
  }, [running]);

  const secs = Math.floor(elapsedMs / 1000);
  const mins = Math.floor(secs / 60);
  const remSecs = secs % 60;
  const tenths = Math.floor((elapsedMs % 1000) / 100);

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 gap-6">
      <div className="text-center">
        <p className="text-xs text-slate-500 mb-2">Stopwatch</p>
        <p className="font-mono-nums text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
          {String(mins).padStart(2, '0')}:{String(remSecs).padStart(2, '0')}
          <span className="text-2xl text-slate-400">.{tenths}</span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
          className="h-11 px-6 rounded-full text-white text-sm font-medium flex items-center gap-2 transition-transform active:scale-95"
          style={{ backgroundColor: accentColor }}
        >
          {running ? <Pause size={15} /> : <Play size={15} />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setElapsedMs(0);
          }}
          aria-label="Reset stopwatch"
          className="h-11 w-11 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
}

function MusicMiniApp({ accentColor }: { accentColor: string }) {
  const tracks = [
    { title: 'Coastal Rain', artist: 'Aarav Menon', album: 'Harbor Sessions' },
    { title: 'Morning Mist', artist: 'Nila Quartet', album: 'Still Water' },
    { title: 'Late Tram', artist: 'Surya & Co.', album: 'Night Routes' },
  ];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [prog, setProg] = useState(38);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setProg((p) => (p >= 100 ? 0 : p + 1)), 500);
    return () => window.clearInterval(id);
  }, [playing]);

  const track = tracks[idx];
  return (
    <div className="flex flex-col items-center justify-center h-full p-6 gap-5 text-center">
      <div
        className="w-36 h-36 rounded-3xl flex items-center justify-center text-white shadow-lg"
        style={{
          background: `linear-gradient(140deg, ${accentColor} 0%, #0f172a 100%)`,
        }}
      >
        <GlyphIcon name="music" size={48} strokeWidth={1.6} />
      </div>
      <div>
        <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {track.title}
        </p>
        <p className="text-xs text-slate-500 mt-0.5">
          {track.artist} · {track.album}
        </p>
      </div>
      <div className="w-full max-w-[240px]">
        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${prog}%`, backgroundColor: accentColor }}
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Previous song"
          onClick={() => {
            setIdx((i) => (i - 1 + tracks.length) % tracks.length);
            setProg(10);
          }}
          className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-800 dark:text-slate-100"
        >
          <SkipBack size={16} />
        </button>
        <button
          type="button"
          aria-label={playing ? 'Pause song' : 'Play song'}
          onClick={() => setPlaying((v) => !v)}
          className="w-14 h-14 rounded-full text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
          style={{ backgroundColor: accentColor }}
        >
          {playing ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
        </button>
        <button
          type="button"
          aria-label="Next song"
          onClick={() => {
            setIdx((i) => (i + 1) % tracks.length);
            setProg(5);
          }}
          className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-800 dark:text-slate-100"
        >
          <SkipForward size={16} />
        </button>
      </div>
    </div>
  );
}

function WeatherMiniApp() {
  const days = [
    { day: 'Today', high: '31°', low: '25°', cond: 'Partly cloudy' },
    { day: 'Mon', high: '32°', low: '26°', cond: 'Warm sun' },
    { day: 'Tue', high: '30°', low: '25°', cond: 'Evening breeze' },
    { day: 'Wed', high: '29°', low: '24°', cond: 'Light showers' },
  ];
  return (
    <div className="p-5 flex flex-col gap-5 h-full">
      <div className="text-center py-4">
        <CloudSun size={42} className="mx-auto text-amber-500 mb-2" />
        <p className="text-sm font-medium text-slate-500">Chennai</p>
        <p className="font-display font-mono-nums text-5xl font-semibold text-slate-900 dark:text-white mt-1">
          29°
        </p>
        <p className="text-xs text-slate-500 mt-1">Partly cloudy · Humidity 68%</p>
      </div>
      <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
        {days.map((d) => (
          <div key={d.day} className="flex items-center justify-between py-3 text-xs">
            <span className="font-semibold text-slate-900 dark:text-slate-100 w-14">
              {d.day}
            </span>
            <span className="text-slate-500 flex-1">{d.cond}</span>
            <span className="font-mono-nums text-slate-900 dark:text-slate-100">
              {d.high} / <span className="text-slate-400">{d.low}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MiniAppOverlay({
  app,
  displayName,
  accentColor,
  launchAnimation,
  onClose,
  onOpenSettings,
}: MiniAppProps) {
  const animClass =
    launchAnimation === 'rise'
      ? 'animate-app-rise'
      : launchAnimation === 'flip'
      ? 'animate-app-flip'
      : 'animate-app-zoom';

  return (
    <div
      data-testid="mini-app-overlay"
      className={`absolute inset-0 z-40 flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 ${animClass}`}
    >
      <div className="h-12 px-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shrink-0">
        <button
          type="button"
          onClick={onClose}
          aria-label="Back to home screen"
          className="h-9 px-2.5 rounded-lg flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
        >
          <ArrowLeft size={15} />
          Home
        </button>
        <span className="text-sm font-semibold truncate">{displayName}</span>
        <div className="w-16" />
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll">
        {app.miniApp === 'calculator' && (
          <CalculatorMiniApp accentColor={accentColor} />
        )}
        {app.miniApp === 'notes' && <NotesMiniApp accentColor={accentColor} />}
        {app.miniApp === 'clock' && <ClockMiniApp accentColor={accentColor} />}
        {app.miniApp === 'music' && <MusicMiniApp accentColor={accentColor} />}
        {app.miniApp === 'weather' && <WeatherMiniApp />}
        {app.miniApp === 'settings' && (
          <div className="p-6 flex flex-col items-center justify-center h-full text-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
              style={{ backgroundColor: accentColor }}
            >
              <SlidersHorizontal size={24} />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">Launcher Preferences</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-[240px]">
                Customize icon packs, shapes, animations, widgets, and wallpaper directly from the studio panel.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="h-10 px-5 rounded-xl text-white text-xs font-medium transition-transform active:scale-95"
              style={{ backgroundColor: accentColor }}
            >
              Open Customizer
            </button>
          </div>
        )}
        {!['calculator', 'notes', 'clock', 'music', 'weather', 'settings'].includes(
          app.miniApp ?? ''
        ) && (
          <div className="p-6 flex flex-col items-center justify-center h-full text-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-md"
              style={{ backgroundColor: app.primaryColor }}
            >
              <GlyphIcon name={app.glyph} size={30} />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">{displayName}</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-[230px]">
                {app.category} app preview launched with your custom transition curve.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium transition-transform active:scale-95"
            >
              Return Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
