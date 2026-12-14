import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function startSmoothScrolling(): void {
  if (prefersReducedMotion) return

  const lenis = new Lenis({ autoRaf: false, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((timeInSeconds) => lenis.raf(timeInSeconds * 1000))
  gsap.ticker.lagSmoothing(0)
}

export { gsap, ScrollTrigger, SplitText }
