import { Star } from 'lucide-react';

interface Props {
  value: number;
  onChange: (r: number) => void;
}

export function RatingFilter({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-medium text-neutral-400">
        <span>Min Rating</span>
        <span className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < value ? 'fill-warm text-warm' : 'text-base-border-light'}
            />
          ))}
        </span>
      </div>
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <button
            key={r}
            onClick={() => onChange(r)}
            className="flex h-7 flex-1 items-center justify-center rounded-md border text-xs font-medium transition-all"
            style={{
              backgroundColor: value === r ? '#eab30822' : 'transparent',
              borderColor: value === r ? '#eab30855' : '#26262f',
              color: value === r ? '#eab308' : '#6b6b76',
            }}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}
