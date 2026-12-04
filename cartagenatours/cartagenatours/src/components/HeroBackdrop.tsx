import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { getHeroMedia } from '../data/images'
import { SmartImage } from './SmartImage'

/** Fondo cinematográfico: video (si existe hero.mp4) o carrusel de fotos con zoom lento y fundido suave. */
export function HeroBackdrop() {
  const media = useMemo(getHeroMedia, [])
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])

  useEffect(() => {
    if (reduce || media.video || media.slides.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % media.slides.length), 7000)
    return () => clearInterval(t)
  }, [reduce, media])

  return (
    <div ref={ref} className="absolute inset-0 -z-20 overflow-hidden bg-abyss">
      <motion.div className="absolute -inset-x-0 -top-[6%] bottom-0 h-[112%]" style={reduce ? undefined : { y }}>
        {media.video ? (
          <video
            className="h-full w-full object-cover"
            src={media.video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        ) : (
          <AnimatePresence initial={false}>
            <motion.div
              key={i}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            >
              <SmartImage
                image={media.slides[i]}
                width={2400}
                priority={i === 0}
                sizes="100vw"
                className="h-full w-full"
                imgClassName="motion-safe:animate-kenburns"
              />
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  )
}
