import { Save, FolderOpen, Trash, FileText, FileSpreadsheet, Copy } from 'lucide-react';

interface Props {
  hasTracks: boolean;
  onSave: () => void;
  onLoad: () => void;
  onClear: () => void;
  onExportTxt: () => void;
  onExportCsv: () => void;
  onCopyClipboard: () => void;
}

export function SetToolbar({
  hasTracks, onSave, onLoad, onClear,
  onExportTxt, onExportCsv, onCopyClipboard,
}: Props) {
  return (
    <div className="flex items-center gap-1.5 md:gap-2">
      <button
        onClick={onSave}
        disabled={!hasTracks}
        title="Save Set"
        className="flex items-center gap-1.5 rounded-lg border border-success/30 bg-success/10 px-2.5 py-1.5 text-xs font-semibold text-success transition-all hover:bg-success/20 disabled:opacity-40 md:px-3"
      >
        <Save size={13} />
        <span className="hidden sm:inline">Save Set</span>
      </button>
      <button
        onClick={onLoad}
        title="Load Set"
        className="flex items-center gap-1.5 rounded-lg border border-base-border bg-base-card px-2.5 py-1.5 text-xs font-semibold text-neutral-300 transition-all hover:border-base-border-light md:px-3"
      >
        <FolderOpen size={13} />
        <span className="hidden sm:inline">Load</span>
      </button>
      <div className="mx-0.5 h-5 w-px bg-base-border md:mx-1" />
      <button
        onClick={onExportTxt}
        disabled={!hasTracks}
        title="Export TXT"
        className="flex items-center gap-1.5 rounded-lg border border-base-border bg-base-card px-2.5 py-1.5 text-xs font-semibold text-neutral-300 transition-all hover:border-primary/50 hover:text-primary disabled:opacity-40 md:px-3"
      >
        <FileText size={13} />
        <span className="hidden sm:inline">TXT</span>
      </button>
      <button
        onClick={onExportCsv}
        disabled={!hasTracks}
        title="Export CSV"
        className="flex items-center gap-1.5 rounded-lg border border-base-border bg-base-card px-2.5 py-1.5 text-xs font-semibold text-neutral-300 transition-all hover:border-primary/50 hover:text-primary disabled:opacity-40 md:px-3"
      >
        <FileSpreadsheet size={13} />
        <span className="hidden sm:inline">CSV</span>
      </button>
      <button
        onClick={onCopyClipboard}
        disabled={!hasTracks}
        title="Copy to clipboard"
        className="flex items-center gap-1.5 rounded-lg border border-base-border bg-base-card px-2.5 py-1.5 text-xs font-semibold text-neutral-300 transition-all hover:border-primary/50 hover:text-primary disabled:opacity-40 md:px-3"
      >
        <Copy size={13} />
        <span className="hidden sm:inline">Copy</span>
      </button>
      <div className="mx-0.5 h-5 w-px bg-base-border md:mx-1" />
      <button
        onClick={onClear}
        disabled={!hasTracks}
        title="Clear set"
        className="flex items-center gap-1.5 rounded-lg border border-base-border bg-base-card px-2.5 py-1.5 text-xs font-semibold text-neutral-400 transition-all hover:border-peak/50 hover:text-peak disabled:opacity-40 md:px-3"
      >
        <Trash size={13} />
        <span className="hidden sm:inline">Clear</span>
      </button>
    </div>
  );
}
