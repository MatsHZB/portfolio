<template>
  <section id="contact" class="section contact">
    <div class="container grid contact-layout">
      <div class="section-heading">
        <h2 class="section-title">Contact</h2>
      </div>
      <div class="contact-introduction">
        <p class="contact-question">Heb je een vraag, idee of wil je samenwerken?</p>
        <p class="contact-invitation">
          Of het nu gaat om een project, een vraag over mijn werk of gewoon even sparren over code:
          stuur gerust een bericht.
        </p>
      </div>
      <div class="contact-email">
        <span class="mono-label">E-mail</span>
        <a :href="`mailto:${emailAddress}`" class="contact-email-address">{{ emailAddress }}</a>
        <button type="button" class="contact-copy-button" @click="copyEmailAddress">
          <Check v-if="hasCopied" :size="16" aria-hidden="true" />
          <Copy v-else :size="16" aria-hidden="true" />
          <span aria-live="polite">{{
            hasCopied ? 'E-mailadres gekopieerd' : 'Kopieer e-mailadres'
          }}</span>
        </button>
      </div>
      <ul class="contact-links">
        <li v-for="link in socialLinks" :key="link.id">
          <a :href="link.url" v-bind="newTabAttributes(link)" class="contact-link">
            <component :is="brandIcons[link.id]" :size="20" aria-hidden="true" />
            <span class="contact-link-name">{{ link.name }}</span>
            <ArrowUpRight class="contact-link-arrow" :size="20" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-vue-next'
import { defineComponent, markRaw, type Component } from 'vue'
import { emailAddress, newTabAttributes, socialLinks } from '@/data/contactLinks'
import type { ContactLink } from '@/interfaces/contactLink'

const copiedLabelDuration = 2000

export default defineComponent({
  name: 'Contact',
  components: {
    ArrowUpRight,
    Check,
    Copy,
  },
  data() {
    return {
      emailAddress,
      socialLinks,
      brandIcons: { linkedin: markRaw(Linkedin), github: markRaw(Github) } as Partial<
        Record<ContactLink['id'], Component>
      >,
      hasCopied: false,
      copiedLabelTimer: 0,
    }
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
  .contact-introduction {
    grid-column: 1 / 8;
    margin-bottom: clamp(2.5rem, 6vw, 4.5rem);
    @media (max-width: 820px) {
      grid-column: 1 / -1;
    }
  }
  .contact-question {
    margin: 0 0 1.25rem;
    font-size: clamp(1.9rem, 4.2vw, 3.5rem);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.035em;
  }
  .contact-invitation {
    max-width: 46ch;
    margin: 0;
    color: var(--color-text-muted);
  }
  .contact-email {
    grid-column: 1 / 8;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    @media (max-width: 820px) {
      grid-column: 1 / -1;
      margin-bottom: 2.5rem;
    }
  }
  .contact-email-address {
    max-width: 100%;
    padding-bottom: 0.2rem;
    background: linear-gradient(var(--color-accent), var(--color-accent)) no-repeat left bottom / 0
      3px;
    color: var(--color-text);
    font-size: clamp(1.35rem, 3.4vw, 2.75rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    text-decoration: none;
    overflow-wrap: anywhere;
    transition:
      background-size var(--duration-medium) var(--ease-out),
      color var(--duration-fast);
  }
  .contact-email-address:hover {
    background-size: 100% 3px;
    color: var(--color-accent);
  }
  .contact-copy-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0.5rem 1rem;
    border: 1px solid var(--color-border);
    border-radius: 0;
    background: transparent;
    color: var(--color-text);
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition:
      border-color var(--duration-fast),
      transform var(--duration-fast) var(--ease-out);
  }
  .contact-copy-button:hover {
    border-color: var(--color-border-strong);
    transform: translateY(-2px);
  }
  .contact-copy-button:active {
    transform: scale(0.98);
  }
  .contact-links {
    grid-column: 9 / -1;
    grid-row: 2 / 4;
    align-self: end;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--color-border-strong);
    @media (max-width: 820px) {
      grid-column: 1 / -1;
      grid-row: auto;
    }
  }
  .contact-link {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    min-height: 4.5rem;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    font-size: 1.25rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    text-decoration: none;
    transition:
      color var(--duration-fast),
      padding-left var(--duration-medium) var(--ease-out);
  }
  .contact-link:hover {
    padding-left: 0.5rem;
    color: var(--color-accent);
  }
  .contact-link-name {
    flex: 1;
  }
  .contact-link-arrow {
    color: var(--color-accent);
    transition: transform var(--duration-fast) var(--ease-out);
  }
  .contact-link:hover .contact-link-arrow {
    transform: translate(3px, -3px);
  }
}
</style>
