import { useEffect, useRef, useState } from 'react';
import { MoreVertical, Bug, Trash2, RotateCcw } from 'lucide-react';

interface Props {
  onDebugClick: () => void;
  onClearClick: () => void;
  onResetAllClick: () => void;
  trackCount: number;
}

export function MoreMenu({ onDebugClick, onClearClick, onResetAllClick, trackCount }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className="relative md:hidden" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-border bg-base-card text-neutral-400 transition-all hover:border-base-border-light hover:text-neutral-200"
        aria-label="More actions"
      >
        <MoreVertical size={18} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-44 overflow-hidden rounded-xl border border-base-border bg-base-card p-1.5 shadow-2xl animate-fade-in">
          <MenuItem icon={<Bug size={15} />} label="Debug NML" onClick={() => { onDebugClick(); setOpen(false); }} />
          {trackCount > 0 && (
            <MenuItem icon={<Trash2 size={15} />} label="Clear" onClick={() => { onClearClick(); setOpen(false); }} />
          )}
          <MenuItem icon={<RotateCcw size={15} />} label="Reset All Data" danger onClick={() => { onResetAllClick(); setOpen(false); }} />
        </div>
      )}
    </div>
  );
}

function MenuItem({
  icon, label, onClick, danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
        danger
          ? 'text-neutral-400 hover:bg-peak/10 hover:text-peak'
          : 'text-neutral-300 hover:bg-base-card-hover hover:text-neutral-100'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
