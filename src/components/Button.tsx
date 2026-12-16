import { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  /** the drawn arrow after the label: only on actions that lead somewhere */
  arrow?: boolean;
  className?: string;
}

/**
 * The one source of button styles (Feature 041). <Button> uses it, and links that look like a
 * button take the same classes through it. Hover, press and focus come from the motion layer
 * (public/assets/motion) and globals.css; never add colour or transform utilities here.
 */
export function buttonClassName({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  arrow = false,
  className = '',
}: ButtonStyleOptions = {}) {
  return [
    'btn',
    `btn--${variant}`,
    size === 'sm' ? 'btn--sm' : '',
    arrow ? 'btn--go' : '',
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant | 'outline';
  size?: ButtonSize;
  fullWidth?: boolean;
  arrow?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  arrow = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  // 'outline' is kept for existing callers; it is the system's secondary.
  const resolved: ButtonVariant = variant === 'outline' ? 'secondary' : variant;
  return (
    <button
      className={buttonClassName({ variant: resolved, size, fullWidth, arrow, className })}
      {...props}
    >
      {children}
    </button>
  );
}
