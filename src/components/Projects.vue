<template>
  <section id="projecten" class="section projects">
    <div class="container grid">
      <div class="section-heading">
        <h2 class="section-title">Projecten</h2>
      </div>
      <p class="projects-introduction">
        Van een reisapp die nu in test is tot scripts die servereigenaren elke dag draaien.
      </p>
      <div class="projects-list">
        <ProjectRow
          v-for="project in projects"
          :key="project.id"
          :project="project"
          :is-active="project.id === activeProjectId"
          @mouseenter="activeProjectId = project.id"
          @focusin="activeProjectId = project.id"
        />
      </div>
      <div class="projects-preview" aria-hidden="true">
        <div class="projects-preview-frame">
          <div
            v-for="project in projects"
            :key="project.id"
            class="projects-preview-image"
            :class="{
              'is-active': project.id === activeProjectId,
              'is-logo': project.imageFit === 'contain',
            }"
          >
            <img
              :src="project.imageUrl"
              :srcset="project.imageSourceSet"
              alt=""
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ProjectRow from '@/components/ProjectRow.vue'
import { projects } from '@/data/projects'

export default defineComponent({
  name: 'Projects',
  components: {
    ProjectRow,
  },
  data() {
    return {
      projects,
      activeProjectId: projects[0]?.id ?? 0,
    }
  },
})
</script>

<style scoped lang="scss">
.projects {
  .projects-introduction {
    grid-column: 1 / 8;
    margin: 0 0 clamp(2rem, 4vw, 3rem);
    font-size: clamp(1.25rem, 2.2vw, 1.6rem);
    line-height: 1.35;
    letter-spacing: -0.015em;
    @media (max-width: 820px) {
      grid-column: 1 / -1;
    }
  }
  .projects-list {
    grid-column: 1 / 8;
    border-top: 1px solid var(--color-border);
    @media (max-width: 820px) {
      grid-column: 1 / -1;
    }
  }
  .projects-preview {
    grid-column: 9 / -1;
    align-self: start;
    position: sticky;
    top: calc(var(--navigation-height) + 2rem);
    @media (max-width: 820px) {
      display: none;
    }
  }
  .projects-preview-frame {
    position: relative;
    aspect-ratio: 1200 / 630;
    overflow: hidden;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
  }
  .projects-preview-image {
    position: absolute;
    inset: 0;
    clip-path: inset(100% 0 0 0);
    transition: clip-path 0.7s var(--ease-out);
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: scale(1.08);
      transition: transform 0.9s var(--ease-out);
    }
  }
  .projects-preview-image.is-active {
    z-index: 1;
    clip-path: inset(0 0 0 0);
    img {
      transform: scale(1);
    }
  }
  .projects-preview-image.is-logo {
    background: #000;
    img {
      object-fit: contain;
      padding: 2rem;
    }
  }
}
</style>
