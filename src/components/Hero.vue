<template>
  <section id="home" ref="scene" class="hero" :class="{ 'is-live': isLive }">
    <div ref="stage" class="hero-stage">
      <h1 class="visually-hidden">Mats Hazebroek, junior softwareontwikkelaar</h1>
      <div ref="scenery" class="hero-scenery">
        <TrackField
          ref="tracks"
          class="hero-tracks is-inverted"
          :class="{ 'has-arrived': hasArrived }"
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
import TrackField from '@/components/TrackField.vue'
import { nameOnOneLine, nameOnTwoLines } from '@/data/letterShapes'
import { gsap, hasFinePointer, prefersReducedMotion, ScrollTrigger } from '@/utilities/motion'

const pointerReach = 18
const arrivalPoint = 0.85

export default defineComponent({
  name: 'Hero',
  components: {
    LetterWindow,
    TrackField,
  },
  data() {
    return {
      nameShape: nameOnOneLine,
      isLive: !prefersReducedMotion,
      scrollProgress: 0,
      growth: 1,
      hasArrived: false,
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
      const flight = part(0.12, 0.94)
      this.hasArrived = flight > arrivalPoint

      gsap.set(this.$refs.scenery as HTMLElement, { scale: 1 + flight * 0.35 })
      gsap.set(this.$refs.introduction as HTMLElement, { autoAlpha: 1 - part(0.08, 0.28) })
      ;(this.$refs.letters as InstanceType<typeof LetterWindow>).open(flight, area, this.growth)
    },
    lookAtPointer(event: PointerEvent) {
      gsap.to((this.$refs.tracks as InstanceType<typeof TrackField>).$el, {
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
  margin-top: calc(var(--navigation-height) * -1);
  .hero-stage {
    position: relative;
    min-height: max(100svh, 34rem);
    padding: calc(var(--navigation-height) + 1.5rem) var(--page-margin) var(--page-margin);
    overflow: clip;
  }
  .hero-scenery {
    position: absolute;
    inset: 0;
  }
  .hero-tracks {
    position: absolute;
    top: -3%;
    left: -3%;
    width: 106%;
    height: 106%;
  }
  .hero-tracks.has-arrived {
    --color-train: var(--color-accent);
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
    font-size: clamp(1.125rem, 1.5vw, 1.375rem);
    font-weight: 500;
    line-height: 1.35;
    text-wrap: pretty;
  }
}
.hero.is-live {
  height: 280svh;
  .hero-stage {
    position: sticky;
    top: 0;
    height: 100svh;
  }
}
</style>
