import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from './usePWAInstall';

export function PWAInstallButton({
  compact = false,
  className = '',
}: {
  compact?: boolean;
  className?: string;
}) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#3e7e8b] hover:bg-[#356d79] text-white font-medium transition-colors ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs'
        } ${className}`}
      >
        <Download size={13} />
        Install App
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/8 hover:bg-white/12 text-slate-100 font-medium transition-colors ${
          compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
        } ${className}`}
      >
        <Smartphone size={13} />
        {isIOS ? 'Install on iOS' : 'Get on Phone'}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl aura-surface bg-[#0f1218] p-5 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="font-display text-base font-semibold">
                  Install on Infinix GT 10 Pro
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Instant standalone 120Hz install or native Android APK build
                </p>
              </div>
              <button
                type="button"
                aria-label="Close install guide"
                onClick={() => setShowGuide(false)}
                className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-slate-300"
              >
                <X size={14} />
              </button>
            </div>

            {isIOS ? (
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                1. Tap the <strong>Share</strong> icon in Safari.
                <br />
                2. Select <strong>Add to Home Screen</strong>.
                <br />
                3. Launch <strong>Vela</strong> fullscreen.
              </p>
            ) : (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed mb-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                  <p className="font-semibold text-white mb-1">
                    Option 1 — Instant Install (PWA, no PC needed)
                  </p>
                  <p>
                    Open this app URL in Chrome on your Infinix GT 10 Pro, tap{' '}
                    <strong>⋮ Menu → Add to Home screen / Install app</strong>.
                    It runs fullscreen offline at 120Hz.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                  <p className="font-semibold text-white mb-1">
                    Option 2 — Compile Native Android APK
                  </p>
                  <p>
                    This cloud workspace does not include the Android SDK/Gradle
                    toolchain to compile a binary APK directly. Export the
                    project and run{' '}
                    <code className="text-[#b0935a]">
                      bash android-build/build-apk.sh
                    </code>{' '}
                    on a PC with Android Studio/JDK 17 (or GitHub Actions) to
                    produce the installable{' '}
                    <code className="text-[#b0935a]">app-debug.apk</code>.
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 rounded-xl bg-white text-[#090b0e] text-xs font-semibold"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
