<template>
  <article class="project-panel" :class="{ 'is-square': isSquare }">
    <div class="project-text">
      <h3 class="project-title display-title">{{ project.title }}</h3>
      <p class="project-description">{{ project.description }}</p>
      <p class="project-details">{{ project.details }}</p>
      <p v-if="project.technologies.length > 0" class="project-details">
        Gemaakt met {{ technologySentence }}.
      </p>
      <div class="project-links">
        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="button"
          >Bekijk {{ project.title }}</a
        >
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="button"
          >Bekijk code op GitHub</a
        >
      </div>
    </div>
    <div ref="frame" class="project-picture">
      <img
        :src="picture.url"
        :srcset="picture.sourceSet"
        sizes="(max-width: 900px) 100vw, 62vw"
        :alt="project.imageDescription"
        :width="project.imageWidth"
        :height="project.imageHeight"
        decoding="async"
      />
      <LetterWindow v-if="opensFromLetter" ref="letter" :shape="initialShape" />
    </div>
  </article>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import LetterWindow from '@/components/LetterWindow.vue'
import { letterD, letterW, type LetterShape } from '@/data/letterShapes'
import type { Project, ProjectPicture } from '@/interfaces/project'
import { gsap, prefersReducedMotion } from '@/utilities/motion'
import { themeState } from '@/utilities/theme'

export default defineComponent({
  name: 'ProjectPanel',
  components: {
    LetterWindow,
  },
  props: {
    project: {
      type: Object as PropType<Project>,
      required: true,
    },
  },
  data() {
    return {
      opensFromLetter: !prefersReducedMotion,
    }
  },
  computed: {
    initialShape(): LetterShape {
      return this.project.title.startsWith('W') ? letterW : letterD
    },
    isSquare(): boolean {
      return this.project.imageWidth === this.project.imageHeight
    },
    picture(): ProjectPicture {
      if (themeState.theme === 'light' && this.project.lightThemePicture) {
        return this.project.lightThemePicture
      }
      return this.project.picture
    },
    technologySentence(): string {
      return new Intl.ListFormat('nl', { type: 'conjunction' }).format(this.project.technologies)
    },
  },
  methods: {
    openPicture(isMovingSideways: boolean) {
      const letter = this.$refs.letter as InstanceType<typeof LetterWindow> | undefined
      if (!letter) return

      const frame = this.$refs.frame as HTMLElement
      const { left, top } = frame.getBoundingClientRect()
      const viewportSize = isMovingSideways ? window.innerWidth : window.innerHeight
      const position = (isMovingSideways ? left : top) / viewportSize
      const progress = gsap.utils.clamp(0, 1, (0.92 - position) / 0.42)
      const height = frame.clientHeight
      const width = Math.min((height / letter.shape.height) * letter.shape.width, frame.clientWidth)
      letter.open(progress, { left: 0, top: 0, width, height })
    },
  },
})
</script>

<style scoped lang="scss">
.project-panel {
  --picture-ratio: 1.6;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  gap: clamp(1.5rem, 3.5vw, 4rem);
  align-items: center;
  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
  .project-title {
    font-size: clamp(3.25rem, min(6vw, 14svh), 8rem);
    @media (max-width: 900px) {
      font-size: clamp(3rem, 16.5vw, 9rem);
    }
  }
  .project-description {
    margin: clamp(1rem, 2.6svh, 1.75rem) 0 0;
    font-size: clamp(1.125rem, 1.5vw, 1.375rem);
    font-weight: 700;
    line-height: 1.3;
  }
  .project-details {
    max-width: 34em;
    margin: 0.75rem 0 0;
    font-size: clamp(1rem, 1.15vw, 1.125rem);
    line-height: 1.5;
    text-wrap: pretty;
  }
  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: clamp(1rem, 2.6svh, 1.75rem);
  }
  .project-picture {
    position: relative;
    aspect-ratio: var(--picture-ratio);
    overflow: hidden;
    @media (max-width: 900px) {
      order: -1;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}
.project-panel.is-square {
  --picture-ratio: 1;
}
</style>
