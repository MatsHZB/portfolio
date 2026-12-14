<template>
  <section id="about" class="section about">
    <div class="container grid">
      <div class="section-heading">
        <h2 class="section-title">Over mij</h2>
      </div>
      <p class="about-statement">
        Ik leer het snelst waar theorie naast <span class="about-highlight">echte code</span> staat.
      </p>
      <ul class="about-places">
        <li v-for="place in places" :key="place.title" class="about-place">
          <h3>{{ place.title }}</h3>
          <p>{{ place.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'About',
  data() {
    return {
      places: [
        {
          title: 'Bij Terraindex',
          description:
            'Als junior softwareontwikkelaar werk ik met Vue 3 en TypeScript in een echte codebase: codereviews, pull requests en code die anderen straks moeten onderhouden.',
        },
        {
          title: 'Op school',
          description:
            'In mijn huidige schoolproject werk ik in een team aan een project in C# met .NET.',
        },
        {
          title: 'In eigen tijd',
          description:
            'Met Wissel OV en Dots Development experimenteer ik met technologie die ik niet tegenkom op school en bouw ik software waar anderen echt iets aan hebben.',
        },
      ],
    }
  },
})
</script>

<style scoped lang="scss">
.about {
  .about-statement {
    grid-column: 1 / 11;
    margin: 0 0 clamp(3rem, 8vw, 6rem);
    font-size: clamp(1.9rem, 4.6vw, 4rem);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.035em;
    @media (max-width: 820px) {
      grid-column: 1 / -1;
    }
  }
  .about-highlight {
    color: var(--color-accent);
  }
  .about-places {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: var(--grid-gap);
    margin: 0;
    padding: 0;
    list-style: none;
    @media (max-width: 820px) {
      grid-template-columns: 1fr;
    }
  }
  .about-place {
    padding: 1.25rem 0 1.5rem;
    border-top: 1px solid var(--color-border-strong);
    h3 {
      margin: 0 0 0.75rem;
    }
    p {
      max-width: 38ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  }
}
</style>
