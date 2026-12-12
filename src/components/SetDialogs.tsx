import { X, Trash } from 'lucide-react';
import type { SavedSet } from '@/types';

interface SaveDialogProps {
  name: string;
  onNameChange: (v: string) => void;
  onSave: () => void;
  onClose: () => void;
}

export function SaveSetDialog({ name, onNameChange, onSave, onClose }: SaveDialogProps) {
  return (
    <DialogShell onClose={onClose} title="Save Set" width="w-80">
      <input
        type="text"
        autoFocus
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSave()}
        placeholder="Set name…"
        className="mb-3 w-full rounded-lg border border-base-border bg-base-bg px-3 py-2 text-sm text-neutral-100 outline-none focus:border-primary/50"
      />
      <button
        onClick={onSave}
        disabled={!name.trim()}
        className="w-full rounded-lg bg-success/20 py-2 text-sm font-semibold text-success transition-colors hover:bg-success/30 disabled:opacity-40"
      >
        Save
      </button>
    </DialogShell>
  );
}

interface LoadDialogProps {
  sets: SavedSet[];
  onLoad: (setId: string) => void;
  onDelete: (setId: string) => void;
  onClose: () => void;
}

export function LoadSetDialog({ sets, onLoad, onDelete, onClose }: LoadDialogProps) {
  return (
    <DialogShell onClose={onClose} title="Saved Sets" width="w-96 max-h-[60vh] overflow-auto">
      {sets.length === 0 ? (
        <p className="py-6 text-center text-sm text-neutral-500">No saved sets yet.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {sets.map((s) => {
            const total = s.zones.reduce((sum, z) => sum + z.tracks.length, 0);
            return (
              <div key={s.id} className="flex items-center justify-between rounded-lg border border-base-border bg-base-bg/50 p-3">
                <button onClick={() => onLoad(s.id)} className="flex flex-1 flex-col items-start text-left">
                  <span className="text-sm font-medium text-neutral-100">{s.name}</span>
                  <span className="text-xs text-neutral-500">{total} tracks · {new Date(s.savedAt).toLocaleDateString()}</span>
                </button>
                <button onClick={() => onDelete(s.id)} className="text-neutral-600 transition-colors hover:text-peak">
                  <Trash size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </DialogShell>
  );
}

interface DialogShellProps {
  title: string;
  width: string;
  onClose: () => void;
  children: React.ReactNode;
}

function DialogShell({ title, width, onClose, children }: DialogShellProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className={`rounded-2xl border border-base-border bg-base-card p-5 shadow-2xl ${width}`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-neutral-100">{title}</h3>
          <button onClick={onClose}><X size={16} className="text-neutral-500" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
