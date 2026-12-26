<template>
  <footer class="footer">
    <div class="container footer-content">
      <p class="copyright">© {{ currentYear }} Mats Hazebroek</p>
      <p class="copyright">
        Hazen getekend door James Seymour (18e eeuw), Yale Center for British Art, CC0
      </p>
      <div class="footer-links">
        <a
          v-for="link in contactLinks"
          :key="link.id"
          :href="link.url"
          v-bind="newTabAttributes(link)"
          class="footer-link"
        >
          {{ link.name }}
        </a>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { contactLinks, newTabAttributes } from '@/data/contactLinks'

export default defineComponent({
  name: 'SiteFooter',
  data() {
    return {
      contactLinks,
      currentYear: new Date().getFullYear(),
    }
  },
  methods: {
    newTabAttributes,
  },
})
</script>

<style scoped lang="scss">
.footer {
  padding: 2rem 0;
  border-top: 3px solid var(--color-accent);
  background: var(--color-background-muted);
  .footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    @media (max-width: 640px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }
  }
  .copyright {
    font-size: 0.88rem;
    color: var(--color-text-muted);
    margin: 0;
  }
  .footer-links {
    display: flex;
    gap: 1.75rem;
    flex-wrap: wrap;
  }
  .footer-link {
    font-size: 0.88rem;
    color: var(--color-text-muted);
    text-decoration: none;
    padding-bottom: 1px;
    border-bottom: 1px solid transparent;
    transition:
      color 0.2s,
      border-color 0.2s;
  }
  .footer-link:hover {
    color: var(--color-accent);
    border-bottom-color: var(--color-accent);
  }
}
</style>
