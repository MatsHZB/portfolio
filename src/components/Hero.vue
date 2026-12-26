<template>
  <section id="home" ref="scene" class="hero" :class="{ 'is-live': isLive }">
    <div ref="stage" class="hero-stage">
      <div class="hero-introduction">
        <p class="hero-role">
          Ik ben Mats, junior softwareontwikkelaar. Bij Terraindex bouw ik webapplicaties, in mijn
          eigen tijd de reisapp Wissel OV.
        </p>
        <a href="#projecten" class="button">Bekijk projecten</a>
      </div>
      <div class="hero-monument">
        <RunningHare ref="hare" class="hero-hare" :leaps="3" :leap-height="0.35" />
        <h1 class="hero-name">
          <span class="visually-hidden">Mats Hazebroek</span>
          <span
            v-for="namePart in nameParts"
            :key="namePart"
            class="hero-name-part"
            aria-hidden="true"
          >
            <span
              v-for="(letter, letterIndex) in namePart"
              :key="letterIndex"
              ref="letters"
              class="hero-letter"
              >{{ letter }}</span
            >
          </span>
        </h1>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import RunningHare from '@/components/RunningHare.vue'
import { gsap, prefersReducedMotion, ScrollTrigger } from '@/utilities/motion'

const entranceStart = -1.3
const runEndsAt = 0.72
const deepestPress = 0.2

export default defineComponent({
  name: 'Hero',
  components: {
    RunningHare,
  },
  data() {
    return {
      nameParts: ['HAZE', 'BROEK'],
      isLive: !prefersReducedMotion,
      animations: undefined as gsap.Context | undefined,
      entrance: undefined as gsap.core.Timeline | undefined,
    }
  },
  mounted() {
    if (prefersReducedMotion) return

    this.animations = gsap.context(() => {
      ScrollTrigger.create({
        trigger: this.$refs.scene as HTMLElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: ({ progress }) => {
          this.entrance?.progress(1).kill()
          this.entrance = undefined
          this.run(Math.min(progress / runEndsAt, 1))
        },
        onRefresh: ({ progress }) => {
          if (!this.entrance) this.run(Math.min(progress / runEndsAt, 1))
        },
      })
      this.enter()
    })
  },
  beforeUnmount() {
    this.animations?.revert()
  },
  methods: {
    enter() {
      if (window.scrollY > 0) return

      const position = { progress: entranceStart }
      this.run(entranceStart)
      this.entrance = gsap
        .timeline({ onComplete: () => (this.entrance = undefined) })
        .from('.hero-letter', { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.035 }, 0)
        .to(
          position,
          {
            progress: 0,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => this.run(position.progress),
          },
          0.25
        )
    },
    run(progress: number) {
      const hare = this.$refs.hare as InstanceType<typeof RunningHare>
      const hareElement = hare.$el as HTMLElement
      const stageWidth = (this.$refs.stage as HTMLElement).offsetWidth
      const distance = stageWidth - hareElement.offsetLeft
      const letters = this.$refs.letters as HTMLElement[]
      const letterHeight = letters[0]?.offsetHeight ?? 0
      const momentum = Math.min(Math.abs(progress) * 12, 1)
      const phase = gsap.utils.wrap(0, 1, progress * 3)
      const contact = (1 - 4 * phase * (1 - phase)) * momentum
      const hareCenter = hareElement.offsetLeft + hareElement.offsetWidth / 2 + progress * distance

      hare.run(progress, distance, contact * deepestPress * letterHeight)
      letters.forEach((letter) => {
        const letterCenter = letter.offsetLeft + letter.offsetWidth / 2
        const nearness = Math.exp(
          -(((letterCenter - hareCenter) / (hareElement.offsetWidth * 0.4)) ** 2)
        )
        const isTopRow = letter.offsetTop === letters[0]?.offsetTop
        gsap.set(letter, { scaleY: isTopRow ? 1 - contact * nearness * deepestPress : 1 })
      })
    },
  },
})
</script>

<style scoped lang="scss">
.hero {
  z-index: 0;
  margin-top: calc(var(--navigation-height) * -1);
  background: var(--color-background);
  .hero-stage {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.5rem;
    min-height: 100svh;
    padding: calc(var(--navigation-height) + 1.5rem) var(--page-margin) var(--page-margin);
    overflow: clip;
    container-type: inline-size;
  }
  .hero-introduction {
    position: relative;
    z-index: 2;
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
  .hero-monument {
    position: relative;
    display: flex;
    flex-direction: column;
  }
  .hero-hare {
    position: relative;
    z-index: 1;
    width: min(58cqw, 115svh);
    margin-left: 21cqw;
    margin-bottom: -0.35rem;
    @media (max-width: 900px) {
      width: 86cqw;
      margin-left: 7cqw;
    }
  }
  .hero-name {
    display: flex;
    margin: 0;
    font-family: var(--font-display);
    font-size: calc(100cqw / 4.06);
    font-weight: 900;
    line-height: 0.8;
    letter-spacing: -0.01em;
    white-space: nowrap;
    clip-path: inset(-20% 0 0 0);
    @media (max-width: 900px) {
      flex-direction: column;
      gap: 0.05em;
      font-size: calc(100cqw / 2.31);
    }
  }
  .hero-letter {
    display: inline-block;
    transform-origin: 50% 100%;
  }
}
.hero.is-live {
  height: 270svh;
  margin-bottom: -100svh;
  @media (max-width: 900px) {
    height: 230svh;
  }
  .hero-stage {
    position: sticky;
    top: 0;
    height: 100svh;
    min-height: 34rem;
  }
}
</style>
