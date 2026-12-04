import { cn } from '../utils/cn'

/** Hojas de palma decorativas (silueta) que se mecen con la brisa. */
export function Palm({ className, flip }: { className?: string; flip?: boolean }) {
  const frond = 'M0 0C30-40 90-60 150-40C110-36 70-20 40 8C28 20 12 14 0 0Z'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 260"
      className={cn('pointer-events-none origin-bottom text-abyss motion-safe:animate-sway', flip && '-scale-x-100', className)}
      fill="currentColor"
    >
      <path d="M104 260C108 190 100 120 112 70l8 2C110 120 120 190 124 260Z" opacity=".9" />
      <g transform="translate(116 70)">
        {[-70, -35, 0, 35, 70, 105, -105].map((r) => (
          <path key={r} d={frond} transform={`rotate(${r - 25}) scale(${1 - Math.abs(r) / 400})`} opacity={0.9} />
        ))}
      </g>
    </svg>
  )
}
