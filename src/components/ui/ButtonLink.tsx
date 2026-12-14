import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'border border-accent/60 text-accent-soft hover:border-accent hover:bg-accent/10',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: 'md' | 'sm';
  children: ReactNode;
}

/** Link styled as a gold pill button (Montserrat bold). External URLs open in a new tab automatically. */
export function ButtonLink({ variant = 'primary', size = 'md', className = '', href = '', children, ...rest }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  const sizing = size === 'sm' ? 'h-10 px-5 text-[0.8rem]' : 'h-12 px-6 text-[0.85rem]';
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-display font-bold tracking-[0.03em] transition-[color,background-color,border-color,box-shadow,transform] duration-200 ${sizing} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
