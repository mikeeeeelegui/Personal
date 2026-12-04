import { useLang, type Lang } from '../i18n'
import { cn } from '../utils/cn'

const opts: { id: Lang; label: string; full: string }[] = [
  { id: 'es', label: 'ES', full: 'Español' },
  { id: 'en', label: 'EN', full: 'English' },
  { id: 'fr', label: 'FR', full: 'Français' },
]

/** Selector de idioma ES / EN / FR. `dark` = píldora azul con activo dorado (como el menú). */
export function LangToggle({ className, dark = false }: { className?: string; dark?: boolean }) {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label={lang === 'es' ? 'Idioma' : lang === 'fr' ? 'Langue' : 'Language'} className={cn('flex h-10 items-center rounded-full p-0.5', dark ? 'bg-navy shadow-md' : 'border border-abyss/15 bg-white', className)}>
      {opts.map((o) => (
        <button key={o.id} type="button" lang={o.id} aria-pressed={lang === o.id} aria-label={o.full} onClick={() => setLang(o.id)} className={cn('h-full rounded-full px-3 text-xs font-extrabold tracking-wider transition-colors', lang === o.id ? (dark ? 'bg-turq text-navy' : 'bg-ocean text-white') : dark ? 'text-white/75 hover:text-white' : 'text-abyss/70 hover:text-abyss')}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
