<template>
  <button
    type="button"
    class="theme-toggle"
    role="switch"
    :aria-checked="isDark"
    aria-label="Donkere modus"
    @click="toggleTheme"
  >
    <Sun v-if="isDark" :size="22" aria-hidden="true" />
    <Moon v-else :size="22" aria-hidden="true" />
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-right: -0.7rem;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  transition: transform 0.25s;
}
.theme-toggle:hover {
  transform: rotate(20deg);
}
.theme-toggle:active {
  transform: scale(0.9);
}
</style>
