import { useEffect, useRef, type RefObject } from 'react'

/**
 * Tracks page scroll progress directly on a progress bar element via scaleX.
 * Uses requestAnimationFrame to avoid re-renders.
 */
function useScrollProgress<T extends HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (el === null) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      el.style.transform = `scaleX(${progress.toFixed(4)})`
    }

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return ref
}

export default useScrollProgress

