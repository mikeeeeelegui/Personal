import { hotel } from '../../config/hotel'

/** Marca discreta para datos aún no confirmados por la administración. */
export function Pending({ children = 'Pendiente de confirmación', light = false }: { children?: string; light?: boolean }) {
  if (!hotel.showPendingMarkers) return null
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-0.5 text-[0.75rem] font-medium ${
        light ? 'border-ivory/35 text-ivory/70' : 'border-stone/50 text-stone-deep'
      }`}
    >
      {children}
    </span>
  )
}
