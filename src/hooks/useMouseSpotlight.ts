import { useEffect, type RefObject } from 'react'

export function useMouseSpotlight(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarsePointer || reducedMotion) return

    let frameId = 0
    let latestX = window.innerWidth * 0.5
    let latestY = window.innerHeight * 0.25

    const commitPosition = () => {
      frameId = 0
      el.style.setProperty('--spot-x', `${latestX}px`)
      el.style.setProperty('--spot-y', `${latestY}px`)
    }

    const handlePointerMove = (event: PointerEvent) => {
      latestX = event.clientX
      latestY = event.clientY
      if (!frameId) {
        frameId = window.requestAnimationFrame(commitPosition)
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [containerRef])
}
