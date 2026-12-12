import { CamelotBadge } from '@/components/CamelotBadge';
import { BpmBar } from '@/components/BpmBar';
import { AlertTriangle, Trash2, Zap } from 'lucide-react';
import type { Track } from '@/types';

interface Props {
  track: Track;
  accent: string;
  bpmWarn: boolean;
  onRemove: () => void;
}

export function SetTrackCard({ track, accent, bpmWarn, onRemove }: Props) {
  return (
    <div
      className="group flex items-center gap-2 rounded-lg border bg-base-card p-2 transition-all hover:border-base-border-light"
      style={{ borderLeft: `3px solid ${accent}` }}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-xs font-medium text-neutral-100">{track.title}</span>
        <span className="truncate text-[10px] text-neutral-500">{track.artist}</span>
        <div className="flex items-center gap-2">
          <BpmBar bpm={track.bpm} showValue />
          <CamelotBadge keyCamelot={track.keyCamelot} size="sm" />
          {track.energy !== null && (
            <span className="flex items-center gap-0.5 text-[10px] text-neutral-500">
              <Zap size={9} className="text-primary" />
              {track.energy}
            </span>
          )}
        </div>
      </div>
      {bpmWarn && (
        <span title="BPM differs >5% from previous track">
          <AlertTriangle size={14} className="text-peak" />
        </span>
      )}
      <button
        onClick={onRemove}
        className="flex h-8 w-8 shrink-0 items-center justify-center text-neutral-600 transition-all hover:text-peak md:opacity-0 md:group-hover:opacity-100"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
}
