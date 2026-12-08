import { Disc3, Library, Layers3 } from 'lucide-react';
import type { ReactNode } from 'react';

interface TabButtonProps {
  active: boolean;
  icon: ReactNode;
  label: string;
  onClick: () => void;
}

function TabButton({ active, icon, label, onClick }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition-all ${
        active
          ? 'border-primary text-primary-soft'
          : 'border-transparent text-neutral-500 hover:text-neutral-300'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

export interface HeaderProps {
  activeTab: 'library' | 'setbuilder';
  onTabChange: (tab: 'library' | 'setbuilder') => void;
  toolbar: ReactNode;
  stats: ReactNode;
}

export function AppHeader({ activeTab, onTabChange, toolbar, stats }: HeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-base-border px-4 py-3 md:gap-4 md:px-6 md:py-4">
      <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg">
            <Disc3 size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-neutral-50 md:text-lg">
              DJ Crate Digger
            </h1>
            <p className="hidden text-xs text-neutral-500 sm:block">Music Library Manager</p>
          </div>
        </div>
        {toolbar}
      </div>
      {stats}
      <div className="-mb-3 hidden items-center gap-1 md:flex md:-mb-4">
        <TabButton
          active={activeTab === 'library'}
          icon={<Library size={15} />}
          label="Library"
          onClick={() => onTabChange('library')}
        />
        <TabButton
          active={activeTab === 'setbuilder'}
          icon={<Layers3 size={15} />}
          label="Set Builder"
          onClick={() => onTabChange('setbuilder')}
        />
      </div>
    </header>
  );
}
