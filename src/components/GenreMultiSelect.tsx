interface Props {
  genres: string[];
  selected: string[];
  onToggle: (genre: string) => void;
}

export function GenreMultiSelect({ genres, selected, onToggle }: Props) {
  if (genres.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs font-medium text-neutral-400">Genre</div>
      <div className="flex flex-col gap-1">
        {genres.map((genre) => {
          const active = selected.includes(genre);
          return (
            <button
              key={genre}
              onClick={() => onToggle(genre)}
              className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors"
              style={{ backgroundColor: active ? '#a855f722' : 'transparent' }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: active ? '#a855f7' : '#36363f' }}
              />
              <span className={active ? 'font-medium text-primary-soft' : 'text-neutral-400'}>
                {genre}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
