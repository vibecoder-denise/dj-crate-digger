import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import type { SetZone, Track, ZoneId } from '@/types';
import { ZONE_ACCENTS } from '@/lib/zoneAccents';

interface Props {
  track: Track;
  zones: SetZone[];
  onSelect: (zoneId: ZoneId) => void;
  onClose: () => void;
}

export function TrackZoneMenu({ track, zones, onSelect, onClose }: Props) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end md:hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative flex max-h-[80vh] w-full flex-col rounded-t-2xl border-t border-base-border bg-base-card shadow-2xl animate-slide-up">
        <div className="flex items-start justify-between gap-3 border-b border-base-border p-4">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Add to set</div>
            <div className="truncate text-sm font-semibold text-neutral-100">{track.title}</div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-base-card-hover hover:text-neutral-100"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-2">
          {zones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => onSelect(zone.id)}
              className="flex min-h-[44px] items-center gap-3 rounded-xl border border-base-border bg-base-bg px-4 py-2.5 text-left text-sm font-medium text-neutral-200 transition-colors active:bg-base-card-hover"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: ZONE_ACCENTS[zone.id], boxShadow: `0 0 8px ${ZONE_ACCENTS[zone.id]}` }}
              />
              <span className="flex-1">{zone.name}</span>
              <span className="font-mono text-[11px] text-neutral-500">{zone.tracks.length}</span>
            </button>
          ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
