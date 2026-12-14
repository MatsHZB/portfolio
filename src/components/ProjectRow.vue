<template>
  <article class="project-row" :class="{ 'is-active': isActive }">
    <div class="project-row-image" :class="{ 'is-logo': project.imageFit === 'contain' }">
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
    <h3 class="project-row-title">{{ project.title }}</h3>
    <p class="project-row-description">{{ project.description }}</p>
    <p v-if="project.details" class="project-row-details">{{ project.details }}</p>
    <ul
      v-if="project.technologies.length > 0"
      class="project-row-technologies"
      aria-label="Technologieën"
    >
      <li v-for="technology in project.technologies" :key="technology" class="mono-label">
        {{ technology }}
      </li>
    </ul>
    <div class="project-row-links">
      <a
        v-if="project.githubUrl"
        :href="project.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="project-row-link"
      >
        Code op GitHub
        <ArrowUpRight class="project-row-icon icon-external" :size="16" aria-hidden="true" />
      </a>
      <a
        v-if="project.demoUrl"
        :href="project.demoUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="project-row-link"
      >
        Bekijk website
        <ArrowUpRight class="project-row-icon icon-external" :size="16" aria-hidden="true" />
      </a>
    </div>
  </article>
</template>

<script lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { defineComponent, type PropType } from 'vue'
import type { Project } from '@/interfaces/project'

export default defineComponent({
  name: 'ProjectRow',
  components: {
    ArrowUpRight,
  },
  props: {
    project: {
      type: Object as PropType<Project>,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
  },
})
</script>

<style scoped lang="scss">
.project-row {
  position: relative;
  padding: clamp(1.5rem, 3vw, 2.25rem) 0;
  border-bottom: 1px solid var(--color-border);
  .project-row-image {
    display: none;
    aspect-ratio: 1200 / 630;
    margin-bottom: 1.25rem;
    overflow: hidden;
    background: var(--color-surface);
    @media (max-width: 820px) {
      display: block;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .project-row-image.is-logo {
    background: #000;
    img {
      object-fit: contain;
      padding: 1.5rem;
    }
  }
  .project-row-title {
    margin: 0;
    font-size: clamp(1.75rem, 3.6vw, 3rem);
    letter-spacing: -0.04em;
    transition:
      color var(--duration-fast),
      transform var(--duration-medium) var(--ease-out);
  }
  .project-row-description {
    margin: 0.75rem 0 0.75rem;
    font-weight: 500;
  }
  .project-row-technologies {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1rem;
    margin: 0 0 1.25rem;
    padding: 0;
    list-style: none;
  }
  .project-row-details {
    max-width: 60ch;
    margin: 0 0 1.25rem;
    color: var(--color-text-muted);
  }
  .project-row-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.5rem;
  }
  .project-row-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    background: linear-gradient(currentColor, currentColor) no-repeat left calc(100% - 0.6rem) / 0
      1px;
    color: var(--color-text);
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition:
      background-size var(--duration-medium) var(--ease-out),
      color var(--duration-fast);
  }
  .project-row-link:hover {
    background-size: 100% 1px;
    color: var(--color-accent);
  }
  .project-row-icon {
    flex-shrink: 0;
    transition: transform var(--duration-fast) var(--ease-out);
  }
  .project-row-link:hover .icon-external {
    transform: translate(2px, -2px);
  }
}
.project-row.is-active .project-row-title {
  color: var(--color-accent);
  @media (min-width: 821px) {
    transform: translateX(0.5rem);
  }
}
</style>
