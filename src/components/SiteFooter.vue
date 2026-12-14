<template>
  <footer class="footer">
    <div class="container footer-content">
      <p class="mono-label footer-copyright">© {{ currentYear }} Mats Hazebroek</p>
      <ul class="footer-links">
        <li v-for="link in contactLinks" :key="link.id">
          <a :href="link.url" v-bind="newTabAttributes(link)" class="mono-label footer-link">
            {{ link.name }}
          </a>
        </li>
      </ul>
      <a href="#home" class="mono-label footer-link">Terug naar boven ↑</a>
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
  border-top: 1px solid var(--color-border-strong);
  .footer-content {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }
  .footer-copyright {
    margin: 0;
  }
  .footer-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0 1.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .footer-link {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    text-decoration: none;
    transition: color var(--duration-fast);
  }
  .footer-link:hover {
    color: var(--color-accent);
  }
}
</style>
