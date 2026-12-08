interface Props {
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  label: string;
  onMinChange: (v: number) => void;
  onMaxChange: (v: number) => void;
}

export function RangeSlider({
  min, max, valueMin, valueMax, label, onMinChange, onMaxChange,
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-medium text-neutral-400">
        <span>{label}</span>
        <span className="font-mono text-neutral-300">{valueMin} – {valueMax}</span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="range"
          min={min}
          max={max}
          value={valueMin}
          onChange={(e) => onMinChange(Math.min(Number(e.target.value), valueMax))}
          className="w-full"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={valueMax}
          onChange={(e) => onMaxChange(Math.max(Number(e.target.value), valueMin))}
          className="w-full"
        />
      </div>
    </div>
  );
}
