import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'forest' | 'outline' | 'outline-light' | 'ghost' | 'whatsapp'

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.8125rem] font-bold tracking-[0.12em] transition-all duration-300 ease-[var(--ease-hotel)] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary: 'bg-terracotta-deep text-white hover:bg-[#8f4f37] shadow-[0_8px_24px_-12px_rgba(163,94,67,.7)]',
  forest: 'bg-forest text-ivory hover:bg-forest-deep',
  outline: 'border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory',
  'outline-light': 'border border-ivory/50 text-ivory hover:bg-ivory hover:text-forest',
  whatsapp: 'bg-[#1f7a4d] text-white hover:bg-[#186640] shadow-[0_8px_24px_-12px_rgba(31,122,77,.7)]',
  ghost: 'px-0 text-forest underline decoration-terracotta/60 decoration-1 underline-offset-[6px] hover:decoration-terracotta',
}

type Common = { variant?: Variant; children: ReactNode; className?: string }

export function ButtonLink({ variant = 'primary', className = '', children, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = rest.href?.startsWith('http')
  return (
    <a
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}

export function Button({ variant = 'primary', className = '', children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}
