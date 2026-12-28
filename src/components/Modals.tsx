import { useRef, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  APP_BY_ID,
  GLYPH_OPTIONS,
  ICON_PACK_OPTIONS,
} from '../launcher/defaults';
import { getAppDisplayName } from '../launcher/logic';
import {
  AppOverride,
  CustomIconPack,
  FolderItem,
  GlyphName,
  IconPackId,
  LauncherConfig,
} from '../launcher/types';
import { AppIcon, GlyphIcon } from './AppIcon';

export function FolderModal({
  folder,
  config,
  importedPack,
  isLightWallpaper,
  onClose,
  onRename,
  onLaunchApp,
  onRemoveApp,
}: {
  folder: FolderItem;
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  isLightWallpaper: boolean;
  onClose: () => void;
  onRename: (name: string) => void;
  onLaunchApp: (appId: string) => void;
  onRemoveApp: (appId: string) => void;
}) {
  const [name, setName] = useState(folder.name);

  const commitName = () => {
    const trimmed = name.trim();
    if (trimmed && trimmed !== folder.name) onRename(trimmed);
  };

  return (
    <div
      role="dialog"
      aria-label={`Folder ${folder.name}`}
      className="absolute inset-0 z-30 flex items-center justify-center p-5 bg-slate-950/55 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[300px] rounded-3xl bg-white/18 dark:bg-slate-900/75 border border-white/25 backdrop-blur-2xl p-5 shadow-2xl animate-folder-expand text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 mb-4">
          <input
            type="text"
            value={name}
            aria-label="Folder name"
            onChange={(e) => setName(e.target.value)}
            onBlur={commitName}
            onKeyDown={(e) => e.key === 'Enter' && commitName()}
            className="flex-1 bg-transparent text-lg font-display font-semibold text-white placeholder:text-white/50 focus:outline-none border-b border-transparent focus:border-white/40 pb-0.5"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close folder"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X size={15} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-y-4 gap-x-2">
          {folder.appIds.map((appId) => {
            const app = APP_BY_ID[appId];
            if (!app) return null;
            const label = getAppDisplayName(
              app,
              config.appOverrides,
              importedPack
            );
            return (
              <div key={appId} className="relative group flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onLaunchApp(appId)}
                  aria-label={`Launch ${label}`}
                  className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform"
                >
                  <AppIcon
                    app={app}
                    pack={config.iconPack}
                    shape={config.iconShape}
                    size={50}
                    accentColor={config.accentColor}
                    showBadge={config.showBadges}
                    override={config.appOverrides[appId]}
                    importedPack={importedPack}
                    isLightWallpaper={isLightWallpaper}
                  />
                  <span className="text-[11px] font-medium text-white/95 truncate max-w-[74px]">
                    {label}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveApp(appId)}
                  aria-label={`Remove ${label} from folder`}
                  title="Remove from folder"
                  className="absolute -top-1 right-1 w-5 h-5 rounded-full bg-slate-900/85 text-white/80 hover:bg-rose-600 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                >
                  <X size={11} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AppEditModal({
  appId,
  config,
  importedPack,
  isLightWallpaper,
  onClose,
  onSaveOverride,
  onResetOverride,
  onRemoveFromHome,
}: {
  appId: string;
  config: LauncherConfig;
  importedPack: CustomIconPack | null;
  isLightWallpaper: boolean;
  onClose: () => void;
  onSaveOverride: (appId: string, override: AppOverride) => void;
  onResetOverride: (appId: string) => void;
  onRemoveFromHome?: () => void;
}) {
  const app = APP_BY_ID[appId];
  const existing = config.appOverrides[appId] ?? {};
  const [draft, setDraft] = useState<AppOverride>({ ...existing });
  const fileRef = useRef<HTMLInputElement>(null);

  if (!app) return null;

  const handleUploadIcon = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, customImageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      role="dialog"
      aria-label={`Customize ${app.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-semibold">
              Customize {app.name}
            </h3>
            <p className="text-xs text-slate-500">
              Override label, icon pack, glyph, or upload custom artwork
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization dialog"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[68vh] overflow-y-auto custom-scroll">
          {/* Live preview */}
          <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <AppIcon
              app={app}
              pack={config.iconPack}
              shape={config.iconShape}
              size={58}
              accentColor={config.accentColor}
              showBadge={false}
              override={draft}
              importedPack={importedPack}
              isLightWallpaper={isLightWallpaper}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">
                {draft.customName?.trim() || app.name}
              </p>
              <p className="text-xs text-slate-500">
                Pack: {draft.customPack ?? config.iconPack} · {app.category}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-[11px] font-medium hover:bg-slate-300/80 dark:hover:bg-slate-700 transition-colors"
                >
                  <Upload size={12} />
                  Upload icon
                </button>
                {draft.customImageUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({ ...p, customImageUrl: undefined }))
                    }
                    className="text-[11px] text-rose-600 dark:text-rose-400 hover:underline"
                  >
                    Clear image
                  </button>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadIcon}
                  className="hidden"
                />
              </div>
            </div>
          </div>

          {/* Label */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Custom label
            </label>
            <input
              type="text"
              value={draft.customName ?? ''}
              placeholder={app.name}
              onChange={(e) =>
                setDraft((p) => ({ ...p, customName: e.target.value }))
              }
              className="w-full h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Per-app icon pack */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Icon pack override
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setDraft((p) => ({ ...p, customPack: undefined }))}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  !draft.customPack
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Global
              </button>
              {ICON_PACK_OPTIONS.map((pk) => (
                <button
                  key={pk.id}
                  type="button"
                  onClick={() =>
                    setDraft((p) => ({ ...p, customPack: pk.id as IconPackId }))
                  }
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    draft.customPack === pk.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {pk.name}
                </button>
              ))}
            </div>
          </div>

          {/* Custom color */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Tint color
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {ACCENT_SWATCHES.map((swatch) => {
                const selected = draft.customColor === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    aria-label={`Set tint ${swatch.name}`}
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        customColor: selected ? undefined : swatch.hex,
                      }))
                    }
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform active:scale-90 ${
                      selected ? 'ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-slate-900' : ''
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {selected && <Check size={13} className="text-white" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Glyph picker */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Icon glyph
            </label>
            <div className="grid grid-cols-6 gap-1.5">
              {GLYPH_OPTIONS.slice(0, 18).map((g) => {
                const active = (draft.customGlyph ?? app.glyph) === g;
                return (
                  <button
                    key={g}
                    type="button"
                    aria-label={`Glyph ${g}`}
                    onClick={() =>
                      setDraft((p) => ({ ...p, customGlyph: g as GlyphName }))
                    }
                    className={`h-9 rounded-lg border flex items-center justify-center transition-colors ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <GlyphIcon name={g} size={16} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visibility toggle */}
          <button
            type="button"
            onClick={() => setDraft((p) => ({ ...p, hidden: !p.hidden }))}
            className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
          >
            <span className="flex items-center gap-2">
              {draft.hidden ? <EyeOff size={14} /> : <Eye size={14} />}
              {draft.hidden ? 'Hidden from app drawer' : 'Visible in app drawer'}
            </span>
            <span className="text-slate-500">
              {draft.hidden ? 'Unhide' : 'Hide'}
            </span>
          </button>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/60">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetOverride(appId);
                onClose();
              }}
              className="h-9 px-3 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
            >
              <RotateCcw size={13} />
              Reset
            </button>
            {onRemoveFromHome && (
              <button
                type="button"
                onClick={() => {
                  onRemoveFromHome();
                  onClose();
                }}
                className="h-9 px-3 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 inline-flex items-center gap-1.5"
              >
                <Trash2 size={13} />
                Unpin
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              onSaveOverride(appId, draft);
              onClose();
            }}
            className="h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
