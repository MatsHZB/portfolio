# Redesign prompt: portfolio Mats Hazebroek

Plak alles onder de streep in een nieuwe Claude Code sessie in deze repo.

---

Redesign mijn portfolio naar een compleet nieuwe visuele richting. Gebruik hiervoor twee skills, in deze volgorde:

1. `/ui-ux-pro-max:ui-ux-pro-max` voor de designbeslissingen: stijl, palet, font pairing, UX-richtlijnen en toegankelijkheid.
2. `/taste-skill:design-taste-frontend` voor de uitvoering en de eindcontrole: geen generieke "AI-look", één systeem, sterke hero, een of twee opvallende momenten, rustige micro-interacties en de finish gate in een echte browser.

## Context

- Stack: Vue 3 (Options API met `defineComponent`), TypeScript, Vite, SCSS, GSAP, Lenis, lucide-vue-next.
- Opbouw: `src/App.vue` met de secties Hero, About, Projects, Skills, Contact en SiteFooter. Data staat in `src/data/` (projects, skills, contactLinks), types in `src/interfaces/`.
- Huidige stijl: warm beige/terracotta palet, Inter, dot grid achtergrond, letter reveal, magnetische knoppen, spotlight cards, licht en donker thema.
- Doelgroep: recruiters en tech leads die een junior softwareontwikkelaar (Terraindex, HBO ICT) beoordelen. Ze moeten binnen 10 seconden weten wie ik ben, wat ik bouw en hoe ze contact opnemen.

## Opdracht

1. Lees eerst de bestaande componenten, `src/style.scss` en de data in `src/data/`.
2. Gebruik ui-ux-pro-max om drie verschillende designrichtingen voor te stellen. Geef per richting: naam, stijl, kleurpalet (licht en donker), font pairing, hero-concept en het opvallende moment. Geen van de drie mag lijken op de huidige beige/terracotta + dot grid stijl.
3. Stop en laat mij een richting kiezen voordat je code schrijft.
4. Bouw de gekozen richting volledig uit met design-taste-frontend:
   - Nieuwe design tokens in `src/style.scss` (primitive, semantic, component), voor licht en donker thema.
   - Herzie elke sectie: layout, typografie, ritme en motion. Componenten die niet meer passen bij de nieuwe richting mag je vervangen of verwijderen.
   - Houd de inhoud uit `src/data/` en de bestaande Nederlandse teksten, tenzij een tekst door het nieuwe ontwerp aantoonbaar beter kan. Stel nieuwe copy dan eerst voor.
   - Responsief vanaf 360px, toetsenbord bedienbaar, zichtbare focus states, contrast minimaal WCAG AA, `prefers-reduced-motion` gerespecteerd.
5. Controleer het resultaat in de browser met de dev server uit `.claude/launch.json`: desktop, mobiel, licht en donker. Los alles op wat de finish gate van design-taste-frontend afkeurt.
6. Draai `npm run type-check`, `npm run lint` en `npm run build`. Alles moet slagen.

## Harde regels

- Geen comments in code.
- Alle zichtbare tekst in het Nederlands.
- Geen em dashes, ook niet in copy.
- SCSS zonder `&` en zonder lege regels.
- Duidelijke, volledige namen voor variabelen, classes en functies. Geen afkortingen.
- Early returns in plaats van geneste if-statements.
- Blijf bij Vue Options API en de bestaande mappenstructuur.
- Niet committen of pushen tot ik daar expliciet om vraag.

## Oplevering

- Screenshots van elke sectie op desktop en mobiel, in licht en donker thema.
- Een korte lijst van wat er is veranderd per component, en welke componenten zijn verwijderd of toegevoegd.
