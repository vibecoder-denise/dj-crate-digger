import { Library, Layers3, SlidersHorizontal } from 'lucide-react';

type Tab = 'library' | 'setbuilder';

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onOpenFilters: () => void;
}

export function MobileBottomNav({ activeTab, onTabChange, onOpenFilters }: Props) {
  const base =
    'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 transition-colors min-h-[44px]';
  const activeColor = 'text-primary-soft';
  const inactiveColor = 'text-neutral-500';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-base-border bg-[#13131a] pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="flex">
        <button
          onClick={() => onTabChange('library')}
          className={`${base} ${activeTab === 'library' ? activeColor : inactiveColor}`}
        >
          <Library size={22} />
          <span className="text-[11px] font-medium">Library</span>
        </button>
        <button
          onClick={() => onTabChange('setbuilder')}
          className={`${base} ${activeTab === 'setbuilder' ? activeColor : inactiveColor}`}
        >
          <Layers3 size={22} />
          <span className="text-[11px] font-medium">Set Builder</span>
        </button>
        <button
          onClick={onOpenFilters}
          className={`${base} ${inactiveColor}`}
        >
          <SlidersHorizontal size={22} />
          <span className="text-[11px] font-medium">Filters</span>
        </button>
      </div>
    </nav>
  );
}

export type { Tab };
