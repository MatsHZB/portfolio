<template>
  <section
    id="projecten"
    ref="scene"
    class="projects is-inverted"
    :class="{ 'is-live': isLive }"
    :style="{ '--travel': `${travel}px` }"
  >
    <div class="projects-stage">
      <div ref="track" class="projects-track">
        <div class="projects-opening">
          <h2 class="projects-title">Projecten</h2>
          <p class="projects-introduction">
            Een reisapp, scripts voor FiveM en de site die je nu bekijkt.
          </p>
        </div>
        <ProjectPanel
          v-for="project in projects"
          :key="project.id"
          ref="panels"
          :project="project"
          @focusin="showFocusedPanel"
        />
      </div>
      <div ref="field" class="projects-field">
        <RunningHare ref="hare" class="projects-hare" :leaps="leaps" looks-up-at-rest />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ProjectPanel from '@/components/ProjectPanel.vue'
import RunningHare from '@/components/RunningHare.vue'
import { projects } from '@/data/projects'
import {
  gsap,
  prefersReducedMotion,
  roomForScenes,
  ScrollTrigger,
  smoothScrollTo,
} from '@/utilities/motion'

const leapLength = 420

export default defineComponent({
  name: 'Projects',
  components: {
    ProjectPanel,
    RunningHare,
  },
  data() {
    return {
      projects,
      isLive: false,
      travel: 0,
      leaps: 5,
      animations: undefined as gsap.MatchMedia | undefined,
    }
  },
  mounted() {
    if (prefersReducedMotion) return

    this.animations = gsap.matchMedia()
    this.animations.add(roomForScenes, () => this.startHorizontalScene())
    this.animations.add(`not all and ${roomForScenes}`, () => this.startStackedScene())
  },
  beforeUnmount() {
    this.animations?.revert()
  },
  methods: {
    startHorizontalScene() {
      const scene = this.$refs.scene as HTMLElement
      const track = this.$refs.track as HTMLElement
      scene.classList.add('is-live')
      this.isLive = true
      this.measureTravel()
      ScrollTrigger.addEventListener('refreshInit', this.measureTravel)
      const move = ({ progress }: { progress: number }) => {
        gsap.set(track, { x: -progress * this.travel })
        this.runHare(progress)
      }
      ScrollTrigger.create({
        trigger: scene,
        start: 'top top',
        end: () => `+=${this.travel}`,
        onUpdate: move,
        onRefresh: move,
      })

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', this.measureTravel)
        gsap.set(track, { clearProps: 'transform' })
        this.isLive = false
        this.resetHare()
      }
    },
    startStackedScene() {
      this.leaps = 3
      const move = ({ progress }: { progress: number }) => this.runHare(progress)
      ScrollTrigger.create({
        trigger: this.$refs.field as HTMLElement,
        start: 'top bottom',
        end: 'bottom 15%',
        onUpdate: move,
        onRefresh: move,
      })

      return () => this.resetHare()
    },
    measureTravel() {
      const track = this.$refs.track as HTMLElement
      this.travel = track.scrollWidth - document.documentElement.clientWidth
      this.leaps = Math.max(Math.round(this.travel / leapLength), 1)
      const scene = this.$refs.scene as HTMLElement
      scene.style.setProperty('--travel', `${this.travel}px`)
    },
    runHare(progress: number) {
      const hare = this.$refs.hare as InstanceType<typeof RunningHare> | null
      if (!hare) return

      const field = this.$refs.field as HTMLElement
      const hareElement = hare.$el as HTMLElement
      const distance = field.clientWidth - hareElement.offsetWidth - hareElement.offsetLeft * 2
      hare.run(progress, distance)
    },
    resetHare() {
      const hare = this.$refs.hare as InstanceType<typeof RunningHare> | null
      hare?.reset()
    },
    showFocusedPanel(event: FocusEvent) {
      const target = event.target as HTMLElement
      if (!this.isLive || !target.matches(':focus-visible')) return

      const scene = this.$refs.scene as HTMLElement
      const panel = target.closest<HTMLElement>('.project-panel')
      if (!panel) return

      const margin = parseFloat(getComputedStyle(this.$refs.track as HTMLElement).paddingLeft)
      const sceneTop = scene.getBoundingClientRect().top + window.scrollY
      smoothScrollTo(sceneTop + Math.min(panel.offsetLeft - margin, this.travel))
    },
  },
})
</script>

<style scoped lang="scss">
.projects {
  scroll-margin-top: 0;
  .projects-stage {
    padding: calc(var(--navigation-height) + 3rem) 0 0;
    overflow: clip;
  }
  .projects-track {
    display: flex;
    flex-direction: column;
    gap: clamp(5rem, 14vw, 9rem);
    padding: 0 var(--page-margin);
  }
  .projects-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: calc((100vw - var(--page-margin) * 2) / 4.09);
    font-weight: 900;
    line-height: 0.8;
    letter-spacing: -0.01em;
    text-transform: uppercase;
  }
  .projects-introduction {
    max-width: 22em;
    margin: 1.5rem 0 0;
    font-size: clamp(1.125rem, 1.7vw, 1.625rem);
    font-weight: 500;
    line-height: 1.35;
    text-wrap: balance;
  }
  .projects-field {
    position: relative;
    display: flex;
    align-items: flex-end;
    height: clamp(9rem, 34vw, 16rem);
    padding: 0 var(--page-margin) 1.25rem;
  }
  .projects-hare {
    width: clamp(10rem, 44vw, 17rem);
  }
}
.projects.is-live {
  height: calc(100svh + var(--travel));
  .projects-stage {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    height: 100svh;
    padding-top: var(--navigation-height);
  }
  .projects-track {
    flex: 1;
    flex-direction: row;
    align-items: center;
    gap: clamp(4rem, 9vw, 10rem);
    width: max-content;
    min-height: 0;
  }
  .projects-title {
    font-size: min(17vw, 48svh);
  }
  .projects-field {
    flex: none;
    height: 20svh;
    padding-bottom: 1.5rem;
  }
  .projects-hare {
    width: min(19vw, 40svh);
  }
  .project-panel {
    --picture-height: min(calc(80svh - var(--navigation-height) - 2rem), 35vw);
    grid-template-columns: clamp(24rem, 33vw, 42rem) calc(
        var(--picture-height) * var(--picture-ratio)
      );
  }
}
</style>
