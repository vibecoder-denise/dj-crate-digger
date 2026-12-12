import { useDraggable } from '@dnd-kit/core';
import { useLibraryContext } from '@/hooks/LibraryContext';
import { CamelotBadge } from '@/components/CamelotBadge';
import { BpmBar } from '@/components/BpmBar';
import { EnergyBar } from '@/components/EnergyBar';
import { StarRating } from '@/components/StarRating';
import { getCompatibleKeys } from '@/lib/camelot';
import { Play, Trash2, GripVertical } from 'lucide-react';
import type { ColumnWidths } from '@/hooks/useResizableColumns';
import type { Track } from '@/types';

interface Props {
  track: Track;
  highlightKey?: string | null;
  widths?: ColumnWidths;
}

function tdStyle(width: number | undefined): React.CSSProperties {
  if (!width) return {};
  return { width, minWidth: width };
}

export function TrackRow({ track, highlightKey, widths }: Props) {
  const { updateTrack, deleteTrack } = useLibraryContext();

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `lib-${track.id}`,
    data: { source: 'library', track },
  });

  const isCompatible =
    !!highlightKey && !!track.keyCamelot && getCompatibleKeys(highlightKey).includes(track.keyCamelot);

  const rowStyle: React.CSSProperties = isCompatible
    ? { boxShadow: 'inset 3px 0 0 #10b981, 0 0 12px rgba(16,185,129,0.15)', backgroundColor: 'rgba(16,185,129,0.04)' }
    : {};

  return (
    <tr
      ref={setNodeRef}
      style={{ ...rowStyle, opacity: isDragging ? 0.4 : 1, cursor: 'grab' }}
      className="group border-b border-base-border transition-colors hover:bg-base-card-hover hover:border-violet-500/40"
      {...attributes}
      {...listeners}
    >
      <td className="px-3 py-2.5">
        <div className="flex items-center gap-2">
          <GripVertical size={14} className="text-neutral-600 opacity-0 transition-opacity group-hover:opacity-100" />
          <button className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary/15 text-secondary transition-colors hover:bg-secondary/30">
            <Play size={11} className="ml-0.5 fill-secondary" />
          </button>
        </div>
      </td>
      <td className="px-3 py-2.5 min-w-0" style={tdStyle(widths?.title)} title={track.title}>
        <div className="w-full overflow-hidden truncate text-sm font-medium text-neutral-100">{track.title}</div>
      </td>
      <td className="px-3 py-2.5 min-w-0" style={tdStyle(widths?.artist)} title={track.artist}>
        <div className="w-full overflow-hidden truncate text-sm text-neutral-400">{track.artist}</div>
      </td>
      <td className="px-3 py-2.5" style={tdStyle(widths?.bpm)}><BpmBar bpm={track.bpm} /></td>
      <td className="px-3 py-2.5" style={tdStyle(widths?.key)}><CamelotBadge keyCamelot={track.keyCamelot} size="sm" glow={!!isCompatible} /></td>
      <td className="px-3 py-2.5 min-w-0" style={tdStyle(widths?.genre)} title={track.genre ?? ''}><span className="block w-full overflow-hidden truncate text-xs text-neutral-400">{track.genre ?? '—'}</span></td>
      <td className="px-3 py-2.5" style={tdStyle(widths?.energy)}><EnergyBar energy={track.energy} /></td>
      <td className="px-3 py-2.5" style={tdStyle(widths?.rating)} onClick={(e) => e.stopPropagation()}>
        <StarRating rating={track.rating} onChange={(r) => updateTrack(track.id, { rating: r })} />
      </td>
      <td className="px-3 py-2.5 text-right" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => deleteTrack(track.id)} className="text-neutral-600 opacity-0 transition-all hover:text-peak group-hover:opacity-100">
          <Trash2 size={14} />
        </button>
      </td>
    </tr>
  );
}
