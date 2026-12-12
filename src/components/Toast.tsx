import { useEffect } from 'react';
import { Check, AlertCircle } from 'lucide-react';

interface Props {
  message: string;
  onClose: () => void;
  variant?: 'success' | 'warning';
}

export function Toast({ message, onClose, variant = 'success' }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isError = variant === 'warning';
  const borderColor = isError ? 'border-warning/40' : 'border-success/30';
  const iconColor = isError ? 'text-warning' : 'text-success';

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className={`flex items-center gap-2 rounded-xl border ${borderColor} bg-base-card px-4 py-3 shadow-lg`}>
        {isError ? <AlertCircle size={16} className={iconColor} /> : <Check size={16} className={iconColor} />}
        <span className="text-sm font-medium text-neutral-100">{message}</span>
      </div>
    </div>
  );
}
