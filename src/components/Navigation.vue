<template>
  <header class="navigation" :class="{ 'is-inverted': isOverInvertedSection }">
    <a href="#home" class="navigation-name" aria-label="Mats Hazebroek, naar boven"
      >Mats Hazebroek</a
    >
    <nav aria-label="Hoofdmenu">
      <ul class="navigation-menu">
        <li v-for="section in menuSections" :key="section.id" :class="`menu-item-${section.id}`">
          <a
            :href="`#${section.id}`"
            class="navigation-link"
            :aria-current="section.id === activeSectionId ? 'location' : undefined"
            >{{ section.label }}</a
          >
        </li>
      </ul>
    </nav>
    <ThemeToggle />
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import { activeSection, sections } from '@/utilities/activeSection'

export default defineComponent({
  name: 'Navigation',
  components: {
    ThemeToggle,
  },
  data() {
    return {
      menuSections: sections.filter((section) => section.id !== 'home'),
      isOverInvertedSection: false,
      sectionObserver: undefined as IntersectionObserver | undefined,
    }
  },
  computed: {
    activeSectionId(): string {
      return sections[activeSection.activeIndex]?.id ?? 'home'
    },
  },
  mounted() {
    const invertedSectionsBehind = new Set<Element>()
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) invertedSectionsBehind.add(target)
          else invertedSectionsBehind.delete(target)
        })
        this.isOverInvertedSection = invertedSectionsBehind.size > 0
      },
      { rootMargin: '-36px 0px -94% 0px' }
    )
    document
      .querySelectorAll('main > .is-inverted, .inverted-area')
      .forEach((section) => this.sectionObserver?.observe(section))
  },
  beforeUnmount() {
    this.sectionObserver?.disconnect()
  },
})
</script>

<style scoped lang="scss">
.navigation {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2.2vw, 2rem);
  height: var(--navigation-height);
  padding: 0 var(--page-margin);
  background: var(--color-background);
  color: var(--color-text);
  font-size: 1.0625rem;
  font-weight: 600;
  .navigation-name {
    margin-right: auto;
    color: inherit;
    text-decoration: none;
    white-space: nowrap;
  }
  .navigation-menu {
    display: flex;
    gap: clamp(1rem, 2.2vw, 2rem);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .navigation-link {
    display: block;
    padding: 0.6rem 0;
    color: inherit;
    text-decoration: none;
    text-decoration-thickness: 3px;
    text-underline-offset: 0.35em;
  }
  .navigation-link:hover,
  .navigation-link[aria-current] {
    text-decoration-line: underline;
  }
  .menu-item-about,
  .menu-item-vaardigheden {
    @media (max-width: 700px) {
      display: none;
    }
  }
  .menu-item-projecten {
    @media (max-width: 420px) {
      display: none;
    }
  }
}
</style>
