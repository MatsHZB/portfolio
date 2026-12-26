<template>
  <section
    id="projecten"
    ref="scene"
    class="projects is-inverted"
    :class="{ 'is-live': isLive }"
    :style="{ '--travel': `${travel}px` }"
    @focusout="followFocusOutside"
  >
    <div class="projects-stage">
      <div ref="track" class="projects-track">
        <div class="projects-opening">
          <h2 class="projects-title display-title">Projecten</h2>
          <p class="projects-introduction">
            Een reisapp, scripts voor FiveM en de site die je nu bekijkt.
          </p>
        </div>
        <ProjectPanel
          v-for="project in projects"
          :key="project.id"
          :project="project"
          @focusin="showFocusedPanel"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ProjectPanel from '@/components/ProjectPanel.vue'
import { projects } from '@/data/projects'
import {
  gsap,
  prefersReducedMotion,
  roomForScenes,
  ScrollTrigger,
  smoothScrollTo,
} from '@/utilities/motion'

export default defineComponent({
  name: 'Projects',
  components: {
    ProjectPanel,
  },
  data() {
    return {
      projects,
      isLive: false,
      travel: 0,
      animations: undefined as gsap.MatchMedia | undefined,
    }
  },
  mounted() {
    if (prefersReducedMotion) return

    this.animations = gsap.matchMedia()
    this.animations.add(roomForScenes, () => this.startHorizontalScene())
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
      }
    },
    measureTravel() {
      const track = this.$refs.track as HTMLElement
      this.travel = track.scrollWidth - document.documentElement.clientWidth
      const scene = this.$refs.scene as HTMLElement
      scene.style.setProperty('--travel', `${this.travel}px`)
    },
    followFocusOutside() {
      requestAnimationFrame(() => {
        const focused = document.activeElement
        const isOutside = focused?.closest('main > section:not(#projecten)')
        if (!focused || !isOutside || !focused.matches(':focus-visible')) return

        const { top, height } = focused.getBoundingClientRect()
        smoothScrollTo(top + window.scrollY - (window.innerHeight - height) / 2)
      })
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
    padding: calc(var(--navigation-height) + 3rem) 0 clamp(5rem, 14vw, 9rem);
    overflow: clip;
  }
  .projects-track {
    display: flex;
    flex-direction: column;
    gap: clamp(5rem, 14vw, 9rem);
    padding: 0 var(--page-margin);
  }
  .projects-title {
    font-size: calc((100vw - var(--page-margin) * 2) / 4.2);
  }
  .projects-introduction {
    max-width: 22em;
    margin: 1.5rem 0 0;
    font-size: clamp(1.125rem, 1.7vw, 1.625rem);
    font-weight: 500;
    line-height: 1.35;
    text-wrap: balance;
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
    padding: var(--navigation-height) 0 0;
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
    font-size: min(16vw, 44svh);
  }
  .project-panel {
    --picture-height: min(calc(100svh - var(--navigation-height) - 4rem), 35vw);
    grid-template-columns: clamp(24rem, 33vw, 42rem) calc(
        var(--picture-height) * var(--picture-ratio)
      );
  }
}
</style>
