import { useLibraryStore } from '@/hooks/useLibraryStore';
import { LibraryContext } from '@/hooks/LibraryContext';

interface Props {
  children: React.ReactNode;
}

export function LibraryProvider({ children }: Props) {
  const store = useLibraryStore();
  return (
    <LibraryContext.Provider value={store}>
      {children}
    </LibraryContext.Provider>
  );
}
