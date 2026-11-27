import { useEffect, useRef, type RefObject } from 'react'

/**
 * Reveals an element on scroll via IntersectionObserver.
 * Respects prefers-reduced-motion (R-19, R-39).
 * MOTION 2: subtle translateY + opacity entrance on scroll into view.
 */
function useScrollReveal<T extends HTMLElement>(
  threshold = 0.12,
  delayMs = 0,
): RefObject<T> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (el === null) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    el.style.opacity = '0'
    el.style.transform = 'translateY(18px)'
    el.style.transition = `opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry !== undefined && entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
    }
  }, [threshold, delayMs])

  return ref
}

export default useScrollReveal

