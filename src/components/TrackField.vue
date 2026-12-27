<template>
  <svg
    ref="field"
    class="track-field"
    viewBox="0 0 1600 1000"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <path v-for="route in routes" :key="route.path" class="track" :d="route.path" />
    <path
      v-for="route in routes"
      :key="`train-${route.path}`"
      ref="trains"
      class="train"
      :d="route.path"
      :pathLength="routeLength"
      :stroke-dasharray="`${route.trainLength} ${routeLength * 2}`"
      :stroke-dashoffset="-route.startPosition * routeLength"
    />
  </svg>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { trackRoutes } from '@/data/trackRoutes'
import { gsap, prefersReducedMotion, ScrollTrigger } from '@/utilities/motion'

const routeLength = 1840
const scrollSpeedPerGear = 700
const highestGear = 6
const longestRide = Math.max(...trackRoutes.map((route) => route.duration))

export default defineComponent({
  name: 'TrackField',
  data() {
    return {
      routes: trackRoutes,
      routeLength,
      visibilityObserver: undefined as IntersectionObserver | undefined,
      animations: undefined as gsap.Context | undefined,
    }
  },
  mounted() {
    if (prefersReducedMotion) return

    this.animations = gsap.context(() => {
      const service = gsap.timeline({ paused: true })
      const trains = this.$refs.trains as SVGPathElement[]
      trains.forEach((train, index) => this.schedule(service, train, index))
      service.time(longestRide)
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (scroll) => {
          const gear = 1 + Math.abs(scroll.getVelocity()) / scrollSpeedPerGear
          service.timeScale(Math.max(service.timeScale(), Math.min(gear, highestGear)))
          gsap.to(service, { timeScale: 1, duration: 1.4, ease: 'power2.out', overwrite: true })
        },
      })
      this.visibilityObserver = new IntersectionObserver(([entry]) => {
        service.paused(!entry?.isIntersecting)
      })
      this.visibilityObserver.observe(this.$refs.field as SVGSVGElement)
    })
  },
  beforeUnmount() {
    this.visibilityObserver?.disconnect()
    this.animations?.revert()
  },
  methods: {
    schedule(service: gsap.core.Timeline, train: SVGPathElement, index: number) {
      const route = this.routes[index]
      if (!route) return

      const beforeStart = route.trainLength
      const afterEnd = -routeLength
      const [departure, arrival] = route.isReversed
        ? [afterEnd, beforeStart]
        : [beforeStart, afterEnd]
      const driven = route.isReversed ? 1 - route.startPosition : route.startPosition
      const ride = gsap.fromTo(
        train,
        { strokeDashoffset: departure },
        { strokeDashoffset: arrival, duration: route.duration, ease: 'none', repeat: -1 }
      )
      service.add(ride, longestRide - driven * route.duration)
    },
  },
})
</script>

<style scoped lang="scss">
.track-field {
  display: block;
  background: var(--color-background);
  .track,
  .train {
    fill: none;
    stroke: var(--color-track);
    stroke-width: 20;
  }
  .train {
    stroke: var(--color-train);
    stroke-width: 44;
    transition: stroke 0.5s;
  }
}
</style>
