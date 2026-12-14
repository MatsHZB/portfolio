<template>
  <section id="vaardigheden" class="section skills">
    <div class="container grid">
      <div class="section-heading">
        <h2 class="section-title">Vaardigheden</h2>
      </div>
      <p class="skills-introduction">
        Waar ik mee werk: op school, bij Terraindex en in eigen projecten.
      </p>
      <div class="skill-categories">
        <div v-for="category in skills" :key="category.id" class="skill-category">
          <h3>{{ category.title }}</h3>
          <ul class="skill-list">
            <li v-for="skill in category.items" :key="skill" class="skill">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { skills } from '@/data/skills'

export default defineComponent({
  name: 'Skills',
  data() {
    return {
      skills,
    }
  },
})
</script>

<style scoped lang="scss">
.skills {
  background: var(--color-surface);
  .skills-introduction {
    grid-column: 1 / 7;
    margin: 0 0 clamp(2.5rem, 5vw, 4rem);
    font-size: clamp(1.25rem, 2.2vw, 1.6rem);
    line-height: 1.35;
    letter-spacing: -0.015em;
    @media (max-width: 820px) {
      grid-column: 1 / -1;
    }
  }
  .skill-categories {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: var(--grid-gap);
    @media (max-width: 820px) {
      grid-template-columns: 1fr;
      row-gap: 2.5rem;
    }
  }
  .skill-category {
    h3 {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
      margin: 0;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--color-border-strong);
      font-size: 1.15rem;
    }
  }
  .skill-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .skill {
    padding: 0.7rem 0;
    border-bottom: 1px solid var(--color-border);
    font-size: 1rem;
    transition:
      color var(--duration-fast),
      padding-left var(--duration-medium) var(--ease-out);
  }
  .skill:hover {
    padding-left: 0.5rem;
    color: var(--color-accent);
  }
}
</style>
