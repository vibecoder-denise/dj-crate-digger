import { useCallback, useMemo, useState } from 'react';
import { sortTracks, toggleSort } from '@/lib/sortUtils';
import { loadSort, saveSort } from '@/lib/storage';
import type { SortColumn, SortState } from '@/types/sort';
import type { Track } from '@/types';

export function useSorting(tracks: Track[]) {
  const [sort, setSort] = useState<SortState>(() => loadSort());

  const sorted = useMemo(() => sortTracks(tracks, sort), [tracks, sort]);

  const handleSort = useCallback((column: SortColumn, shiftKey: boolean) => {
    setSort((prev) => {
      const next = toggleSort(prev, column, shiftKey);
      saveSort(next);
      return next;
    });
  }, []);

  const resetSort = useCallback(() => {
    setSort([]);
    saveSort([]);
  }, []);

  return { sort, sorted, handleSort, resetSort };
}
