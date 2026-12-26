<template>
  <section id="home" ref="scene" class="hero" :class="{ 'is-live': isLive }">
    <div ref="stage" class="hero-stage">
      <h1 class="visually-hidden">Mats Hazebroek, junior softwareontwikkelaar</h1>
      <div ref="portrait" class="hero-portrait">
        <img
          ref="photo"
          class="hero-photo"
          src="/images/mats-portrait-large.webp"
          alt="Portret van Mats Hazebroek"
          width="1520"
          height="2282"
          fetchpriority="high"
        />
      </div>
      <LetterWindow ref="letters" :shape="nameShape" />
      <div ref="introduction" class="hero-introduction">
        <p class="hero-role">
          Ik ben Mats Hazebroek, junior softwareontwikkelaar. Bij Terraindex bouw ik webapplicaties,
          in mijn eigen tijd de reisapp Wissel OV.
        </p>
        <a href="#projecten" class="button">Bekijk projecten</a>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import LetterWindow, { type LetterArea } from '@/components/LetterWindow.vue'
import { nameOnOneLine, nameOnTwoLines } from '@/data/letterShapes'
import { gsap, hasFinePointer, prefersReducedMotion, ScrollTrigger } from '@/utilities/motion'

const photoRatio = 2282 / 1520
const faceCenterX = 0.45
const eyeHeight = 0.275
const smileHeight = 0.33
const restingHeight = 0.3
const pointerReach = 18

export default defineComponent({
  name: 'Hero',
  components: {
    LetterWindow,
  },
  data() {
    return {
      nameShape: nameOnOneLine,
      isLive: !prefersReducedMotion,
      scrollProgress: 0,
      growth: 1,
      stageObserver: undefined as ResizeObserver | undefined,
      animations: undefined as gsap.Context | undefined,
    }
  },
  mounted() {
    this.stageObserver = new ResizeObserver(() => this.chooseShape())
    this.stageObserver.observe(this.$refs.stage as HTMLElement)
    this.chooseShape()
    if (prefersReducedMotion) return

    this.animations = gsap.context(() => {
      const follow = ({ progress }: { progress: number }) => {
        this.scrollProgress = progress
        this.draw()
      }
      ScrollTrigger.create({
        trigger: this.$refs.scene as HTMLElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: follow,
        onRefresh: follow,
      })
      if (window.scrollY === 0) this.enter()
    })
    if (hasFinePointer) window.addEventListener('pointermove', this.lookAtPointer)
  },
  beforeUnmount() {
    this.stageObserver?.disconnect()
    this.animations?.revert()
    window.removeEventListener('pointermove', this.lookAtPointer)
  },
  methods: {
    enter() {
      this.growth = 0
      gsap.to(this, {
        growth: 1,
        duration: 1.3,
        ease: 'expo.out',
        delay: 0.1,
        onUpdate: () => this.draw(),
      })
      gsap.from(this.$refs.photo as HTMLElement, { scale: 1.2, duration: 1.8, ease: 'expo.out' })
    },
    async chooseShape() {
      const stage = this.$refs.stage as HTMLElement
      this.nameShape = stage.offsetWidth < stage.offsetHeight ? nameOnTwoLines : nameOnOneLine
      await this.$nextTick()
      this.draw()
    },
    letterArea(): LetterArea {
      const stage = this.$refs.stage as HTMLElement
      const introduction = this.$refs.introduction as HTMLElement
      const margin = parseFloat(getComputedStyle(stage).paddingLeft)
      const width = stage.offsetWidth - margin * 2
      const availableHeight =
        stage.offsetHeight - introduction.offsetTop - introduction.offsetHeight - margin * 2
      const height = Math.min(
        (width / this.nameShape.width) * this.nameShape.height,
        availableHeight
      )

      return { left: margin, top: stage.offsetHeight - margin - height, width, height }
    },
    draw() {
      const stage = this.$refs.stage as HTMLElement | null
      if (!stage) return

      const area = this.letterArea()
      const part = (from: number, to: number) =>
        gsap.utils.clamp(0, 1, (this.scrollProgress - from) / (to - from))
      const photoWidth = Math.max(
        stage.offsetWidth * 1.16,
        (stage.offsetHeight / photoRatio) * 1.15
      )
      const photoHeight = photoWidth * photoRatio
      const focusHeight = prefersReducedMotion
        ? restingHeight
        : gsap.utils.interpolate(eyeHeight, smileHeight, part(0, 0.35))
      const letterTop = Math.min(area.top + area.height / 2 - focusHeight * photoHeight, area.top)
      const coveringTop = gsap.utils.clamp(stage.offsetHeight - photoHeight, 0, letterTop)

      gsap.set(this.$refs.portrait as HTMLElement, {
        width: photoWidth,
        x: stage.offsetWidth / 2 - faceCenterX * photoWidth,
        y: gsap.utils.interpolate(letterTop, coveringTop, part(0.18, 0.4)),
        autoAlpha: 1 - part(0.48, 0.66),
      })
      gsap.set(this.$refs.introduction as HTMLElement, { autoAlpha: 1 - part(0.16, 0.32) })
      gsap.set(stage, { visibility: this.scrollProgress === 1 ? 'hidden' : 'visible' })
      ;(this.$refs.letters as InstanceType<typeof LetterWindow>).open(
        part(0.2, 0.92),
        area,
        this.growth
      )
    },
    lookAtPointer(event: PointerEvent) {
      gsap.to(this.$refs.photo as HTMLElement, {
        x: (event.clientX / window.innerWidth - 0.5) * pointerReach * 2,
        y: (event.clientY / window.innerHeight - 0.5) * pointerReach * 2,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    },
  },
})
</script>

<style scoped lang="scss">
.hero {
  z-index: 2;
  margin-top: calc(var(--navigation-height) * -1);
  .hero-stage {
    position: relative;
    min-height: max(100svh, 34rem);
    padding: calc(var(--navigation-height) + 1.5rem) var(--page-margin) var(--page-margin);
    overflow: clip;
  }
  .hero-portrait {
    position: absolute;
    top: 0;
    left: 0;
    background: #d8d5d0;
  }
  .hero-portrait::after {
    position: absolute;
    inset: 28.5% 0 45% 63%;
    background: var(--photo-lift, transparent);
    mix-blend-mode: lighten;
    content: '';
  }
  .hero-photo {
    display: block;
    width: 100%;
    height: auto;
  }
  .hero-introduction {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.5rem;
  }
  .hero-role {
    max-width: 27em;
    margin: 0;
    font-size: clamp(1.125rem, 1.7vw, 1.625rem);
    font-weight: 500;
    line-height: 1.35;
    text-wrap: pretty;
  }
}
.hero.is-live {
  height: 300svh;
  margin-bottom: -100svh;
  pointer-events: none;
  .hero-stage {
    position: sticky;
    top: 0;
    height: 100svh;
  }
  .hero-introduction {
    pointer-events: auto;
  }
}
</style>
