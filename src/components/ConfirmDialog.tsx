import { AlertTriangle } from 'lucide-react';

interface Props {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({ title, message, confirmLabel = 'Confirm', onConfirm, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div
        className="w-full max-w-sm rounded-2xl border border-base-border bg-base-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-peak/15">
            <AlertTriangle size={20} className="text-peak" />
          </div>
          <h2 className="text-base font-semibold text-neutral-100">{title}</h2>
        </div>
        <p className="mb-6 text-sm leading-relaxed text-neutral-400">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-base-border bg-base-bg px-4 py-2 text-sm font-medium text-neutral-300 transition-colors hover:border-base-border-light"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg border border-peak/40 bg-peak/15 px-4 py-2 text-sm font-semibold text-peak transition-colors hover:bg-peak/25"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
