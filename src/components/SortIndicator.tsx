import { ArrowUp, ArrowDown } from 'lucide-react';
import type { SortDirection } from '@/types/sort';

interface Props {
  direction: SortDirection;
  rank?: number;
}

export function SortIndicator({ direction, rank }: Props) {
  return (
    <span className="flex items-center gap-0.5 text-primary">
      {direction === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
      {rank !== undefined && rank > 1 && (
        <span className="font-mono text-[9px] font-bold text-primary">{rank}</span>
      )}
    </span>
  );
}
