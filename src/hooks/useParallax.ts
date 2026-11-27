import { useEffect, useRef, type RefObject } from 'react'

/**
 * GPU-composited scroll parallax hook.
 * Updates transform directly on the DOM node via requestAnimationFrame to avoid React re-renders.
 * Automatically disabled when prefers-reduced-motion: reduce is active (R-39).
 */
function useParallax<T extends HTMLElement | SVGElement>(
  speed = 0.15,
  maxOffset = 48,
): RefObject<T> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (el === null) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      const rawOffset = (viewportCenter - elementCenter) * speed
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, rawOffset))
      el.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`
    }

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    el.style.willChange = 'transform'
    update()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
      el.style.willChange = ''
      el.style.transform = ''
    }
  }, [speed, maxOffset])

  return ref
}

export default useParallax
