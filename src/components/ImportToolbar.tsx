import { Upload, Loader2, Sparkles, Trash2, FileDown, RotateCcw, Bug } from 'lucide-react';
import type { ImportResult } from '@/types';
import type { NmlStats } from '@/lib/nmlParser';

interface Props {
  importing: boolean;
  progress: string | null;
  result: ImportResult | null;
  stats: NmlStats | null;
  error: string | null;
  trackCount: number;
  onImportClick: () => void;
  onDemoClick: () => void;
  onClearClick: () => void;
  onResetAllClick: () => void;
  onDebugClick: () => void;
  moreMenu?: React.ReactNode;
}

export function ImportToolbar({
  importing, progress, result, stats, error, trackCount,
  onImportClick, onDemoClick, onClearClick, onResetAllClick, onDebugClick,
  moreMenu,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 md:gap-3">
      <button
        onClick={onImportClick}
        disabled={importing}
        className="flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/15 px-3 py-2.5 text-sm font-semibold text-primary-soft transition-all hover:border-primary hover:bg-primary/25 disabled:opacity-50 md:px-4"
      >
        {importing ? <Loader2 size={16} className="animate-spin-fast" /> : <Upload size={16} />}
        <span className="hidden sm:inline">Import NML</span>
      </button>

      <button
        onClick={onDemoClick}
        className="flex items-center gap-2 rounded-xl border border-secondary/40 bg-secondary/15 px-3 py-2.5 text-sm font-semibold text-secondary-soft transition-all hover:border-secondary hover:bg-secondary/25 md:px-4"
      >
        <Sparkles size={16} />
        <span className="hidden sm:inline">Load Demo</span>
      </button>

      <button
        onClick={onDebugClick}
        className="hidden items-center gap-2 rounded-xl border border-warning/40 bg-warning/10 px-4 py-2.5 text-sm font-semibold text-warning transition-all hover:border-warning hover:bg-warning/20 md:flex"
      >
        <Bug size={16} />
        Debug NML
      </button>

      {trackCount > 0 && (
        <button
          onClick={onClearClick}
          className="hidden items-center gap-2 rounded-xl border border-base-border bg-base-card px-4 py-2.5 text-sm font-semibold text-neutral-400 transition-all hover:border-peak/50 hover:text-peak md:flex"
        >
          <Trash2 size={16} />
          Clear
        </button>
      )}

      <button
        onClick={onResetAllClick}
        className="hidden items-center gap-2 rounded-xl border border-base-border bg-base-card px-4 py-2.5 text-sm font-semibold text-neutral-400 transition-all hover:border-peak/50 hover:text-peak md:flex"
      >
        <RotateCcw size={16} />
        Reset All Data
      </button>

      {moreMenu}

      {progress && (
        <div className="flex w-full items-center gap-2 rounded-lg border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-medium text-secondary-soft animate-fade-in md:w-auto">
          <Loader2 size={14} className="animate-spin-fast" />
          {progress}
        </div>
      )}

      {result && !error && !importing && (
        <div className="flex w-full flex-wrap items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success animate-fade-in md:w-auto">
          <FileDown size={14} />
          <span>Imported: {result.imported} tracks</span>
          {stats && (
            <span className="text-success/70">
              · With BPM: {stats.withBpm} · With Key: {stats.withKey}
              {stats.missingFiles > 0 && ` · Missing files: ${stats.missingFiles}`}
            </span>
          )}
          {result.skipped > 0 && <span className="text-warning">· {result.skipped} skipped</span>}
        </div>
      )}

      {error && (
        <div className="w-full rounded-lg border border-peak/30 bg-peak/10 px-3 py-1.5 text-xs font-medium text-peak animate-fade-in md:w-auto">
          {error}
        </div>
      )}
    </div>
  );
}
