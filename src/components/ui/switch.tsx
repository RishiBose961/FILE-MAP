import * as React from 'react';
import { cn } from '@/lib/utils';

interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  activeClassName?: string;
}

export function Switch({
  checked,
  onCheckedChange,
  activeClassName = 'bg-primary',
  className,
  ...props
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10.5px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
        checked ? `${activeClassName} text-white` : 'bg-slate-200 text-slate-600',
        className
      )}
      {...props}
    >
      <span
        className={cn(
          'h-2 w-2 rounded-full transition-colors',
          checked ? 'bg-white' : 'bg-slate-400'
        )}
      />
      {checked ? 'ON' : 'OFF'}
    </button>
  );
}
