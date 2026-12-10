import React from 'react';
import { CheckCircle2, Download, Plus, Share, Smartphone } from 'lucide-react';
import { usePWAInstall } from '@/src/hooks/usePWAInstall';

export const InstallPage: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-10">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#1C1A17] text-[#B88B58] flex items-center justify-center mx-auto border border-[#9A7448]/40">
            <Smartphone className="w-8 h-8" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1A17]">
            Install the Sahacarah Interior App
          </h1>
          <p className="text-sm sm:text-base text-[#5B534B] max-w-xl mx-auto leading-relaxed">
            Get one-tap access to our before-and-after galleries, interior cost
            calculator, product pricing, and your client dashboard directly from
            your phone or desktop home screen.
          </p>
        </div>

        {isInstalled ? (
          <div className="bg-white border border-[#2B5A3A]/40 rounded-xl p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#2B5A3A] mx-auto" />
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              App Already Installed
            </h2>
            <p className="text-sm text-[#5B534B]">
              You are viewing Sahacarah Interior in standalone app mode.
            </p>
          </div>
        ) : isInstallable ? (
          <div className="bg-white border border-[#9A7448] rounded-xl p-8 text-center space-y-4">
            <button
              type="button"
              onClick={install}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-base font-medium hover:bg-[#2B2723] transition-colors"
            >
              <Download className="w-5 h-5 text-[#B88B58]" />
              Install Sahacarah App Now
            </button>
            <p className="text-xs text-[#787067]">
              Lightweight Progressive Web App · No app store download required
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#F2EDE4] text-[#9A7448] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                  Android (Chrome)
                </h2>
              </div>
              <ol className="space-y-2.5 text-sm text-[#5B534B]">
                <li>
                  1. Open the browser menu (<strong>⋮</strong>) at the top right
                  of Chrome.
                </li>
                <li>
                  2. Tap <strong>Install app</strong> or{' '}
                  <strong>Add to Home screen</strong>.
                </li>
                <li>
                  3. Confirm by tapping <strong>Install</strong>.
                </li>
              </ol>
            </div>

            <div
              className={`bg-white border rounded-xl p-6 space-y-4 ${
                isIOS ? 'border-[#9A7448]' : 'border-[#E5DEC9]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#F2EDE4] text-[#9A7448] flex items-center justify-center">
                  <Share className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                  iPhone &amp; iPad (Safari)
                </h2>
              </div>
              <ol className="space-y-2.5 text-sm text-[#5B534B]">
                <li className="flex items-center gap-1.5 flex-wrap">
                  1. Tap the <strong>Share</strong> icon{' '}
                  <Share className="w-4 h-4 inline text-[#9A7448]" /> in Safari.
                </li>
                <li className="flex items-center gap-1.5 flex-wrap">
                  2. Scroll down and select <strong>Add to Home Screen</strong>{' '}
                  <Plus className="w-4 h-4 inline text-[#9A7448]" />.
                </li>
                <li>
                  3. Tap <strong>Add</strong> in the top right corner.
                </li>
              </ol>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-[#E5DEC9] text-center">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
              Fast Launch
            </h3>
            <p className="text-xs text-[#5B534B] mt-1">
              Opens directly from your home screen in standalone view.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
              Offline Caching
            </h3>
            <p className="text-xs text-[#5B534B] mt-1">
              Core assets and project photography stay accessible offline.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
              Minimal Footprint
            </h3>
            <p className="text-xs text-[#5B534B] mt-1">
              Installs instantly without app-store bloat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
