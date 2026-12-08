import { CAMELOT_KEYS, getKeyColor } from '@/lib/camelot';

interface Props {
  selected: string[];
  onToggle: (key: string) => void;
}

export function KeyMultiSelect({ selected, onToggle }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs font-medium text-neutral-400">Camelot Key</div>
      <div className="grid grid-cols-4 gap-1.5">
        {CAMELOT_KEYS.map((key) => {
          const active = selected.includes(key);
          const color = getKeyColor(key);
          return (
            <button
              key={key}
              onClick={() => onToggle(key)}
              className="rounded-md border px-1 py-1 font-mono text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: active ? `${color}33` : 'transparent',
                borderColor: active ? `${color}88` : '#26262f',
                color: active ? color : '#6b6b76',
              }}
            >
              {key}
            </button>
          );
        })}
      </div>
    </div>
  );
}
