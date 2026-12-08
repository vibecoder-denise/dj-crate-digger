interface Props {
  isDragging: boolean;
  size: number;
  onMouseDown: (e: React.MouseEvent) => void;
}

export function HorizontalResizeHandle({ isDragging, size, onMouseDown }: Props) {
  return (
    <>
      <div
        onMouseDown={onMouseDown}
        className={`relative h-1 w-full shrink-0 cursor-row-resize transition-colors ${
          isDragging ? 'bg-cyan-400' : 'bg-base-border hover:bg-primary'
        }`}
        style={{ zIndex: isDragging ? 50 : 5 }}
      >
        {isDragging && (
          <div className="pointer-events-none fixed inset-0 z-40" />
        )}
      </div>
      {isDragging && (
        <div className="pointer-events-none fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-primary/40 bg-base-card px-3 py-1.5 text-xs font-mono font-semibold text-primary shadow-2xl">
          {Math.round(size)}px
        </div>
      )}
    </>
  );
}
