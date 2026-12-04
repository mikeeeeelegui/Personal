import { motion, useScroll, useSpring } from 'motion/react'

/** Línea de progreso de scroll: turquesa → sol → coral. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-turq via-sun to-coral"
    />
  )
}
