<template>
  <footer class="footer">
    <p class="copyright">© {{ currentYear }} Mats Hazebroek</p>
    <a href="#home" class="footer-link">Naar boven</a>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'SiteFooter',
  data() {
    return {
      currentYear: new Date().getFullYear(),
    }
  },
})
</script>

<style scoped lang="scss">
.footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.75rem var(--page-margin);
  background: var(--color-background);
  font-weight: 600;
  .copyright {
    margin: 0;
  }
  .footer-link {
    color: inherit;
    text-underline-offset: 0.3em;
  }
}
</style>
