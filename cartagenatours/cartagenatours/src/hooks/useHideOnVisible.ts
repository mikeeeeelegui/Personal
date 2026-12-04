import { useEffect, useState } from 'react'

/** true mientras algún elemento [data-hide-cta] esté visible (para ocultar barras flotantes). */
export function useHideCtaOnVisible(deps: unknown[] = []) {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-hide-cta]'))
    if (!els.length || !('IntersectionObserver' in window)) {
      setHidden(false)
      return
    }
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
      setHidden(visible.size > 0)
    })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return hidden
}
