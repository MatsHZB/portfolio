<template>
  <section id="vaardigheden" class="skills is-inverted">
    <div class="skills-opening">
      <h2 v-reveal class="section-title display-title">Vaardigheden</h2>
      <div v-reveal="80" class="skills-choice">
        <p id="workplace-question" class="lead-text">Waar gebruik ik wat?</p>
        <div class="workplaces" role="group" aria-labelledby="workplace-question">
          <button
            v-for="workplace in workplaces"
            :key="workplace.id"
            type="button"
            class="button is-quiet"
            :aria-pressed="workplace.id === chosenWorkplace"
            @click="choose(workplace.id)"
          >
            {{ workplace.label }}
          </button>
        </div>
      </div>
    </div>
    <div class="skill-categories">
      <div v-for="category in skills" :key="category.id" class="skill-category">
        <h3 class="skill-category-title">{{ category.title }}</h3>
        <ul class="skill-list">
          <li
            v-for="skill in category.items"
            :key="skill.name"
            class="skill"
            :class="{ 'is-elsewhere': isElsewhere(skill), 'is-chosen': isChosen(skill) }"
          >
            {{ skill.name }}
            <span v-if="isChosen(skill)" class="visually-hidden">, hoort bij je keuze</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { skills, workplaces } from '@/data/skills'
import type { Skill, Workplace } from '@/interfaces/skillCategory'

export default defineComponent({
  name: 'Skills',
  data() {
    return {
      skills,
      workplaces,
      chosenWorkplace: undefined as Workplace | undefined,
    }
  },
  methods: {
    choose(workplace: Workplace) {
      this.chosenWorkplace = this.chosenWorkplace === workplace ? undefined : workplace
    },
    isChosen(skill: Skill): boolean {
      return this.chosenWorkplace !== undefined && skill.usedAt.includes(this.chosenWorkplace)
    },
    isElsewhere(skill: Skill): boolean {
      return this.chosenWorkplace !== undefined && !this.isChosen(skill)
    },
  },
})
</script>

<style scoped lang="scss">
.skills {
  display: grid;
  gap: clamp(2rem, 3.5vw, 3.25rem);
  padding: calc(var(--navigation-height) + clamp(2rem, 3vw, 3rem)) var(--page-margin)
    clamp(4rem, 7vw, 7rem);
  .skills-opening {
    display: grid;
    gap: 1.25rem;
  }
  .skills-choice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem 2rem;
  }
  .workplaces {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .workplaces .button {
    min-height: 3rem;
    padding: 0 1.25rem;
    font-size: 1rem;
  }
  .skill-categories {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2rem clamp(1.5rem, 3vw, 3rem);
    @media (max-width: 760px) {
      grid-template-columns: minmax(0, 1fr);
      gap: 1.5rem;
    }
  }
  .skill-category-title {
    margin: 0 0 0.75rem;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.3;
  }
  .skill-list {
    display: grid;
    gap: 0.35rem;
    margin: 0;
    padding: 0;
    list-style: none;
    @media (max-width: 760px) {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1.1rem;
    }
  }
  .skill {
    font-size: clamp(1.1875rem, 1.6vw, 1.5rem);
    font-weight: 700;
    letter-spacing: -0.01em;
    word-spacing: 0.08em;
    line-height: 1.25;
    transition: color 0.3s;
  }
  .skill.is-chosen {
    color: var(--color-highlight);
  }
  .skill.is-elsewhere {
    color: var(--color-faded);
  }
}
</style>
