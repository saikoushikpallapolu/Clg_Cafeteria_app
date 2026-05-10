import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger';
  fullWidth?: boolean;
};

export function Button({ variant = 'primary', fullWidth, className = '', children, ...props }: ButtonProps) {
  let baseStyles = 'px-6 py-3 rounded-lg text-[15px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  
  if (fullWidth) {
    baseStyles += ' w-full';
  }

  let variantStyles = '';
  switch (variant) {
    case 'primary':
      variantStyles = 'bg-brand-blue text-white hover:bg-brand-blue-mid disabled:bg-[#B0BDD8]';
      break;
    case 'secondary':
      variantStyles = 'bg-white border border-border-grey text-text-primary hover:bg-surface-grey';
      break;
    case 'danger':
      variantStyles = 'bg-danger-red text-white hover:bg-red-800';
      break;
  }

  return (
    <button className={`${baseStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </button>
  );
}
