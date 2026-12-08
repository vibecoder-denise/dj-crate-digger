import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';

export function InstallPrompt() {
  const { canInstall, install } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(false);

  if (!canInstall || dismissed) return null;

  return (
    <div className="fixed bottom-20 left-3 right-3 z-40 flex items-center gap-3 rounded-xl border border-base-border bg-base-card p-3 shadow-2xl animate-fade-in md:bottom-4 md:left-auto md:right-4 md:w-80">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary-soft">
        <Download size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-neutral-100">Install Crate Digger</div>
        <div className="text-xs text-neutral-400">Open it full screen from your home screen.</div>
      </div>
      <button
        onClick={install}
        className="min-h-[36px] shrink-0 rounded-lg bg-primary px-3 text-xs font-semibold text-base-bg transition-opacity hover:opacity-90"
      >
        Install
      </button>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss install prompt"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-base-card-hover hover:text-neutral-100"
      >
        <X size={16} />
      </button>
    </div>
  );
}
