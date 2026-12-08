import { X } from 'lucide-react';
import { FilterPanel } from '@/components/FilterPanel';
import type { FilterState, SortState } from '@/types/sort';

interface Props {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  resultCount: number;
  genres: string[];
  sort: SortState;
  onResetSort: () => void;
  currentKey?: string | null;
  onClose: () => void;
}

export function FiltersDrawer({
  filters,
  onFiltersChange,
  resultCount,
  genres,
  sort,
  onResetSort,
  currentKey,
  onClose,
}: Props) {
  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="absolute bottom-0 left-0 top-0 flex w-[85vw] max-w-sm flex-col bg-base-bg shadow-2xl animate-slide-in-left">
        <div className="flex items-center justify-between border-b border-base-border px-4 py-3">
          <h2 className="text-base font-bold text-neutral-100">Filters</h2>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-base-card-hover hover:text-neutral-100"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <FilterPanel
            filters={filters}
            onChange={onFiltersChange}
            resultCount={resultCount}
            genres={genres}
            sort={sort}
            onResetSort={onResetSort}
            currentKey={currentKey}
          />
        </div>
      </div>
    </div>
  );
}
