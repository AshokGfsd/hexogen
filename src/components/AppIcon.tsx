import React from 'react';
import {
  Activity,
  Bookmark,
  BookOpen,
  Calculator,
  Calendar,
  Camera,
  Clock,
  CloudSun,
  Compass,
  Folder,
  Globe,
  Headphones,
  Heart,
  Image,
  Languages,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  Music,
  Phone,
  Settings,
  Shield,
  Star,
  StickyNote,
  Terminal,
  Users,
  Video,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  AppDefinition,
  AppOverride,
  CustomIconPack,
  GlyphName,
  IconPackId,
  IconShapeId,
} from '../launcher/types';
import { getShapeStyle, tintHex } from '../launcher/logic';

export function GlyphIcon({
  name,
  size,
  strokeWidth = 1.9,
  className = '',
  style,
}: {
  name: GlyphName;
  size: number;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const props = { size, strokeWidth, className, style };
  switch (name) {
    case 'phone': return <Phone {...props} />;
    case 'message': return <MessageSquare {...props} />;
    case 'globe': return <Globe {...props} />;
    case 'camera': return <Camera {...props} />;
    case 'image': return <Image {...props} />;
    case 'music': return <Music {...props} />;
    case 'calendar': return <Calendar {...props} />;
    case 'clock': return <Clock {...props} />;
    case 'calculator': return <Calculator {...props} />;
    case 'note': return <StickyNote {...props} />;
    case 'cloud': return <CloudSun {...props} />;
    case 'map': return <MapPin {...props} />;
    case 'mail': return <Mail {...props} />;
    case 'folder': return <Folder {...props} />;
    case 'settings': return <Settings {...props} />;
    case 'headphones': return <Headphones {...props} />;
    case 'wallet': return <Wallet {...props} />;
    case 'activity': return <Activity {...props} />;
    case 'users': return <Users {...props} />;
    case 'languages': return <Languages {...props} />;
    case 'mic': return <Mic {...props} />;
    case 'book': return <BookOpen {...props} />;
    case 'compass': return <Compass {...props} />;
    case 'video': return <Video {...props} />;
    case 'star': return <Star {...props} />;
    case 'zap': return <Zap {...props} />;
    case 'shield': return <Shield {...props} />;
    case 'heart': return <Heart {...props} />;
    case 'terminal': return <Terminal {...props} />;
    case 'bookmark': return <Bookmark {...props} />;
    default: return <Star {...props} />;
  }
}

interface AppIconProps {
  app: AppDefinition;
  pack: IconPackId;
  shape: IconShapeId;
  size: number;
  accentColor: string;
  showBadge?: boolean;
  override?: AppOverride;
  importedPack?: CustomIconPack | null;
  isLightWallpaper?: boolean;
  className?: string;
}

export function AppIcon({
  app,
  pack,
  shape,
  size,
  accentColor,
  showBadge = true,
  override,
  importedPack,
  isLightWallpaper = false,
  className = '',
}: AppIconProps) {
  const packItemOverride = importedPack?.overrides[app.id];
  const effectivePack: IconPackId =
    override?.customPack ?? (importedPack ? importedPack.basePack : pack);
  const glyph: GlyphName =
    override?.customGlyph ?? packItemOverride?.glyph ?? app.glyph;
  const primary =
    override?.customColor ?? packItemOverride?.color ?? app.primaryColor;
  const secondary = tintHex(primary, 0.72);
  const shapeStyle = getShapeStyle(shape);
  const glyphSize = Math.round(size * 0.48);

  const renderInner = () => {
    if (override?.customImageUrl) {
      return (
        <div
          className="relative flex items-center justify-center overflow-hidden bg-slate-900 shadow-sm"
          style={{ width: size, height: size, ...shapeStyle }}
        >
          <img
            src={override.customImageUrl}
            alt={override.customName || app.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      );
    }

    switch (effectivePack) {
      case 'linework':
        return (
          <div
            className="relative flex items-center justify-center border transition-colors"
            style={{
              width: size,
              height: size,
              ...shapeStyle,
              backgroundColor: isLightWallpaper
                ? 'rgba(255, 255, 255, 0.72)'
                : 'rgba(15, 23, 42, 0.62)',
              borderColor: isLightWallpaper
                ? 'rgba(15, 23, 42, 0.24)'
                : 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(12px)',
              color: isLightWallpaper ? '#0f172a' : '#f8fafc',
            }}
          >
            <GlyphIcon name={glyph} size={glyphSize} strokeWidth={1.6} />
          </div>
        );

      case 'glass':
        return (
          <div
            className="relative flex items-center justify-center overflow-hidden border"
            style={{
              width: size,
              height: size,
              ...shapeStyle,
              background: `linear-gradient(145deg, ${primary}44 0%, ${primary}22 100%)`,
              borderColor: 'rgba(255, 255, 255, 0.38)',
              backdropFilter: 'blur(14px)',
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.45), 0 6px 16px rgba(15,23,42,0.16)',
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 52%)',
              }}
            />
            <GlyphIcon
              name={glyph}
              size={glyphSize}
              strokeWidth={2}
              className="relative z-10 text-white drop-shadow-sm"
            />
          </div>
        );

      case 'matte':
        return (
          <div
            className="relative flex items-center justify-center shadow-sm border"
            style={{
              width: size,
              height: size,
              ...shapeStyle,
              backgroundColor: '#f4f1ec',
              borderColor: 'rgba(15, 23, 42, 0.08)',
              color: primary,
            }}
          >
            <GlyphIcon name={glyph} size={glyphSize} strokeWidth={2.05} />
          </div>
        );

      case 'dynamic': {
        const dynBg = tintHex(accentColor, isLightWallpaper ? 1.0 : 0.85);
        return (
          <div
            className="relative flex items-center justify-center border"
            style={{
              width: size,
              height: size,
              ...shapeStyle,
              backgroundColor: isLightWallpaper ? `${dynBg}1E` : `${dynBg}38`,
              borderColor: isLightWallpaper ? `${dynBg}40` : `${dynBg}66`,
              backdropFilter: 'blur(10px)',
              color: isLightWallpaper ? tintHex(accentColor, 0.72) : '#f8fafc',
            }}
          >
            <GlyphIcon name={glyph} size={glyphSize} strokeWidth={2} />
          </div>
        );
      }

      case 'pixel':
        return (
          <div
            className="relative flex items-center justify-center"
            style={{
              width: size,
              height: size,
              borderRadius: shape === 'circle' ? '9999px' : '12%',
              backgroundColor: primary,
              border: '2px solid rgba(15, 23, 42, 0.85)',
              boxShadow: '3px 3px 0px rgba(15, 23, 42, 0.75)',
              color: '#ffffff',
            }}
          >
            <GlyphIcon name={glyph} size={Math.round(size * 0.5)} strokeWidth={2.4} />
          </div>
        );

      case 'studio':
      default:
        return (
          <div
            className="relative flex items-center justify-center overflow-hidden shadow-md"
            style={{
              width: size,
              height: size,
              ...shapeStyle,
              background: `linear-gradient(155deg, ${primary} 0%, ${secondary} 100%)`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.22), inset 0 1px 0 rgba(255,255,255,0.28)',
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 24% 18%, rgba(255,255,255,0.26) 0%, transparent 56%)',
              }}
            />
            <GlyphIcon
              name={glyph}
              size={glyphSize}
              strokeWidth={1.95}
              className="relative z-10 text-white"
            />
          </div>
        );
    }
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {renderInner()}
      {showBadge && app.badgeCount && app.badgeCount > 0 && (
        <span
          className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold font-mono-nums flex items-center justify-center border-2 border-white/90 dark:border-slate-900 shadow-sm pointer-events-none"
          aria-label={`${app.badgeCount} notifications`}
        >
          {app.badgeCount > 9 ? '9+' : app.badgeCount}
        </span>
      )}
    </div>
  );
}
