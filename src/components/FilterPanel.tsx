import { SearchFilter } from '@/components/SearchFilter';
import { RangeSlider } from '@/components/RangeSlider';
import { KeyMultiSelect } from '@/components/KeyMultiSelect';
import { GenreMultiSelect } from '@/components/GenreMultiSelect';
import { RatingFilter } from '@/components/RatingFilter';
import { RotateCcw, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { CamelotWheel } from '@/components/CamelotWheel';
import { DEFAULT_FILTERS, type FilterState, type SortState } from '@/types/sort';

interface Props {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  resultCount: number;
  genres: string[];
  sort: SortState;
  onResetSort: () => void;
  currentKey?: string | null;
}

export function FilterPanel({
  filters, onChange, resultCount, genres, sort, onResetSort, currentKey = null,
}: Props) {
  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    onChange({ ...filters, [key]: value });

  const toggleKey = (k: string) =>
    update('keys', filters.keys.includes(k) ? filters.keys.filter((x) => x !== k) : [...filters.keys, k]);

  const toggleGenre = (g: string) =>
    update('genres', filters.genres.includes(g) ? filters.genres.filter((x) => x !== g) : [...filters.genres, g]);

  const hasActiveFilters = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);
  const hasActiveSort = sort.length > 0;

  return (
    <aside className="dj-scroll flex h-full flex-col gap-5 overflow-y-auto border-r border-base-border bg-base-card/50 p-4 md:border-r-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-neutral-200">
          <SlidersHorizontal size={16} className="text-primary" />
          Filters
        </div>
        <div className="flex items-center gap-3">
          {hasActiveSort && (
            <button onClick={onResetSort} className="flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors hover:text-primary">
              <ArrowUpDown size={12} />
              Reset sort
            </button>
          )}
          {hasActiveFilters && (
            <button onClick={() => onChange(DEFAULT_FILTERS)} className="flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors hover:text-primary">
              <RotateCcw size={12} />
              Reset
            </button>
          )}
        </div>
      </div>

      <SearchFilter value={filters.search} onChange={(v) => update('search', v)} />
      <RangeSlider min={60} max={200} valueMin={filters.bpmMin} valueMax={filters.bpmMax} label="BPM Range" onMinChange={(v) => update('bpmMin', v)} onMaxChange={(v) => update('bpmMax', v)} />
      <KeyMultiSelect selected={filters.keys} onToggle={toggleKey} />
      <GenreMultiSelect genres={genres} selected={filters.genres} onToggle={toggleGenre} />
      <RangeSlider min={1} max={10} valueMin={filters.energyMin} valueMax={filters.energyMax} label="Energy" onMinChange={(v) => update('energyMin', v)} onMaxChange={(v) => update('energyMax', v)} />
      <RatingFilter value={filters.minRating} onChange={(r) => update('minRating', r)} />

      <div className="rounded-lg border border-base-border bg-base-bg/50 px-3 py-2 text-center">
        <span className="font-mono text-lg font-bold text-primary">{resultCount}</span>
        <span className="ml-1 text-xs text-neutral-500">{resultCount === 1 ? 'track' : 'tracks'}</span>
      </div>

      <div className="mt-auto hidden flex-col items-center gap-2 rounded-lg border border-base-border bg-base-bg/50 p-3 md:flex">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Camelot Wheel</span>
        <CamelotWheel currentKey={currentKey} />
      </div>
    </aside>
  );
}
