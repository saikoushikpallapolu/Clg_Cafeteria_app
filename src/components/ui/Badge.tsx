import React from 'react';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'green' | 'amber' | 'red' | 'blue' | 'gray';
  className?: string;
};

export function Badge({ children, variant = 'gray', className = '' }: BadgeProps) {
  let styles = 'text-[13px] px-2.5 py-1 rounded';
  
  switch (variant) {
    case 'green':
      styles += ' bg-slot-green-bg text-slot-green font-medium';
      break;
    case 'amber':
      styles += ' bg-slot-amber-bg text-slot-amber font-medium';
      break;
    case 'red':
      styles += ' bg-slot-red-bg text-slot-red font-medium';
      break;
    case 'blue':
      styles += ' bg-brand-blue-light text-brand-blue font-medium';
      break;
    case 'gray':
      styles += ' bg-surface-grey text-text-secondary font-medium';
      break;
  }

  return (
    <span className={`${styles} ${className}`}>
      {children}
    </span>
  );
}
