interface Props {
  bpm: number | null;
  showValue?: boolean;
}

export function BpmBar({ bpm, showValue = true }: Props) {
  if (bpm === null) {
    return (
      <div className="flex items-center gap-2 text-neutral-600">
        {showValue && <span className="font-mono text-xs">—</span>}
        <div className="h-1.5 w-12 rounded-full bg-base-border" />
      </div>
    );
  }

  const pct = Math.max(0, Math.min(1, (bpm - 60) / (200 - 60)));
  const barColor = bpm >= 140 ? '#ef4444' : bpm >= 125 ? '#a855f7' : '#06b6d4';

  return (
    <div className="flex items-center gap-2">
      {showValue && (
        <span className="font-mono text-xs font-semibold text-neutral-200 tabular-nums">
          {bpm.toFixed(1)}
        </span>
      )}
      <div className="h-1.5 w-12 overflow-hidden rounded-full bg-base-border">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct * 100}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
}
