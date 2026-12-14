<template>
  <header class="navigation">
    <div class="container navigation-content">
      <span class="navigation-spacer" aria-hidden="true" />
      <nav class="navigation-scroll-area" aria-label="Hoofdmenu">
        <ul ref="menu" class="navigation-menu">
          <li v-for="section in menuSections" :key="section.id">
            <a
              ref="links"
              :href="`#${section.id}`"
              class="navigation-link"
              :class="{ 'is-active': section.id === activeSectionId }"
              :aria-current="section.id === activeSectionId ? 'location' : undefined"
            >
              {{ section.label }}
            </a>
          </li>
          <li
            class="navigation-underline"
            :class="{ 'is-placed': isUnderlinePlaced }"
            :style="underlineStyle"
            aria-hidden="true"
          />
        </ul>
      </nav>
      <ThemeToggle class="navigation-theme-toggle" />
    </div>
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
      underlineLeft: 0,
      underlineWidth: 0,
      isUnderlinePlaced: false,
      menuResizeObserver: undefined as ResizeObserver | undefined,
    }
  },
  computed: {
    activeSectionId(): string {
      return sections[activeSection.activeIndex]?.id ?? 'home'
    },
    underlineStyle(): Record<string, string> {
      return {
        width: `${this.underlineWidth}px`,
        transform: `translateX(${this.underlineLeft}px)`,
      }
    },
  },
  watch: {
    activeSectionId() {
      this.placeUnderline()
    },
  },
  mounted() {
    this.menuResizeObserver = new ResizeObserver(() => this.placeUnderline())
    this.menuResizeObserver.observe(this.$refs.menu as HTMLElement)
    this.placeUnderline()
    requestAnimationFrame(() => (this.isUnderlinePlaced = true))
  },
  beforeUnmount() {
    this.menuResizeObserver?.disconnect()
  },
  methods: {
    placeUnderline() {
      const links = (this.$refs.links as HTMLElement[] | undefined) ?? []
      const activeLink = links[this.menuSections.findIndex(({ id }) => id === this.activeSectionId)]
      const link = activeLink ?? links[0]
      if (!link) return

      this.underlineLeft = link.offsetLeft
      this.underlineWidth = activeLink ? link.offsetWidth : 0
    },
  },
})
</script>

<style scoped lang="scss">
.navigation {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--color-background) 88%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  .navigation-content {
    display: grid;
    grid-template-columns: 2.75rem minmax(0, 1fr) 2.75rem;
    align-items: center;
    gap: 0.75rem;
    height: var(--navigation-height);
    @media (max-width: 480px) {
      grid-template-columns: minmax(0, 1fr) 2.75rem;
    }
  }
  .navigation-spacer {
    @media (max-width: 480px) {
      display: none;
    }
  }
  .navigation-scroll-area {
    min-width: 0;
    justify-self: center;
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .navigation-scroll-area::-webkit-scrollbar {
    display: none;
  }
  .navigation-menu {
    position: relative;
    display: flex;
    gap: clamp(0.25rem, 2vw, 1.75rem);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .navigation-link {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    padding: 0.85rem 0.35rem;
    color: var(--color-text-muted);
    font-size: 0.92rem;
    font-weight: 500;
    white-space: nowrap;
    text-decoration: none;
    transition: color var(--duration-fast);
    @media (max-width: 480px) {
      padding-inline: 0.15rem;
      font-size: 0.8rem;
    }
  }
  .navigation-link:hover,
  .navigation-link.is-active {
    color: var(--color-text);
  }
  .navigation-underline {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background: var(--color-accent);
    pointer-events: none;
  }
  .navigation-underline.is-placed {
    transition:
      transform 0.45s cubic-bezier(0.65, 0, 0.35, 1),
      width 0.45s cubic-bezier(0.65, 0, 0.35, 1);
  }
  .navigation-theme-toggle {
    flex-shrink: 0;
  }
}
</style>
