import { useDraggable } from '@dnd-kit/core';
import { useState } from 'react';
import { useLibraryContext } from '@/hooks/LibraryContext';
import { useSwipeGesture, SWIPE_THRESHOLD } from '@/hooks/useSwipeGesture';
import { CamelotBadge } from '@/components/CamelotBadge';
import { BpmBar } from '@/components/BpmBar';
import { EnergyBar } from '@/components/EnergyBar';
import { StarRating } from '@/components/StarRating';
import { TrackZoneMenu } from '@/components/TrackZoneMenu';
import { getCompatibleKeys } from '@/lib/camelot';
import { GripVertical, Trash2 } from 'lucide-react';
import type { Track, ZoneId } from '@/types';

interface Props {
  track: Track;
  highlightKey?: string | null;
}

export function MobileTrackCard({ track, highlightKey }: Props) {
  const { updateTrack, deleteTrack, set, addToZone } = useLibraryContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `lib-${track.id}`,
    data: { source: 'library', track },
  });

  const isCompatible =
    !!highlightKey &&
    !!track.keyCamelot &&
    getCompatibleKeys(highlightKey).includes(track.keyCamelot);

  const zoneName = (zoneId: ZoneId) => set.find((z) => z.id === zoneId)?.name ?? zoneId;

  const quickAdd = (zoneId: ZoneId) => {
    addToZone(zoneId, track);
    setFlash(zoneName(zoneId));
    window.setTimeout(() => setFlash(null), 1200);
  };

  const swipe = useSwipeGesture({
    onSwipeRight: () => quickAdd('intro'),
    onSwipeLeft: () => quickAdd('peak'),
    onLongPress: () => setMenuOpen(true),
  });

  const introOpacity = swipe.offset > 0 ? Math.min(1, swipe.offset / SWIPE_THRESHOLD) : 0;
  const peakOpacity = swipe.offset < 0 ? Math.min(1, -swipe.offset / SWIPE_THRESHOLD) : 0;

  return (
    <div className="relative overflow-hidden rounded-xl">
      <div
        className="absolute inset-0 flex items-center gap-2 bg-emerald-500/25 px-4 text-sm font-semibold text-emerald-200"
        style={{ opacity: introOpacity }}
      >
        {zoneName('intro')}
      </div>
      <div
        className="absolute inset-0 flex items-center justify-end gap-2 bg-rose-500/25 px-4 text-sm font-semibold text-rose-200"
        style={{ opacity: peakOpacity }}
      >
        {zoneName('peak')}
      </div>

      <div
        ref={setNodeRef}
        onTouchStart={swipe.onTouchStart}
        onTouchMove={swipe.onTouchMove}
        onTouchEnd={swipe.onTouchEnd}
        onTouchCancel={swipe.onTouchCancel}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          opacity: isDragging ? 0.4 : 1,
          transform: `translateX(${swipe.offset}px)`,
          transition: swipe.offset === 0 ? 'transform 200ms ease-out' : 'none',
          boxShadow: isCompatible ? 'inset 3px 0 0 #10b981' : undefined,
          backgroundColor: isCompatible ? 'rgba(16,185,129,0.04)' : undefined,
        }}
        className="relative touch-pan-y select-none rounded-xl border border-base-border bg-base-card p-3"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <button
              {...attributes}
              {...listeners}
              aria-label="Drag track"
              className="flex h-11 w-7 shrink-0 touch-none items-center justify-center text-neutral-600"
            >
              <GripVertical size={16} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-neutral-100">{track.title}</div>
              <div className="truncate text-xs text-neutral-400">{track.artist}</div>
            </div>
          </div>
          <CamelotBadge keyCamelot={track.keyCamelot} size="sm" glow={isCompatible} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <BpmBar bpm={track.bpm} />
          {track.genre && <span className="text-xs text-neutral-400">{track.genre}</span>}
          <EnergyBar energy={track.energy} />
          <StarRating rating={track.rating} onChange={(r) => updateTrack(track.id, { rating: r })} />
          <button
            onClick={() => deleteTrack(track.id)}
            aria-label="Delete track"
            className="ml-auto flex h-11 w-11 items-center justify-center text-neutral-600 transition-colors hover:text-peak"
          >
            <Trash2 size={15} />
          </button>
        </div>
        {flash && (
          <div className="mt-2 text-right text-[11px] font-medium text-emerald-400 animate-fade-in">
            Added to {flash}
          </div>
        )}
      </div>

      {menuOpen && (
        <TrackZoneMenu
          track={track}
          zones={set}
          onSelect={(zoneId) => { quickAdd(zoneId); setMenuOpen(false); }}
          onClose={() => setMenuOpen(false)}
        />
      )}
    </div>
  );
}
