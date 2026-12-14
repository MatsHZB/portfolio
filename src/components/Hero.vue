<template>
  <section id="home" ref="hero" class="hero" :style="{ top: `${stickyTop}px` }">
    <div ref="content" class="container hero-content">
      <div class="hero-main">
        <figure class="hero-portrait hero-enter">
          <img
            src="/images/mats-portrait.webp"
            srcset="/images/mats-portrait.webp 1x, /images/mats-portrait@2x.webp 2x"
            alt="Portret van Mats Hazebroek"
            width="380"
            height="570"
            fetchpriority="high"
            decoding="async"
          />
        </figure>
        <LetterReveal tag="h1" :letter-delay="35" :duration="0.9">Mats Hazebroek</LetterReveal>
        <p class="hero-role hero-enter" style="--enter-delay: 0.4s">
          Junior softwareontwikkelaar met een voorkeur voor frontend.
        </p>
        <p class="hero-introduction hero-enter" style="--enter-delay: 0.5s">
          Bij Terraindex bouw ik webapplicaties met Vue en TypeScript. In mijn eigen tijd maak ik
          Wissel OV, een reisapp voor het OV die nu in test is op iPhone.
        </p>
        <div class="hero-buttons hero-enter" style="--enter-delay: 0.6s">
          <a href="#projecten" class="button button-primary">
            Bekijk projecten
            <ArrowDown class="button-icon" :size="18" aria-hidden="true" />
          </a>
          <a :href="`mailto:${emailAddress}`" class="button button-secondary"> Stuur een e-mail </a>
        </div>
      </div>
      <dl class="hero-facts hero-enter" style="--enter-delay: 0.75s">
        <div v-for="fact in facts" :key="fact.label" class="hero-fact">
          <dt class="mono-label">{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import { defineComponent } from 'vue'
import LetterReveal from '@/components/LetterReveal.vue'
import { emailAddress } from '@/data/contactLinks'
import { gsap, prefersReducedMotion } from '@/utilities/motion'

export default defineComponent({
  name: 'Hero',
  components: {
    ArrowDown,
    LetterReveal,
  },
  data() {
    return {
      emailAddress,
      stickyTop: 0,
      heroResizeObserver: undefined as ResizeObserver | undefined,
      coverAnimation: undefined as gsap.Context | undefined,
      facts: [
        { label: 'Werk', value: 'Terraindex' },
        { label: 'Studie', value: 'HBO ICT, jaar 3' },
        { label: 'Stack', value: 'Vue 3, TypeScript, SCSS' },
        { label: 'Eigen project', value: 'Wissel OV' },
      ],
    }
  },
  mounted() {
    const hero = this.$refs.hero as HTMLElement
    this.heroResizeObserver = new ResizeObserver(() => this.placeStickyTop())
    this.heroResizeObserver.observe(hero)
    window.addEventListener('resize', this.placeStickyTop)
    this.placeStickyTop()
    if (prefersReducedMotion) return

    this.coverAnimation = gsap.context(() => {
      gsap.to(this.$refs.content as HTMLElement, {
        scale: 0.92,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: hero.nextElementSibling,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      })
    }, hero)
  },
  beforeUnmount() {
    this.heroResizeObserver?.disconnect()
    window.removeEventListener('resize', this.placeStickyTop)
    this.coverAnimation?.revert()
  },
  methods: {
    placeStickyTop() {
      const hero = this.$refs.hero as HTMLElement | undefined
      if (!hero) return

      const navigationHeight = document.querySelector('.navigation')?.clientHeight ?? 0
      this.stickyTop = Math.min(navigationHeight, window.innerHeight - hero.offsetHeight)
    },
  },
})
</script>

<style scoped lang="scss">
.hero {
  position: sticky;
  z-index: 0;
  display: flex;
  min-height: calc(100svh - var(--navigation-height));
  padding: clamp(2rem, 5vw, 3.5rem) 0 clamp(1.5rem, 3vw, 2.5rem);
  @media (prefers-reduced-motion: reduce) {
    position: relative;
  }
  .hero-content {
    display: flex;
    flex-direction: column;
    width: 100%;
    transform-origin: center top;
  }
  .hero-main {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-block: auto;
    padding-bottom: clamp(2rem, 5vw, 3.5rem);
    text-align: center;
  }
  .hero-portrait {
    width: clamp(6.5rem, 12vw, 9rem);
    margin: 0 0 clamp(1.25rem, 3vw, 2rem);
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 50%;
    background: var(--color-border);
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
      filter: grayscale(1) contrast(1.05);
      transition:
        filter var(--duration-medium),
        transform 0.6s var(--ease-out);
    }
  }
  .hero-portrait:hover img {
    filter: grayscale(0);
    transform: scale(1.03);
  }
  h1 {
    margin: 0 0 clamp(1rem, 2vw, 1.5rem);
    font-size: clamp(3rem, 9.5vw, 9rem);
    font-weight: 600;
    line-height: 0.92;
    letter-spacing: -0.055em;
    text-wrap: balance;
  }
  .hero-role {
    margin: 0 0 0.5rem;
    font-size: clamp(1.125rem, 1.8vw, 1.375rem);
    font-weight: 600;
  }
  .hero-introduction {
    max-width: 46ch;
    margin: 0 0 1.75rem;
    color: var(--color-text-muted);
    font-size: clamp(1.0625rem, 1.5vw, 1.2rem);
    text-wrap: pretty;
  }
  .hero-buttons {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    @media (max-width: 640px) {
      width: 100%;
    }
  }
  .hero-facts {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: var(--grid-gap);
    margin: 0;
    border-top: 1px solid var(--color-border-strong);
    text-align: center;
    @media (max-width: 820px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .hero-fact {
    padding-top: 0.9rem;
    @media (max-width: 820px) {
      padding-bottom: 0.9rem;
    }
    dt {
      margin-bottom: 0.25rem;
    }
    dd {
      margin: 0;
      font-weight: 500;
    }
  }
  .hero-enter {
    animation: hero-enter 0.8s var(--ease-out) both;
    animation-delay: var(--enter-delay, 0s);
  }
}
@keyframes hero-enter {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
