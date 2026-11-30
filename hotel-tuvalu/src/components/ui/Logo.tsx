type Props = { tone?: 'light' | 'dark'; className?: string; size?: 'md' | 'lg' }

/**
 * Logo oficial del Hotel Tuvalú: emblema (escudo verde con el monograma)
 * y el nombre en letras serif, como en el logo del hotel.
 * El emblema está en /public/logo/emblema-tuvalu.png.
 */
export function Logo({ tone = 'dark', className = '', size = 'md' }: Props) {
  const text = tone === 'light' ? 'text-ivory' : 'text-ink'
  const line = tone === 'light' ? 'bg-ivory/60' : 'bg-ink/50'
  const big = size === 'lg'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo/emblema-tuvalu.png"
        alt=""
        width={108}
        height={130}
        className={`${big ? 'h-16' : 'h-11'} w-auto shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,.25)]`}
      />
      <span aria-hidden className={`flex flex-col items-center leading-none ${text}`}>
        <span className="flex w-full items-center gap-1.5">
          <span className={`h-px flex-1 ${line}`} />
          <span className={`font-serif ${big ? 'text-[0.8rem]' : 'text-[0.6875rem]'} font-medium tracking-[0.22em]`}>HOTEL</span>
          <span className={`h-px flex-1 ${line}`} />
        </span>
        <span className={`font-serif ${big ? 'text-[2.1rem]' : 'text-[1.6rem]'} font-[420] uppercase tracking-[0.02em]`} style={{ lineHeight: 1 }}>
          Tuvalu
        </span>
        <span className={`mt-0.5 ${big ? 'text-[0.6875rem]' : 'text-[0.5625rem]'} font-semibold tracking-[0.2em] opacity-80`}>PAIPA - BOYACÁ</span>
      </span>
      <span className="sr-only">Hotel Tuvalú, Paipa - Boyacá</span>
    </span>
  )
}
