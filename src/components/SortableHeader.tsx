import { SortIndicator } from '@/components/SortIndicator';
import { ColumnResizeHandle } from '@/components/ColumnResizeHandle';
import type { SortColumn, SortState } from '@/types/sort';

interface Props {
  label: string;
  column: SortColumn;
  width: number;
  sort: SortState | undefined;
  onSort: ((column: SortColumn, shiftKey: boolean) => void) | undefined;
  onResizeStart: (e: React.MouseEvent) => void;
  onAutoFit?: (e: React.MouseEvent) => void;
  isDragging?: boolean;
}

export function SortableHeader({
  label, column, width, sort, onSort, onResizeStart, onAutoFit, isDragging = false,
}: Props) {
  const entry = sort?.find((s) => s.column === column);
  const isActive = !!entry;
  const rank = isActive ? sort!.findIndex((s) => s.column === column) + 1 : undefined;

  return (
    <th
      className="relative px-3 py-2.5 select-none"
      onClick={(e) => onSort?.(column, e.shiftKey)}
      style={{ width, minWidth: width }}
    >
      <span
        className={`inline-flex items-center gap-1 transition-colors ${
          isActive ? 'text-primary' : onSort ? 'hover:text-neutral-300 cursor-pointer' : ''
        }`}
      >
        {label}
        {isActive && <SortIndicator direction={entry!.direction} rank={rank} />}
      </span>
      <ColumnResizeHandle isDragging={isDragging} onMouseDown={onResizeStart} onDoubleClick={onAutoFit} widthLabel={width} />
    </th>
  );
}
