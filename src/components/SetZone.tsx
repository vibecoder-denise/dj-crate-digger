import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useResizableZone } from '@/hooks/useResizableZone';
import { useIsMobile } from '@/hooks/useIsMobile';
import { SetTrackCard } from '@/components/SetTrackCard';
import { HorizontalResizeHandle } from '@/components/HorizontalResizeHandle';
import { RecommendationPanel } from '@/components/RecommendationPanel';
import { ChevronDown } from 'lucide-react';
import type { SetZone as SetZoneType, ZoneId, Track } from '@/types';
import type { Recommendation } from '@/lib/recommender';

interface Props {
  zone: SetZoneType;
  accent: string;
  onRemove: (trackId: string) => void;
  getBpmWarning: (zoneId: ZoneId, index: number) => boolean;
  recommendations: Recommendation[];
  onAddRecommended: (trackId: string) => void;
  currentKey?: string | null;
}

export function SetZone({ zone, accent, onRemove, getBpmWarning, recommendations, onAddRecommended, currentKey }: Props) {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState(false);

  const { setNodeRef, isOver } = useDroppable({
    id: `zone-${zone.id}`,
    data: { zoneId: zone.id as ZoneId },
  });

  const { size, isDragging, handleMouseDown } = useResizableZone({
    zoneId: zone.id, defaultHeight: 280, minHeight: 150,
  });

  const lastTrack: Track | null = zone.tracks.length > 0 ? zone.tracks[zone.tracks.length - 1] : null;

  const borderStyle = {
    borderColor: isOver ? `${accent}aa` : '#26262f',
    boxShadow: isOver ? `0 0 24px ${accent}44, inset 0 0 24px ${accent}18` : 'none',
    backgroundColor: isOver ? `${accent}12` : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      className="flex shrink-0 flex-col overflow-hidden rounded-xl border bg-base-card/40 transition-all"
      style={isMobile ? borderStyle : { ...borderStyle, height: collapsed ? 'auto' : size }}
    >
      <div
        className="flex cursor-pointer items-center justify-between px-3 pt-3 md:cursor-default"
        onClick={() => isMobile && setCollapsed((v) => !v)}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }} />
          <h4 className="text-sm font-semibold" style={{ color: accent }}>{zone.name}</h4>
          <span className="rounded-full bg-base-border px-1.5 py-0.5 font-mono text-[10px] text-neutral-400">{zone.tracks.length}</span>
        </div>
        {isMobile && (
          <ChevronDown
            size={18}
            className="text-neutral-500 transition-transform"
            style={{ transform: collapsed ? 'rotate(-90deg)' : 'none' }}
          />
        )}
      </div>
      {!collapsed && (
        <>
          <div className="dj-scroll mb-3 flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-2">
            {zone.tracks.length === 0 ? (
              <div
                className="flex flex-1 items-center justify-center rounded-lg border border-dashed text-center text-xs transition-colors"
                style={{
                  borderColor: isOver ? `${accent}66` : undefined,
                  color: isOver ? accent : '#6b6b76',
                  backgroundColor: isOver ? `${accent}0a` : undefined,
                }}
              >
                {isOver ? 'Drop here' : 'Drop tracks here'}
              </div>
            ) : (
              zone.tracks.map((track, i) => (
                <SetTrackCard
                  key={track.id}
                  track={track}
                  accent={accent}
                  bpmWarn={getBpmWarning(zone.id, i)}
                  onRemove={() => onRemove(track.id)}
                />
              ))
            )}
            {lastTrack && recommendations.length > 0 && (
              <RecommendationPanel recommendations={recommendations} onAdd={onAddRecommended} currentKey={lastTrack?.keyCamelot ?? currentKey} />
            )}
          </div>
          {!isMobile && (
            <HorizontalResizeHandle isDragging={isDragging} size={size} onMouseDown={handleMouseDown} />
          )}
        </>
      )}
    </div>
  );
}
