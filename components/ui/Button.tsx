// ============================================================================
// components/ui/Button.tsx
// Button component tái sử dụng (dùng trong modal, 404, ...).
// Hỗ trợ variant: primary (viền blood) / secondary (viền ash) / ghost.
// Sử dụng cn() để gộp class. Có thể render như <button> chuẩn.
// ============================================================================

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary: 'border-blood bg-blood/10 text-bone hover:bg-blood/20',
  secondary: 'border-ash bg-transparent text-bone/80 hover:bg-ash/20',
  ghost: 'border-transparent bg-transparent text-bone/70 hover:text-bone',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-[4px] border px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-300',
          variantClasses[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
