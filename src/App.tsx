import { useEffect, useMemo, useState } from 'react';
import { LibraryProvider } from '@/components/LibraryProvider';
import { AppHeader } from '@/components/AppHeader';
import { ImportToolbar } from '@/components/ImportToolbar';
import { StatsBar } from '@/components/StatsBar';
import { LibraryPage } from '@/pages/LibraryPage';
import { SetBuilderPage } from '@/pages/SetBuilderPage';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { MoreMenu } from '@/components/MoreMenu';
import { InstallPrompt } from '@/components/InstallPrompt';
import { useLibraryContext } from '@/hooks/LibraryContext';
import { useNmlImport } from '@/hooks/useNmlImport';
import { clearAllAppStorage, loadFromStorage, saveToStorage } from '@/lib/storage';

type Tab = 'library' | 'setbuilder';

function AppContent() {
  const { tracks, clearLibrary } = useLibraryContext();
  const [tab, setTab] = useState<Tab>(() => loadFromStorage<Tab>('dj_crate_active_tab', 'library'));
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const nml = useNmlImport();

  useEffect(() => { saveToStorage('dj_crate_active_tab', tab); }, [tab]);

  const handleResetAll = () => {
    clearAllAppStorage();
    window.location.reload();
  };

  const stats = useMemo(() => {
    const withBpm = tracks.filter((t) => t.bpm !== null).length;
    const withKey = tracks.filter((t) => t.keyCamelot !== null).length;
    const genreCounts = new Map<string, number>();
    let bpmMin = Infinity;
    let bpmMax = -Infinity;
    for (const t of tracks) {
      if (t.genre) genreCounts.set(t.genre, (genreCounts.get(t.genre) ?? 0) + 1);
      if (t.bpm !== null) {
        bpmMin = Math.min(bpmMin, t.bpm);
        bpmMax = Math.max(bpmMax, t.bpm);
      }
    }
    const topGenre = Array.from(genreCounts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';
    const bpmRange = tracks.length > 0 && bpmMin !== Infinity
      ? `${bpmMin.toFixed(0)}–${bpmMax.toFixed(0)}`
      : '—';
    return { total: tracks.length, withBpm, withKey, topGenre, bpmRange };
  }, [tracks]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-base-bg text-neutral-200">
      <AppHeader
        activeTab={tab}
        onTabChange={setTab}
        toolbar={
          <>
            <input
              ref={nml.fileRef}
              type="file"
              accept=".nml"
              className="hidden"
              onChange={nml.handleFile}
            />
            <ImportToolbar
              importing={nml.importing}
              progress={nml.progress}
              result={nml.result}
              stats={nml.stats}
              error={nml.error}
              trackCount={tracks.length}
              onImportClick={nml.triggerFileInput}
              onDemoClick={nml.loadDemo}
              onDebugClick={nml.debugParse}
              onClearClick={clearLibrary}
              onResetAllClick={() => setShowResetConfirm(true)}
              moreMenu={
                <MoreMenu
                  onDebugClick={nml.debugParse}
                  onClearClick={clearLibrary}
                  onResetAllClick={() => setShowResetConfirm(true)}
                  trackCount={tracks.length}
                />
              }
            />
          </>
        }
        stats={
          <StatsBar
            total={stats.total}
            withBpm={stats.withBpm}
            withKey={stats.withKey}
            topGenre={stats.topGenre}
            bpmRange={stats.bpmRange}
          />
        }
      />
      <main className="flex min-h-0 flex-1 overflow-hidden pb-14 md:pb-0">
        {tab === 'library' && (
          <LibraryPage
            showMobileFilters={showMobileFilters}
            onCloseMobileFilters={() => setShowMobileFilters(false)}
          />
        )}
        {tab === 'setbuilder' && (
          <SetBuilderPage
            showMobileFilters={showMobileFilters}
            onCloseMobileFilters={() => setShowMobileFilters(false)}
          />
        )}
      </main>

      <MobileBottomNav
        activeTab={tab}
        onTabChange={setTab}
        onOpenFilters={() => setShowMobileFilters(true)}
      />

      <InstallPrompt />

      {showResetConfirm && (
        <ConfirmDialog
          title="Reset All Data?"
          message="This will permanently delete your track library, set builder zones, saved sets, filters, sort settings, and column widths. This cannot be undone."
          confirmLabel="Reset Everything"
          onConfirm={handleResetAll}
          onClose={() => setShowResetConfirm(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LibraryProvider>
      <AppContent />
    </LibraryProvider>
  );
}
