import { useEffect } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\_-+*'

/** Efecto "descifrado" en los rótulos (.eyebrow) cuando aparecen en pantalla. */
export function useScrambleEyebrows() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const done = new WeakSet<Element>()
    const run = (el: Element) => {
      const node = el.firstChild
      if (done.has(el) || el.childNodes.length !== 1 || !node || node.nodeType !== 3) return
      done.add(el)
      const final = node.nodeValue ?? ''
      let frame = 0
      const total = 22
      const id = setInterval(() => {
        frame++
        if ((node as Text).nodeValue !== final && frame > total) {
          ;(node as Text).nodeValue = final
          clearInterval(id)
          return
        }
        const keep = Math.floor((frame / total) * final.length)
        ;(node as Text).nodeValue = final
          .split('')
          .map((c, i) => (i < keep || c === ' ' ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join('')
        if (frame > total) {
          ;(node as Text).nodeValue = final
          clearInterval(id)
        }
      }, 38)
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (run(e.target), io.unobserve(e.target))), { threshold: 0.6 })
    const scan = () => document.querySelectorAll('.eyebrow').forEach((el) => !done.has(el) && io.observe(el))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
