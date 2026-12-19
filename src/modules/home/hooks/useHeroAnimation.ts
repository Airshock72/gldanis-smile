import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { motion } from 'src/core/motion'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

/** Selectors are resolved inside the hero only: the GSAP context is scoped to its ref. */
const animateHero = ({ scope, isDesktop }: GsapScope) => {
  // A horizontal gradient would restart on every letter, so the neon line splits into words.
  const title = SplitText.create('.hero-title-line:not(.text-neon)', { type: 'words,chars', charsClass: 'split-part' })
  const neon = SplitText.create('.hero-title-line.text-neon', { type: 'words', wordsClass: 'split-part' })

  gsap.timeline({ delay: getEnterDelay(), defaults: { ease: motion.ease.premium } })
    .from('.hero-chip', { y: 20, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0)
    .from(title.chars, { yPercent: 110, rotationX: -70, opacity: 0, duration: 1.3, stagger: 0.022, clearProps: 'transform,opacity' }, 0.05)
    .from(neon.words, { yPercent: 60, scale: 0.9, opacity: 0, filter: 'blur(12px)', duration: 1.3, clearProps: 'transform,opacity,filter' }, 0.45)
    .fromTo('.hero-smile .smile-arc-path', { strokeDashoffset: 1, strokeDasharray: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power3.inOut' }, 0.8)
    .from('.hero-image', { clipPath: 'inset(100% 0% 0% 0% round 34px)', duration: 1.5, ease: motion.ease.reveal, clearProps: 'clipPath' }, 0.1)
    .from('.hero-image img', { scale: 1.4, duration: 2, ease: motion.ease.smooth, clearProps: 'transform' }, 0.1)
    .from('.hero-description', { y: 40, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0.6)
    .from('.hero-actions > *', { y: 30, scale: 0.92, opacity: 0, duration: 0.9, stagger: 0.1, clearProps: 'transform,opacity' }, 0.8)
    .from('.hero-card', { y: 40, opacity: 0, scale: 0.9, duration: 1.1, stagger: 0.15, clearProps: 'opacity,scale' }, 1)
    .from('.hero-detail', { y: 20, opacity: 0, duration: 1, stagger: 0.1, clearProps: 'transform,opacity' }, 1.1)

  // Floating cards and the colours behind the hero never quite stand still.
  gsap.utils.toArray<HTMLElement>('.hero-card-float').forEach((card, index) => {
    gsap.to(card, { y: index % 2 ? 10 : -12, duration: 3.4 + index, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })
  gsap.utils.toArray<HTMLElement>('.hero-aurora').forEach((blob, index) => {
    gsap.to(blob, { xPercent: index % 2 ? 18 : -16, yPercent: index % 2 ? -12 : 14, scale: 1.15, duration: 10 + index * 2, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })

  // Leaving the hero, its layers move apart.
  if (!isDesktop) return
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero-content', { y: 160, opacity: 0 }, 0)
    .to('.hero-photos', { y: -60, scale: 0.95 }, 0)
    .to('.hero-grid', { yPercent: 20, opacity: 0.3 }, 0)
}

const useHeroAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateHero)

export default useHeroAnimation
