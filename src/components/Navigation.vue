<template>
  <header class="navigation">
    <a
      href="#home"
      class="navigation-name display-title"
      aria-label="Mats Hazebroek, naar boven"
      @click="closeMenu"
      >Mats Hazebroek</a
    >
    <nav aria-label="Hoofdmenu" class="navigation-main">
      <button
        ref="menuButton"
        type="button"
        class="menu-button"
        aria-controls="navigation-menu"
        :aria-expanded="isMenuOpen"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ isMenuOpen ? 'Sluit' : 'Menu' }}
      </button>
      <ul id="navigation-menu" class="navigation-menu" :class="{ 'is-open': isMenuOpen }">
        <li v-for="section in menuSections" :key="section.id" :class="`menu-item-${section.id}`">
          <a
            :href="`#${section.id}`"
            class="navigation-link"
            :aria-current="section.id === activeSectionId ? 'location' : undefined"
            @click="closeMenu"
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
      isMenuOpen: false,
    }
  },
  computed: {
    activeSectionId(): string {
      return sections[activeSection.activeIndex]?.id ?? 'home'
    },
  },
  mounted() {
    document.addEventListener('pointerdown', this.closeMenuFromOutside)
    document.addEventListener('keydown', this.closeMenuWithEscape)
  },
  beforeUnmount() {
    document.removeEventListener('pointerdown', this.closeMenuFromOutside)
    document.removeEventListener('keydown', this.closeMenuWithEscape)
  },
  methods: {
    closeMenu() {
      this.isMenuOpen = false
    },
    closeMenuWithEscape(event: KeyboardEvent) {
      if (!this.isMenuOpen || event.key !== 'Escape') return

      this.closeMenu()
      ;(this.$refs.menuButton as HTMLButtonElement).focus()
    },
    closeMenuFromOutside(event: PointerEvent) {
      if (this.$el.contains(event.target)) return

      this.isMenuOpen = false
    },
  },
})
</script>

<style scoped lang="scss">
.navigation {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: stretch;
  height: var(--navigation-height);
  padding-left: var(--page-margin);
  background: var(--color-background);
  color: var(--color-text);
  .navigation-name {
    display: flex;
    align-items: center;
    margin-right: auto;
    color: inherit;
    font-size: 1.625rem;
    @media (max-width: 359px) {
      font-size: 1.375rem;
    }
    letter-spacing: -0.015em;
    text-decoration: none;
    white-space: nowrap;
  }
  .navigation-main {
    display: flex;
  }
  .navigation-menu {
    display: flex;
    margin: 0;
    padding: 0;
    list-style: none;
    @media (max-width: 760px) {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      display: none;
      background: var(--color-background);
    }
  }
  .navigation-menu.is-open {
    @media (max-width: 760px) {
      display: block;
    }
  }
  .navigation-link,
  .menu-button {
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0 clamp(1rem, 1.7vw, 1.5rem);
    color: inherit;
    font-family: inherit;
    font-size: 1.0625rem;
    font-weight: 700;
    text-decoration: none;
    transition:
      background-color 0.2s,
      color 0.2s;
  }
  .navigation-link {
    @media (max-width: 760px) {
      height: 3.75rem;
      padding: 0 var(--page-margin);
      font-size: 1.375rem;
    }
  }
  .menu-button {
    display: none;
    border: 0;
    background: var(--color-surface);
    cursor: pointer;
    @media (max-width: 760px) {
      display: flex;
    }
  }
  .navigation-link:hover {
    background: var(--color-surface);
  }
  .navigation-link[aria-current] {
    background: var(--color-accent);
    color: var(--color-on-accent);
  }
  .navigation-link:focus-visible,
  .menu-button:focus-visible,
  .theme-toggle:focus-visible {
    outline-offset: -3px;
  }
  .navigation-link[aria-current]:focus-visible {
    outline-color: var(--color-on-accent);
  }
  .theme-toggle {
    width: var(--navigation-height);
    height: 100%;
  }
}
</style>
