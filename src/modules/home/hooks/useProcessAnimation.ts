import type { RefObject } from 'react'
import { gsap } from 'gsap'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

/**
 * Desktop: the section holds still and the steps slide past sideways while the visitor scrolls down.
 * Phones: the steps stay in a column and reveal one by one through data-reveal.
 */
const animateProcess = ({ scope, isDesktop }: GsapScope) => {
  if (!isDesktop) return

  const track = scope.querySelector<HTMLElement>('.process-track')
  if (!track) return
  const getDistance = () => Math.max(0, track.scrollWidth - track.clientWidth)

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '.process-pin',
      start: 'top top',
      end: () => `+=${getDistance() + window.innerHeight * 0.4}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true
    }
  })
    .to(track, { x: () => -getDistance(), duration: 1 }, 0)
    .fromTo('.process-progress', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .fromTo('.process-number', { opacity: 0.25 }, { opacity: 1, stagger: 0.25, duration: 0.25 }, 0)
}

const useProcessAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateProcess)

export default useProcessAnimation
