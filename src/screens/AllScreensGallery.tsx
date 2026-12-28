import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AURA_PALETTES } from '../launcher/defaults';
import { AuraPaletteId } from '../launcher/types';
import { renderCoreOrOnboardingScreen } from './CoreAndOnboardingScreens';
import { renderCustomizationOrSettingsScreen } from './CustomizationAndSettingsScreens';
import {
  SCREEN_CATALOG,
  SCREEN_CATEGORIES,
  ScreenCategory,
  ScreenSpec,
} from './screenCatalog';
import { renderWidgetsOrPersonalizationScreen } from './WidgetsAndPersonalizationScreens';

function renderScreenById(id: number, isLightMode: boolean) {
  if (id <= 9 || id >= 39) {
    return renderCoreOrOnboardingScreen(id, isLightMode);
  }
  if (id <= 20) {
    return renderWidgetsOrPersonalizationScreen(id, isLightMode);
  }
  return renderCustomizationOrSettingsScreen(id, isLightMode);
}

interface AllScreensGalleryProps {
  auraPalette: AuraPaletteId;
  auraIntensity: number;
  auraEnabled: boolean;
  onChangeAuraPalette: (palette: AuraPaletteId) => void;
  onChangeAuraIntensity: (intensity: number) => void;
}

export function AllScreensGallery({
  auraPalette,
  auraIntensity,
  auraEnabled,
  onChangeAuraPalette,
  onChangeAuraIntensity,
}: AllScreensGalleryProps) {
  const [category, setCategory] = useState<'All' | ScreenCategory>('All');
  const [query, setQuery] = useState('');
  const [previewLight, setPreviewLight] = useState(false);
  const [focusedId, setFocusedId] = useState<number | null>(null);

  const activeAura =
    AURA_PALETTES.find((p) => p.id === auraPalette) ?? AURA_PALETTES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCREEN_CATALOG.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        String(s.id) === q
      );
    });
  }, [category, query]);

  const focusedSpec: ScreenSpec | null = useMemo(() => {
    if (focusedId === null) return null;
    return SCREEN_CATALOG.find((s) => s.id === focusedId) ?? null;
  }, [focusedId]);

  useEffect(() => {
    if (focusedId === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusedId(null);
      else if (e.key === 'ArrowRight') {
        setFocusedId((prev) =>
          prev === null ? null : prev >= SCREEN_CATALOG.length ? 1 : prev + 1
        );
      } else if (e.key === 'ArrowLeft') {
        setFocusedId((prev) =>
          prev === null ? null : prev <= 1 ? SCREEN_CATALOG.length : prev - 1
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusedId]);

  return (
    <div
      data-testid="all-screens-gallery"
      className="min-h-[calc(100vh-56px)] bg-slate-50 dark:bg-[#090B0E] text-slate-900 dark:text-slate-100"
      style={{
        ['--aura-intensity' as string]: auraEnabled ? auraIntensity / 100 : 0,
        ['--aura-c1' as string]: activeAura.colors[0],
        ['--aura-c2' as string]: activeAura.colors[1],
        ['--aura-c3' as string]: activeAura.colors[2],
        ['--aura-c4' as string]: activeAura.colors[3],
        ['--aura-c5' as string]: activeAura.colors[4],
      }}
    >
      {/* Header & Live Aura Controls */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-8 pt-6 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-white/8">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
              Complete Mobile UI System
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              46 individual 9:19.5 screens · Classic minimalist dark design with subtle ambient aura edges
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Aura palette switcher */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-white/6 border border-slate-300/60 dark:border-white/10">
              {AURA_PALETTES.map((pal) => {
                const active = pal.id === auraPalette;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    aria-label={`Aura palette ${pal.name}`}
                    onClick={() => onChangeAuraPalette(pal.id)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-[#171b23] text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${pal.colors[0]}, ${pal.colors[4]})`,
                      }}
                    />
                    <span className="hidden sm:inline">{pal.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Intensity slider */}
            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Aura</span>
              <input
                type="range"
                min={0}
                max={100}
                value={auraIntensity}
                aria-label="Gallery aura intensity"
                onChange={(e) => onChangeAuraIntensity(Number(e.target.value))}
                className="launcher-range w-20"
              />
              <span className="font-mono-nums w-8 text-right">{auraIntensity}%</span>
            </label>

            {/* Dark/Light screen toggle */}
            <button
              type="button"
              onClick={() => setPreviewLight((v) => !v)}
              className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#12151c] text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              {previewLight ? <Moon size={13} /> : <Sun size={13} />}
              {previewLight ? 'Dark screens' : 'Light screens'}
            </button>
          </div>
        </div>

        {/* Category filter tabs + search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {(['All', ...SCREEN_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              const count =
                cat === 'All'
                  ? SCREEN_CATALOG.length
                  : SCREEN_CATALOG.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-[#0b0d11]'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/8'
                  }`}
                >
                  {cat} <span className="opacity-60 font-mono-nums ml-0.5">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter screens by name or #…"
              aria-label="Filter screens"
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-white dark:bg-[#12151c] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>
      </div>

      {/* Screen Grid */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-8 pb-14">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-sm font-medium">No screens match “{query}”.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-3 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium"
            >
              Show all 46 screens
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 pt-3">
            {filtered.map((spec) => (
              <div key={spec.id} className="group flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setFocusedId(spec.id)}
                  aria-label={`Inspect screen ${spec.id}: ${spec.name}`}
                  className="relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-[28px] transition-transform duration-200 group-hover:-translate-y-1"
                >
                  {renderScreenById(spec.id, previewLight)}
                  <span className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                    <Maximize2 size={12} />
                  </span>
                </button>
                <div className="px-1">
                  <p className="text-xs font-semibold leading-snug text-slate-900 dark:text-slate-100 truncate">
                    <span className="font-mono-nums text-slate-400 dark:text-slate-500 mr-1.5">
                      {String(spec.id).padStart(2, '0')}
                    </span>
                    {spec.name}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {spec.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-Resolution Focus Modal */}
      {focusedSpec && (
        <div
          role="dialog"
          aria-label={`Screen ${focusedSpec.id} preview`}
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setFocusedId(null)}
        >
          <div
            className="relative flex flex-col lg:flex-row items-center gap-6 max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Large 9:19.5 screen */}
            <div className="w-[300px] sm:w-[340px] shrink-0">
              {renderScreenById(focusedSpec.id, previewLight)}
            </div>

            {/* Metadata & navigation */}
            <div className="flex-1 text-white space-y-4 max-w-sm text-center lg:text-left">
              <div>
                <p className="text-xs text-white/55 font-mono-nums">
                  Screen {String(focusedSpec.id).padStart(2, '0')} / {SCREEN_CATALOG.length} · {focusedSpec.category}
                </p>
                <h2 className="font-display text-2xl font-semibold mt-1 text-balance">
                  {focusedSpec.name}
                </h2>
                <p className="text-sm text-white/70 mt-2 leading-relaxed">
                  {focusedSpec.summary}
                </p>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFocusedId((prev) =>
                      prev === null ? null : prev <= 1 ? SCREEN_CATALOG.length : prev - 1
                    )
                  }
                  aria-label="Previous screen"
                  className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <ChevronLeft size={14} /> Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFocusedId((prev) =>
                      prev === null ? null : prev >= SCREEN_CATALOG.length ? 1 : prev + 1
                    )
                  }
                  aria-label="Next screen"
                  className="h-10 px-4 rounded-xl bg-white text-[#0b0d11] hover:bg-white/90 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPreviewLight((v) => !v)}
                className="text-xs text-white/65 hover:text-white inline-flex items-center gap-1.5"
              >
                {previewLight ? <Moon size={13} /> : <Sun size={13} />}
                Switch to {previewLight ? 'Dark Aura' : 'Light'} mode
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFocusedId(null)}
              aria-label="Close screen preview"
              className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
