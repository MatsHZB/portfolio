<template>
  <section id="contact" class="contact">
    <div v-reveal class="contact-opening">
      <h2 class="section-title display-title">Contact</h2>
      <p class="contact-invitation">
        Heb je een vraag, een idee of wil je even sparren over code? Stuur gerust een bericht.
      </p>
    </div>
    <div v-reveal="80" class="contact-details">
      <a :href="`mailto:${emailAddress}`" class="email-address">{{ emailAddress }}</a>
      <div class="contact-actions">
        <button type="button" class="button" @click="copyEmailAddress">
          <span aria-live="polite">{{ copyLabel }}</span>
        </button>
        <a
          v-for="link in socialLinks"
          :key="link.id"
          :href="link.url"
          v-bind="newTabAttributes(link)"
          class="button is-quiet"
          >{{ link.name }}</a
        >
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { emailAddress, newTabAttributes, socialLinks } from '@/data/contactLinks'

const copiedLabelDuration = 2000

export default defineComponent({
  name: 'Contact',
  data() {
    return {
      emailAddress,
      socialLinks,
      hasCopied: false,
      copiedLabelTimer: 0,
    }
  },
  computed: {
    copyLabel(): string {
      return this.hasCopied ? 'Adres gekopieerd' : 'Kopieer mailadres'
    },
  },
  beforeUnmount() {
    window.clearTimeout(this.copiedLabelTimer)
  },
  methods: {
    newTabAttributes,
    async copyEmailAddress() {
      window.clearTimeout(this.copiedLabelTimer)
      this.hasCopied = await navigator.clipboard.writeText(emailAddress).then(
        () => true,
        () => false
      )
      this.copiedLabelTimer = window.setTimeout(() => {
        this.hasCopied = false
      }, copiedLabelDuration)
    },
  },
})
</script>

<style scoped lang="scss">
.contact {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 2rem clamp(2rem, 5vw, 6rem);
  align-items: end;
  padding: clamp(4rem, 8vw, 7rem) var(--page-margin);
  background: var(--color-background);
  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
  .contact-invitation {
    max-width: 30em;
    margin: 1.25rem 0 0;
    font-size: clamp(1rem, 1.15vw, 1.125rem);
    line-height: 1.55;
    text-wrap: pretty;
  }
  .email-address {
    display: inline-block;
    padding: 0.25rem 0;
    color: inherit;
    font-size: clamp(1.25rem, 2.2vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    text-decoration-thickness: 2px;
    text-underline-offset: 0.25em;
  }
  .email-address:hover {
    text-decoration-thickness: 4px;
  }
  .contact-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1.25rem;
  }
  .contact-actions .button {
    min-height: 3rem;
    padding: 0 1.25rem;
    font-size: 1rem;
  }
}
</style>
