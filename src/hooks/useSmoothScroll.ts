import { useEffect } from 'react'

/**
 * Lightweight, zero-dependency smooth wheel scrolling with exponential damping.
 * Syncs with scrollbar drags and anchor jumps, and disables automatically when
 * prefers-reduced-motion: reduce is active (R-39).
 */
function useSmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    let currentY = window.scrollY
    let targetY = window.scrollY
    let rafId = 0
    let isAnimating = false

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

    const clamp = (val: number) => Math.min(maxScroll(), Math.max(0, val))

    const tick = () => {
      const diff = targetY - currentY
      if (Math.abs(diff) < 0.5) {
        currentY = targetY
        window.scrollTo({ top: targetY, behavior: 'instant' })
        isAnimating = false
        rafId = 0
        return
      }

      currentY += diff * 0.11
      window.scrollTo({ top: currentY, behavior: 'instant' })
      rafId = window.requestAnimationFrame(tick)
    }

    const onWheel = (e: WheelEvent) => {
      // Allow browser zoom (Ctrl/Meta + wheel) or horizontal trackpad gestures
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return

      // Normalize deltaMode (0 = px, 1 = lines, 2 = pages)
      let delta = e.deltaY
      if (e.deltaMode === 1) delta *= 18
      else if (e.deltaMode === 2) delta *= window.innerHeight

      e.preventDefault()

      if (!isAnimating) {
        currentY = window.scrollY
        targetY = window.scrollY
      }

      targetY = clamp(targetY + delta)

      if (!isAnimating) {
        isAnimating = true
        rafId = window.requestAnimationFrame(tick)
      }
    }

    // Keep internal state synced when user drags scrollbar or clicks anchor links
    const onScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY
        targetY = window.scrollY
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])
}

export default useSmoothScroll
