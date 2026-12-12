import { useCallback, useEffect, useRef, useState } from 'react';
import { loadFromStorage, saveToStorage } from '@/lib/storage';
import { COLUMN_CONFIGS } from '@/lib/columnConfigs';
import type { SortColumn } from '@/types/sort';

export interface ColumnWidths {
  [key: string]: number;
}

const STORAGE_KEY = 'dj_crate_column_widths';

const DEFAULTS: ColumnWidths = COLUMN_CONFIGS.reduce((acc, c) => {
  acc[c.id] = c.defaultWidth;
  return acc;
}, {} as ColumnWidths);

const CFG = (id: SortColumn) => COLUMN_CONFIGS.find((c) => c.id === id)!;

export function useResizableColumns() {
  const [widths, setWidths] = useState<ColumnWidths>(() => ({
    ...DEFAULTS,
    ...loadFromStorage<ColumnWidths>(STORAGE_KEY, {}),
  }));
  const [draggingColumn, setDraggingColumn] = useState<SortColumn | null>(null);
  const dragRef = useRef<{ column: SortColumn; startX: number; startWidth: number } | null>(null);

  useEffect(() => { saveToStorage(STORAGE_KEY, widths); }, [widths]);

  const getHandleProps = useCallback((column: SortColumn) => ({
    onMouseDown: (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current = { column, startX: e.clientX, startWidth: widths[column] ?? DEFAULTS[column] };
      setDraggingColumn(column);
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
      const onMove = (ev: MouseEvent) => {
        const d = dragRef.current;
        if (!d) return;
        const cfg = CFG(d.column);
        const delta = ev.clientX - d.startX;
        setWidths((p) => ({ ...p, [d.column]: Math.max(cfg.minWidth, Math.min(cfg.maxWidth, d.startWidth + delta)) }));
      };
      const onUp = () => {
        dragRef.current = null;
        setDraggingColumn(null);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
  }), [widths]);

  return { widths, getHandleProps, draggingColumn };
}
