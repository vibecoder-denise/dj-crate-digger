import { Search } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchFilter({ value, onChange }: Props) {
  return (
    <div className="relative">
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search title or artist…"
        className="w-full rounded-lg border border-base-border bg-base-bg py-2 pl-9 pr-3 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition-colors focus:border-primary/50"
      />
    </div>
  );
}
