<template>
  <section id="about" class="about">
    <div class="about-portrait">
      <img
        v-parallax="4"
        src="/images/mats-portrait.webp"
        srcset="/images/mats-portrait.webp 380w, /images/mats-portrait@2x.webp 760w"
        sizes="(max-width: 900px) 100vw, 45vw"
        alt="Mats Hazebroek lacht naar de camera"
        width="760"
        height="1141"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div class="about-text">
      <h2 v-reveal class="section-title display-title">Over mij</h2>
      <p v-reveal="80" class="lead-text">
        Ik ben derdejaars HBO ICT en werk als junior softwareontwikkelaar bij Terraindex. Ik leer
        het snelst waar theorie naast echte code staat.
      </p>
      <div v-reveal="160" class="about-details">
        <p>
          Bij Terraindex werk ik met Vue 3 en TypeScript aan een echte codebase: codereviews, pull
          requests en code die anderen straks moeten onderhouden. Op school bouw ik in een team aan
          een project in C# met .NET.
        </p>
        <p>
          Daarnaast werk ik aan eigen projecten, zoals Dots Development. Zo probeer ik technologieën
          uit die ik op school niet tegenkom en maak ik software waar anderen iets aan hebben.
        </p>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'About',
})
</script>

<style scoped lang="scss">
.about {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 5vw, 6rem);
  align-items: center;
  padding: calc(var(--navigation-height) + 1rem) var(--page-margin) clamp(5rem, 9vw, 9rem);
  background: var(--color-background);
  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
  .about-portrait {
    height: min(calc(100svh - var(--navigation-height) - 2rem), 64vw);
    min-height: 30rem;
    overflow: hidden;
    @media (max-width: 900px) {
      height: 118vw;
      max-height: 80svh;
      min-height: 0;
    }
    img {
      display: block;
      width: 100%;
      height: 108%;
      margin-top: -4%;
      object-fit: cover;
      object-position: 45% 22%;
    }
  }
  .lead-text {
    max-width: 30em;
    margin-top: clamp(1.5rem, 3vw, 2.5rem);
  }
  .about-details {
    max-width: 38em;
    margin-top: 1.5rem;
    font-size: clamp(1rem, 1.15vw, 1.125rem);
    line-height: 1.55;
    p {
      margin: 0 0 1rem;
      text-wrap: pretty;
    }
  }
}
</style>
