import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import {
  DndContext, DragOverlay,
  type DragEndEvent, type DragStartEvent,
  PointerSensor, useSensor, useSensors,
  closestCorners, MeasuringStrategy,
} from '@dnd-kit/core';
import { useSetBuilder } from '@/hooks/useSetBuilder';
import { useLibrary } from '@/hooks/useLibrary';
import { useLibraryContext } from '@/hooks/LibraryContext';
import { useResizableSidebar } from '@/hooks/useResizableSidebar';
import { useIsMobile } from '@/hooks/useIsMobile';
import { FilterPanel } from '@/components/FilterPanel';
import { FiltersDrawer } from '@/components/FiltersDrawer';
import { TrackTable } from '@/components/TrackTable';
import { SetZone } from '@/components/SetZone';
import { SetToolbar } from '@/components/SetToolbar';
import { DragOverlayCard } from '@/components/DragOverlayCard';
import { VerticalResizeHandle } from '@/components/VerticalResizeHandle';
import { SaveSetDialog, LoadSetDialog } from '@/components/SetDialogs';
import { Toast } from '@/components/Toast';
import { CamelotBadge } from '@/components/CamelotBadge';
import { recommendNextTracks } from '@/lib/recommender';
import { exportSetToTxt, exportSetToCsv, downloadFile, copyToClipboard } from '@/lib/setExporter';
import { ZONE_ACCENTS } from '@/lib/zoneAccents';
import type { Track, ZoneId } from '@/types';

interface Props {
  showMobileFilters: boolean;
  onCloseMobileFilters: () => void;
}

export function SetBuilderPage({ showMobileFilters, onCloseMobileFilters }: Props) {
  const {
    set, savedSets, activeTrack, setActiveTrack,
    addToZone, removeFromZone, clearSet,
    loadSet, deleteSet,
    lastPlacedTrack, hasTracksInSet, getBpmWarning,
    showSaveDialog, setShowSaveDialog,
    showLoadDialog, setShowLoadDialog,
    setName, setSetName, handleSave,
  } = useSetBuilder();

  const { tracks: allTracks } = useLibraryContext();
  const isMobile = useIsMobile();
  const [toastMessage, setToastMessage] = useState('');

  const { sorted, genres, filters, sort, setFilters, resetSort } = useLibrary();
  const { size: filterWidth, isDragging: filterDragging, handleMouseDown: filterResize } = useResizableSidebar({
    defaultWidth: 280, minWidth: 220, maxWidth: 480, storageKey: 'crate_setbuilder_filter_width',
  });
  const { size: timelineWidth, isDragging: timelineDragging, handleMouseDown: timelineResize } = useResizableSidebar({
    defaultWidth: 350, minWidth: 280, maxWidth: 600, storageKey: 'crate_setbuilder_timeline_width', invert: true,
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const handleDragStart = (e: DragStartEvent) => {
    const data = e.active.data.current as { track?: Track } | undefined;
    if (data?.track) setActiveTrack(data.track);
  };

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveTrack(null);
    const overData = e.over?.data.current as { zoneId?: ZoneId } | undefined;
    const activeData = e.active.data.current as { track?: Track } | undefined;
    if (overData?.zoneId && activeData?.track) {
      addToZone(overData.zoneId, activeData.track);
    }
  };

  const lastKey = lastPlacedTrack?.keyCamelot ?? null;
  const filteredCount = sorted.length;

  const allZoneTrackIds = useMemo(
    () => set.flatMap((z) => z.tracks.map((t) => t.id)),
    [set],
  );

  const recommendationsByZone = useMemo(() => {
    const map: Record<ZoneId, ReturnType<typeof recommendNextTracks>> = {
      intro: [], build: [], peak: [], outro: [],
    };
    for (const zone of set) {
      if (zone.tracks.length === 0) continue;
      const last = zone.tracks[zone.tracks.length - 1];
      map[zone.id] = recommendNextTracks(last, allTracks, zone.id, allZoneTrackIds);
    }
    return map;
  }, [set, allTracks, allZoneTrackIds]);

  const zones = useMemo(() => set.map((zone) => (
    <SetZone
      key={zone.id}
      zone={zone}
      accent={ZONE_ACCENTS[zone.id]}
      onRemove={(trackId) => removeFromZone(zone.id, trackId)}
      getBpmWarning={getBpmWarning}
      recommendations={recommendationsByZone[zone.id]}
      onAddRecommended={(trackId) => {
        const track = allTracks.find((t) => t.id === trackId);
        if (track) addToZone(zone.id, track);
      }}
    />
  )), [set, removeFromZone, getBpmWarning, recommendationsByZone, allTracks, addToZone]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      measuring={{ droppable: { strategy: MeasuringStrategy.WhileDragging } }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTrack(null)}
    >
      <div className="flex h-full overflow-hidden">
        {/* Left: Filters */}
        <div className="hidden shrink-0 overflow-hidden border-r border-base-border md:block" style={{ width: filterWidth }}>
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            resultCount={filteredCount}
            genres={genres}
            sort={sort}
            onResetSort={resetSort}
            currentKey={lastKey}
          />
        </div>
        <div className="hidden md:block">
          <VerticalResizeHandle isDragging={filterDragging} size={filterWidth} onMouseDown={filterResize} />
        </div>

        {/* Middle: Track Table */}
        <div className="hidden min-w-0 flex-1 flex-col overflow-hidden md:flex md:min-w-[600px]">
          <div className="border-b border-base-border px-4 py-2.5 text-xs font-medium text-neutral-500">
            {filteredCount} tracks · drag to set zones
            {lastKey && (
              <span className="ml-2 inline-flex items-center gap-1">
                · last key: <CamelotBadge keyCamelot={lastKey} size="sm" />
              </span>
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <TrackTable
              tracks={sorted}
              highlightKey={lastKey}
              emptyMessage="No tracks to drag. Import or load demo data."
            />
          </div>
        </div>

        {/* Right: Set Timeline */}
        <div className="hidden md:block">
          <VerticalResizeHandle isDragging={timelineDragging} size={timelineWidth} onMouseDown={timelineResize} />
        </div>
        <div
          className={`flex min-w-0 flex-col overflow-hidden border-l border-base-border ${isMobile ? 'flex-1' : 'shrink-0'}`}
          style={isMobile ? undefined : { width: timelineWidth }}
        >
          <div className="flex items-center justify-between border-b border-base-border px-4 py-2.5">
            <h3 className="text-sm font-semibold text-neutral-200">Set Timeline</h3>
            <SetToolbar
              hasTracks={hasTracksInSet}
              onSave={() => setShowSaveDialog(true)}
              onLoad={() => setShowLoadDialog(true)}
              onClear={clearSet}
              onExportTxt={() => {
                if (!hasTracksInSet) { setToastMessage('Add tracks to set first'); return; }
                const d = new Date();
                const ds = d.toISOString().slice(0, 10);
                downloadFile(exportSetToTxt(set, d), `dj-set-${ds}.txt`, 'text/plain');
                setToastMessage('Set exported as TXT');
              }}
              onExportCsv={() => {
                if (!hasTracksInSet) { setToastMessage('Add tracks to set first'); return; }
                const ds = new Date().toISOString().slice(0, 10);
                downloadFile(exportSetToCsv(set), `dj-set-${ds}.csv`, 'text/csv');
                setToastMessage('Set exported as CSV');
              }}
              onCopyClipboard={async () => {
                if (!hasTracksInSet) { setToastMessage('Add tracks to set first'); return; }
                try {
                  await copyToClipboard(exportSetToTxt(set));
                  setToastMessage('Copied to clipboard!');
                } catch {
                  setToastMessage('Copy failed');
                }
              }}
            />
          </div>
          <div className="dj-scroll flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            <div className="flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/10 p-3 text-sm text-primary-soft md:hidden">
              <Info size={16} className="mt-0.5 shrink-0" />
              <span>Open the Library tab and swipe a track right for Intro or left for Peak Time.</span>
            </div>
            {zones}
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeTrack && <DragOverlayCard track={activeTrack} />}
      </DragOverlay>

      {showMobileFilters && (
        <FiltersDrawer
          filters={filters}
          onFiltersChange={setFilters}
          resultCount={filteredCount}
          genres={genres}
          sort={sort}
          onResetSort={resetSort}
          currentKey={lastKey}
          onClose={onCloseMobileFilters}
        />
      )}

      {showSaveDialog && (
        <SaveSetDialog
          name={setName}
          onNameChange={setSetName}
          onSave={handleSave}
          onClose={() => setShowSaveDialog(false)}
        />
      )}
      {showLoadDialog && (
        <LoadSetDialog
          sets={savedSets}
          onLoad={(id) => { loadSet(id); setShowLoadDialog(false); }}
          onDelete={deleteSet}
          onClose={() => setShowLoadDialog(false)}
        />
      )}
      {toastMessage && (
        <Toast
          message={toastMessage}
          variant={toastMessage.includes('Add tracks') || toastMessage === 'Copy failed' ? 'warning' : 'success'}
          onClose={() => setToastMessage('')}
        />
      )}
    </DndContext>
  );
}
