import { useLibrary } from '@/hooks/useLibrary';
import { useResizableSidebar } from '@/hooks/useResizableSidebar';
import { FilterPanel } from '@/components/FilterPanel';
import { FiltersDrawer } from '@/components/FiltersDrawer';
import { TrackTable } from '@/components/TrackTable';
import { VerticalResizeHandle } from '@/components/VerticalResizeHandle';

interface Props {
  showMobileFilters: boolean;
  onCloseMobileFilters: () => void;
}

export function LibraryPage({ showMobileFilters, onCloseMobileFilters }: Props) {
  const { tracks, sorted, genres, filters, sort, setFilters, handleSort, resetSort } = useLibrary();
  const { size, isDragging, handleMouseDown } = useResizableSidebar({
    defaultWidth: 288, minWidth: 200, maxWidth: 500,
  });

  const emptyMessage =
    tracks.length === 0
      ? 'Your library is empty. Import an NML file or load the demo library to get started.'
      : 'No tracks match your filters. Try resetting them.';

  return (
    <>
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="hidden shrink-0 overflow-hidden md:block" style={{ width: size }}>
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            resultCount={sorted.length}
            genres={genres}
            sort={sort}
            onResetSort={resetSort}
          />
        </div>
        <div className="hidden md:block">
          <VerticalResizeHandle isDragging={isDragging} size={size} onMouseDown={handleMouseDown} />
        </div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <TrackTable
            tracks={sorted}
            sortable
            sort={sort}
            onSort={handleSort}
            emptyMessage={emptyMessage}
          />
        </div>
      </div>

      {showMobileFilters && (
        <FiltersDrawer
          filters={filters}
          onFiltersChange={setFilters}
          resultCount={sorted.length}
          genres={genres}
          sort={sort}
          onResetSort={resetSort}
          onClose={onCloseMobileFilters}
        />
      )}
    </>
  );
}
