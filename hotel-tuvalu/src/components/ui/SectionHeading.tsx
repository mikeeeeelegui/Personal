import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = { kicker?: string; title: string; children?: ReactNode; light?: boolean; className?: string; id?: string }

export function SectionHeading({ kicker, title, children, light = false, className = '', id }: Props) {
  return (
    <Reveal className={className}>
      {kicker && <p className={`kicker ${light ? '!text-sand' : ''}`}>{kicker}</p>}
      <h2 id={id} className={`mt-5 text-[2.35rem] sm:text-5xl lg:text-[3.6rem] ${light ? 'text-ivory' : 'text-forest'}`}>
        {title}
      </h2>
      {children && <div className={`mt-6 max-w-[58ch] text-[1.0625rem] ${light ? 'text-ivory/75' : 'text-stone-deep'}`}>{children}</div>}
    </Reveal>
  )
}
