import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { site } from '../config/site'
import { cn } from '../utils/cn'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".55" />
      <path d="M24 5l4.2 15.8L24 43l-4.2-22.2z" fill="rgb(var(--c-coral))" />
      <path d="M5 24l15.8-4.2L43 24l-22.2 4.2z" fill="currentColor" />
      <circle cx="24" cy="24" r="2.6" fill="rgb(var(--c-abyss))" />
    </svg>
  )
}

export function Logo({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const { t } = useLang()
  return (
    <Link
      to="/"
      className={cn('group flex min-w-0 items-center gap-2.5', tone === 'light' ? 'text-sand' : 'text-[#111111]', className)}
      aria-label={`${site.name} — ${t('ir al inicio', 'go to home')}`}
    >
      {site.logoFile ? (
        <img src={`${import.meta.env.BASE_URL}${site.logoFile}`} alt="" width="640" height="242" className="h-7 w-auto min-[400px]:h-9 sm:h-11" />
      ) : (
        <LogoMark className="hidden h-8 w-8 min-[430px]:block sm:h-9 sm:w-9 transition-transform duration-700 group-hover:rotate-[60deg]" />
      )}
      <span className="flex min-w-0 flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1.15rem] font-semibold tracking-tight min-[400px]:text-[1.2rem] sm:text-[1.5rem]">{site.shortName}</span>
        <span className="mt-1 text-[0.62rem] font-extrabold uppercase tracking-[0.42em] sm:text-[0.68rem]">Tours</span>
      </span>
    </Link>
  )
}
