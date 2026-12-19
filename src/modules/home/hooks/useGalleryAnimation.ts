import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { motion } from 'src/core/motion'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

const animateGallery = ({ isDesktop }: GsapScope) => {
  if (!isDesktop) {
    gsap.from('.gallery-frame', {
      scale: 0.88, opacity: 0, duration: motion.slow, ease: motion.ease.smooth, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.gallery-frame', start: 'top 85%', once: true }
    })
    return
  }

  // The photo opens from a small rounded window to the full screen, and the smile is drawn over it.
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.gallery-stage', start: 'top 60%', end: 'bottom bottom', scrub: 0.6 } })
    .fromTo('.gallery-frame', { clipPath: 'inset(22% 30% 22% 30% round 34px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1 }, 0)
    .fromTo('.gallery-frame img', { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
    .fromTo('.gallery-title', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.75)
    .fromTo('#gallery-title', { y: 70 }, { y: 0, duration: 0.3, ease: motion.ease.standard }, 0.75)
    .fromTo('.gallery-frame .smile-arc-path', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35 }, 0.85)
    // Holds the full photo for a moment before the page moves on.
    .to({}, { duration: 0.25 })
}

const useGalleryAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateGallery)

export default useGalleryAnimation
