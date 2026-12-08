import { CamelotBadge } from '@/components/CamelotBadge';
import { BpmBar } from '@/components/BpmBar';
import { Zap } from 'lucide-react';
import type { Track } from '@/types';

interface Props {
  track: Track;
}

export function DragOverlayCard({ track }: Props) {
  return (
    <div className="pointer-events-none rounded-lg border border-primary/40 bg-base-card px-3 py-2 shadow-2xl" style={{ width: 200 }}>
      <div className="truncate text-xs font-medium text-neutral-100">{track.title}</div>
      <div className="truncate text-[10px] text-neutral-500">{track.artist}</div>
      <div className="mt-1 flex items-center gap-2">
        <BpmBar bpm={track.bpm} />
        <CamelotBadge keyCamelot={track.keyCamelot} size="sm" />
        {track.energy !== null && (
          <span className="flex items-center gap-0.5 text-[10px] text-neutral-500">
            <Zap size={9} className="text-primary" />
            {track.energy}
          </span>
        )}
      </div>
    </div>
  );
}
