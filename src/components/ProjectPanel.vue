<template>
  <article class="project-panel">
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
    <div class="project-picture">
      <img
        :src="picture.url"
        :srcset="picture.sourceSet"
        sizes="(max-width: 900px) 100vw, 62vw"
        :alt="project.imageDescription"
        :width="project.imageWidth"
        :height="project.imageHeight"
        decoding="async"
      />
    </div>
  </article>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Project, ProjectPicture } from '@/interfaces/project'
import { themeState } from '@/utilities/theme'

export default defineComponent({
  name: 'ProjectPanel',
  props: {
    project: {
      type: Object as PropType<Project>,
      required: true,
    },
  },
  computed: {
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
    background: #000000;
    @media (max-width: 900px) {
      order: -1;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
}
</style>
