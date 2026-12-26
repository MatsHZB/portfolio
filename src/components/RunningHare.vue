<template>
  <div ref="body" class="hare" :class="{ 'is-alert': isAlert }" aria-hidden="true">
    <div ref="turner" class="hare-turner">
      <div class="hare-drawing hare-drawing-running" />
      <div v-if="looksUpAtRest" class="hare-drawing hare-drawing-alert" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { gsap } from '@/utilities/motion'

const restDelay = 450
const leapTilt = 9

export default defineComponent({
  name: 'RunningHare',
  props: {
    leaps: {
      type: Number,
      default: 4,
    },
    leapHeight: {
      type: Number,
      default: 0.55,
    },
    looksUpAtRest: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      lastProgress: 0,
      facing: 1,
      isAlert: this.looksUpAtRest,
      restTimer: 0,
    }
  },
  beforeUnmount() {
    window.clearTimeout(this.restTimer)
    gsap.killTweensOf(this.$refs.turner as HTMLElement)
  },
  methods: {
    run(progress: number, distance: number, surfaceOffset = 0): number {
      const body = this.$refs.body as HTMLElement
      const phase = gsap.utils.wrap(0, 1, progress * this.leaps)
      const airborne = 4 * phase * (1 - phase)

      gsap.set(body, {
        x: progress * distance,
        y: surfaceOffset * (1 - airborne) - airborne * body.offsetHeight * this.leapHeight,
        rotation: -leapTilt * Math.sin(phase * Math.PI * 2),
        scaleX: 0.9 + 0.1 * airborne,
      })
      this.face(progress)
      return 1 - airborne
    },
    face(progress: number) {
      if (progress === this.lastProgress) return

      const facing = progress > this.lastProgress ? 1 : -1
      this.lastProgress = progress
      this.waitForRest()
      if (facing === this.facing) return

      this.facing = facing
      gsap.to(this.$refs.turner as HTMLElement, {
        scaleX: facing,
        duration: 0.3,
        ease: 'power2.inOut',
        overwrite: true,
      })
    },
    waitForRest() {
      if (!this.looksUpAtRest) return

      window.clearTimeout(this.restTimer)
      this.isAlert = false
      this.restTimer = window.setTimeout(() => (this.isAlert = true), restDelay)
    },
    reset() {
      gsap.set([this.$refs.body, this.$refs.turner], { clearProps: 'transform' })
      this.lastProgress = 0
      this.facing = 1
    },
  },
})
</script>

<style scoped lang="scss">
.hare {
  aspect-ratio: 1650 / 478;
  transform-origin: 50% 80%;
  pointer-events: none;
  .hare-turner {
    position: relative;
    width: 100%;
    height: 100%;
  }
  .hare-drawing {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    background: var(--color-accent);
    mask: var(--hare-image) center / 100% 100% no-repeat;
    transition: opacity 0.12s;
  }
  .hare-drawing-running {
    --hare-image: url('/images/hare-running.webp');
    aspect-ratio: 1650 / 478;
  }
  .hare-drawing-alert {
    --hare-image: url('/images/hare-alert.webp');
    aspect-ratio: 1873 / 951;
    opacity: 0;
  }
}
.hare.is-alert {
  .hare-drawing-running {
    opacity: 0;
  }
  .hare-drawing-alert {
    opacity: 1;
  }
}
</style>
