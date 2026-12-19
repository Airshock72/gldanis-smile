import { type RefObject, useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const INTERACTIVE = 'a, button, summary, [role="combobox"], [data-cursor]'
const MAGNET_STRENGTH = 0.3

interface UsePointerEffects {
  ringRef: RefObject<HTMLDivElement | null>
  dotRef: RefObject<HTMLDivElement | null>
}

/**
 * One pointer listener for the whole site:
 * - the cursor ring trails the mouse and grows over anything clickable
 * - .card-neon gets --mx and --my, so its neon edge and light follow the mouse
 * - [data-magnetic] leans towards the mouse
 */
const usePointerEffects = (): UsePointerEffects => {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ring = ringRef.current
    const dot = dotRef.current
    const media = window.matchMedia(QUERY)
    const root = document.documentElement
    if (!ring || !dot) return

    let magnet: HTMLElement | null = null
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' })

    const releaseMagnet = () => {
      if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
      magnet = null
    }

    const onPointerMove = (event: PointerEvent) => {
      const target = event.target as Element

      const card = target.closest<HTMLElement>('.card-neon')
      if (card) {
        const { left, top } = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${event.clientX - left}px`)
        card.style.setProperty('--my', `${event.clientY - top}px`)
      }

      if (event.pointerType !== 'mouse' || !media.matches) return
      root.dataset.cursor = 'on'
      root.dataset.cursorHover = target.closest(INTERACTIVE) ? 'on' : 'off'
      ringX(event.clientX)
      ringY(event.clientY)
      dotX(event.clientX)
      dotY(event.clientY)

      const next = target.closest<HTMLElement>('[data-magnetic]')
      if (next !== magnet) releaseMagnet()
      if (!next) return
      magnet = next
      const { left, top, width, height } = next.getBoundingClientRect()
      gsap.to(next, {
        x: (event.clientX - left - width / 2) * MAGNET_STRENGTH,
        y: (event.clientY - top - height / 2) * MAGNET_STRENGTH,
        duration: 0.4,
        ease: 'power3.out'
      })
    }

    const onLeave = () => {
      root.dataset.cursor = 'off'
      releaseMagnet()
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerleave', onLeave)
      delete root.dataset.cursor
      delete root.dataset.cursorHover
    }
  }, [])

  return { ringRef, dotRef }
}

export default usePointerEffects
