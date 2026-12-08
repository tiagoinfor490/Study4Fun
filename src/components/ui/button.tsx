import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'xp' | 'dark' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
'inline-flex select-none items-center justify-center gap-2 rounded-xl font-display font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/35 disabled:pointer-events-none disabled:opacity-50 active:translate-y-[2px]';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white shadow-[0_4px_0_#1e40af] hover:bg-[#1d4ed8] active:shadow-[0_2px_0_#1e40af]',
  secondary:
  'border-2 border-border bg-white text-navy shadow-[0_4px_0_#e5e7eb] hover:border-primary/40 hover:text-primary active:shadow-[0_2px_0_#e5e7eb]',
  xp: 'bg-xp text-navy shadow-[0_4px_0_#ca8a04] hover:bg-[#fde047] active:shadow-[0_2px_0_#ca8a04]',
  dark: 'bg-navy text-white shadow-[0_4px_0_#0b1235] hover:bg-[#1e2f6b] active:shadow-[0_2px_0_#0b1235]',
  ghost: 'text-navy hover:bg-muted active:translate-y-0'
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-[15px]',
  lg: 'h-14 px-7 text-base'
};

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra = ''): string {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }: ButtonProps) {
  return <button data-ev-id="ev_2873659be4" type={type} className={buttonClasses(variant, size, className)} {...props} />;
}