import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`bg-white border border-border-grey rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-brand-blue w-full ${className}`}
      {...props}
    />
  );
}
