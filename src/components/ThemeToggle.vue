<template>
  <button
    type="button"
    class="theme-toggle"
    role="switch"
    :aria-checked="isDark"
    aria-label="Donkere modus"
    @click="toggleTheme"
  >
    <Moon v-if="isDark" class="theme-toggle-icon" :size="18" aria-hidden="true" />
    <Sun v-else class="theme-toggle-icon" :size="18" aria-hidden="true" />
  </button>
</template>

<script lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { defineComponent } from 'vue'
import { themeState, toggleTheme } from '@/utilities/theme'

export default defineComponent({
  name: 'ThemeToggle',
  components: {
    Moon,
    Sun,
  },
  computed: {
    isDark(): boolean {
      return themeState.theme === 'dark'
    },
  },
  methods: {
    toggleTheme,
  },
})
</script>

<style scoped lang="scss">
.theme-toggle {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 0;
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
  transition:
    border-color var(--duration-fast),
    color var(--duration-fast);
  .theme-toggle-icon {
    transition: transform var(--duration-medium) var(--ease-out);
  }
}
.theme-toggle:hover {
  border-color: var(--color-border-strong);
}
.theme-toggle:hover .theme-toggle-icon {
  transform: rotate(45deg);
}
</style>
