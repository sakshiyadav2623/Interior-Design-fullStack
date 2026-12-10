import React, { useState } from 'react';
import { Download, Smartphone, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '@/src/hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'card' }> = ({
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={
          variant === 'card'
            ? 'inline-flex items-center gap-2.5 bg-[#1C1A17] text-[#FAF8F4] px-6 py-3 rounded-md text-sm font-medium hover:bg-[#2B2723] transition-colors whitespace-nowrap shrink-0'
            : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E5DEC9] text-xs font-medium text-[#1C1A17] hover:bg-[#F2EDE4] transition-colors whitespace-nowrap shrink-0'
        }
      >
        <Download className="w-4 h-4 text-[#9A7448]" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E5DEC9] text-xs font-medium text-[#1C1A17] hover:bg-[#F2EDE4] transition-colors whitespace-nowrap shrink-0"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#9A7448]" />
          Install on iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-xl bg-[#FAF8F4] border border-[#E5DEC9] p-6">
              <h3 className="font-display text-2xl text-[#1C1A17] font-semibold">
                Install on iPhone or iPad
              </h3>
              <p className="mt-3 text-sm text-[#5B534B] leading-relaxed">
                1. Tap the <strong>Share</strong> button in the Safari toolbar.
                <br />
                2. Scroll down and select <strong>Add to Home Screen</strong>.
                <br />
                3. Tap <strong>Add</strong> in the upper right corner.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-md bg-[#1C1A17] py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#2B2723] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-md bg-[#1C1A17] border border-[#9A7448] px-3.5 py-2 text-xs font-medium text-[#FAF8F4]"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#B88B58]" />
      <span>Offline Mode — Viewing cached content</span>
    </div>
  );
};
