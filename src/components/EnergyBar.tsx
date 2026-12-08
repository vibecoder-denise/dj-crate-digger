interface Props {
  energy: number | null;
}

export function EnergyBar({ energy }: Props) {
  if (energy === null) return <span className="text-neutral-600 text-xs">—</span>;
  const pct = (energy / 10) * 100;
  const color = energy >= 8 ? '#ef4444' : energy >= 5 ? '#a855f7' : '#06b6d4';
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-10 overflow-hidden rounded-full bg-base-border">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="font-mono text-[10px] text-neutral-400">{energy}</span>
    </div>
  );
}
