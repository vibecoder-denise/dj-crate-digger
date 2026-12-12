import { SortableHeader } from '@/components/SortableHeader';
import { ColumnResizeHandle } from '@/components/ColumnResizeHandle';
import { TrackRow } from '@/components/TrackRow';
import { MobileTrackCard } from '@/components/MobileTrackCard';
import { useResizableColumns } from '@/hooks/useResizableColumns';
import { useIsMobile } from '@/hooks/useIsMobile';
import { Play } from 'lucide-react';
import type { SortColumn, SortState } from '@/types/sort';
import type { Track } from '@/types';

const COLUMNS: { id: SortColumn; label: string }[] = [
  { id: 'title', label: 'Title' },
  { id: 'artist', label: 'Artist' },
  { id: 'bpm', label: 'BPM' },
  { id: 'key', label: 'Key' },
  { id: 'genre', label: 'Genre' },
  { id: 'energy', label: 'Energy' },
  { id: 'rating', label: 'Rating' },
];

interface Props {
  tracks: Track[];
  highlightKey?: string | null;
  emptyMessage?: string;
  sort?: SortState;
  onSort?: (column: SortColumn, shiftKey: boolean) => void;
  sortable?: boolean;
}

export function TrackTable({
  tracks, highlightKey, emptyMessage, sort, onSort, sortable = false,
}: Props) {
  const { widths, getHandleProps, draggingColumn } = useResizableColumns();
  const isMobile = useIsMobile();

  if (tracks.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center md:p-12">
        <div className="rounded-full border border-base-border bg-base-card p-4">
          <Play size={24} className="text-neutral-600" />
        </div>
        <p className="text-sm text-neutral-500">{emptyMessage ?? 'No tracks match your filters.'}</p>
      </div>
    );
  }

  if (isMobile) {
    return (
      <div className="dj-scroll h-full space-y-2 overflow-y-auto p-3">
        {tracks.map((track) => (
          <MobileTrackCard key={track.id} track={track} highlightKey={highlightKey} />
        ))}
      </div>
    );
  }

  const totalMinWidth = 64 + 40 + COLUMNS.reduce((sum, c) => sum + (widths[c.id] ?? 100), 0);

  return (
    <div className="h-full overflow-auto dj-scroll">
      <table className="border-collapse table-fixed" style={{ width: Math.max(totalMinWidth, 800) }}>
        <thead className="sticky top-0 z-10 bg-[#13131a] shadow-sm">
          <tr className="border-b border-base-border text-left text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
            <th className="px-3 py-2.5" style={{ width: 64, minWidth: 64 }}></th>
            {COLUMNS.map((col) =>
              sortable ? (
                <SortableHeader
                  key={col.id}
                  label={col.label}
                  column={col.id}
                  width={widths[col.id]}
                  sort={sort}
                  onSort={onSort}
                  onResizeStart={getHandleProps(col.id).onMouseDown}
                  isDragging={draggingColumn === col.id}
                />
              ) : (
                <th
                  key={col.id}
                  className="relative px-3 py-2.5"
                  style={{ width: widths[col.id], minWidth: widths[col.id] }}
                >
                  {col.label}
                  <ColumnResizeHandle isDragging={draggingColumn === col.id} onMouseDown={getHandleProps(col.id).onMouseDown} widthLabel={widths[col.id]} />
                </th>
              ),
            )}
            <th className="px-3 py-2.5" style={{ width: 40, minWidth: 40 }}></th>
          </tr>
        </thead>
        <tbody>
          {tracks.map((track) => (
            <TrackRow key={track.id} track={track} highlightKey={highlightKey} widths={widths} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
