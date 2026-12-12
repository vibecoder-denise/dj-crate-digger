import { Star } from 'lucide-react';

interface Props {
  rating: number;
  onChange?: (r: number) => void;
}

export function StarRating({ rating, onChange }: Props) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <button
          key={i}
          onClick={(e) => {
            e.stopPropagation();
            onChange?.(i + 1 === rating ? 0 : i + 1);
          }}
          className="transition-transform hover:scale-110"
          disabled={!onChange}
        >
          <Star
            size={13}
            className={i < rating ? 'fill-warm text-warm' : 'text-base-border-light'}
          />
        </button>
      ))}
    </div>
  );
}
