# Redesign prompt: portfolio in de geest van lenis.dev

Plak alles onder de streep in een nieuwe Claude Code sessie in deze repo.

---

Herontwerp mijn portfolio zodat het voelt als https://lenis.dev: groot, filmisch en gedragen door scroll. Nu oogt het te technisch: tags, kaders, dunne lijnen, kleine labels en nette blokken onder elkaar. Een bezoeker moet het willen blijven scrollen en binnen 10 seconden weten wie ik ben, wat ik bouw en hoe je contact opneemt. De doelgroep is recruiters en tech leads die een junior softwareontwikkelaar beoordelen.

## Skills

1. `/taste-skill:design-taste-frontend` heeft de leiding. Volg de volledige run voor een redesign van een pagina, met sector `personal-portfolio` en toon `bold`. De bestaande kleuren en lettertypes hoeven niet te blijven.
2. `/ui-ux-pro-max:ui-ux-pro-max` gebruik je als naslag voor GSAP-presets, toegankelijkheid en mobiel gedrag. Het kiest geen eigen stijl of palet.
3. `/steve-jobs-design-review` gebruik je aan het eind, op de screenshots, voor een eerlijk oordeel over wat weg kan.

Botst er iets, dan geldt: deze prompt, daarna taste-skill, daarna ui-ux-pro-max. De scènebibliotheek van taste-skill is in versie 2.1.5 nog leeg. Bouw de scrollscènes dus zelf, volgens `references/scenes.md` van die skill.

## Wat lenis.dev goed doet

Bekijk de site eerst zelf in de browser, van boven tot onder. Let op deze principes:

- **Eén enorm woord als opening.** Het logo vult de volle breedte, met weinig tekst eromheen.
- **Vaste kop, bewegende tekst.** Links blijft een grote kop staan terwijl rechts de argumenten voorbijkomen.
- **Horizontale galerij.** Verticaal scrollen schuift grote projectbeelden zijwaarts door het scherm.
- **Kleuromslag.** De pagina gaat tijdens het scrollen van bijna zwart naar licht, wat voelt als een nieuw hoofdstuk.
- **Eén beeld dat meereist.** Een 3D-hand keert terug en geeft de pagina een eigen gezicht.

Neem de principes over en niet de uitwerking. Kopieer dus niet het roze, de gotische letters, de hand, de gloed of de teksten. De genummerde kaarten (01, 02, 03) op lenis.dev wil ik juist niet.

## Techniek

- **Lenis** maakt alleen het scrollen vloeiend. Het maakt zelf geen animaties.
- **GSAP** doet alle animatie: ScrollTrigger voor de scrollscènes en SplitText voor tekst.
- **anime.js** voeg je niet toe. GSAP dekt alles wat hier nodig is, en een tweede animatiebibliotheek geeft extra laadtijd en dubbel werk.

Lenis en GSAP zijn al geïnstalleerd en aan elkaar gekoppeld in `src/utilities/motion.ts`. Behoud die koppeling met één animatielus. Zet er geen `autoRaf: true` naast, want dan loopt Lenis dubbel.

## Startpunt

- Stack: Vue 3 (Options API met `defineComponent`), TypeScript, Vite, SCSS. Draai eerst `npm install`.
- Maak een nieuwe branch `design/lenis-redesign` vanaf `main`.
- Op `origin/design/swiss-redesign` staat een eerder herontwerp. Neem daarvan alleen inhoud over: het project Wissel OV in `src/data/projects.ts`, de volgorde in `src/data/skills.ts` en bruikbare teksten. Neem het ontwerp niet over.
- Controleer de teksten over Wissel OV op tijd: volgens de projectdata start de test via TestFlight op 11 januari 2027, terwijl de hero op die branch zegt dat de app al in test is.
- Zet de afbeelding van Wissel OV lokaal in `public/images/` in plaats van te linken naar wisselov.nl.

## Opbouw

Dit is de richting. Wijk af als het gekozen idee iets sterkers oplevert, en leg dan uit waarom.

1. **Hero:** mijn naam zo groot als het scherm toelaat, één zin over wat ik doe, één duidelijke knop naar de projecten.
2. **Over mij:** vaste kop met tekst die ernaast voorbijkomt, en mijn portret groot in beeld.
3. **Projecten:** het hoogtepunt van de pagina. Een horizontale scène met grote beelden, Wissel OV als eerste. Titel, uitleg en link zijn direct zichtbaar, zonder omdraaikaarten.
4. **Vaardigheden:** grote typografie in plaats van rijen met tags.
5. **Contact:** kleuromslag en een groot slot, met e-mailadres, kopieerknop, LinkedIn en GitHub.

Kies één terugkerend beeld of motief dat echt van mij is, bijvoorbeeld uit mijn naam, Wissel OV of het stippenlogo van Dots Development. Dat vervult de rol die de hand op lenis.dev heeft.

## Dit wil ik niet meer zien

- Nummering zoals 01, 02, 03 of "Stap 1".
- Monospace letters, terminal- of codedecoratie en kleine labels boven koppen.
- Stippenraster, dunne scheidingslijnen, omlijnde kaders en rijen met tags.
- Gelijke kaarten naast elkaar, spotlight-effecten en omdraaikaarten.
- De stippenbalk rechts (`SectionIndicator`).
- Alleen maar hetzelfde fade-in-effect op elke sectie.

## Werkwijze

1. Lees de code en maak screenshots van de huidige site als beginpunt.
2. Werk drie richtingen uit. Geef per richting het idee in één zin, het terugkerende beeld, palet voor licht en donker, lettertypes, de hero en de twee of drie grote scrollscènes. Geef aan welke jij kiest.
3. **Stop en laat mij kiezen voordat je code schrijft.**
4. Bouw eerst de hero en de projectenscène. Laat screenshots zien en wacht op mijn akkoord.
5. Bouw daarna de rest, controleer en verbeter.

## Eisen

- Maximaal drie grote scrollscènes. Tussen de scènes is het rustig.
- Scrollen blijft van de bezoeker: geen vastgehouden scroll, geen laadscherm, en de navigatielinks komen op de juiste plek uit, ook rond vastgezette secties.
- Op mobiel krijgt elke scène een eigen, eenvoudigere versie die prettig werkt met de duim. Alles werkt vanaf 360px breed.
- Bij `prefers-reduced-motion` is alle inhoud zichtbaar in een gewone, stilstaande opmaak.
- Zonder werkende animatie blijft er geen tekst verborgen.
- Alles is met het toetsenbord te bedienen, focus is zichtbaar en contrast voldoet aan WCAG AA.
- Licht en donker thema blijven allebei werken, inclusief de kleuromslag.
- Animeer alleen `transform` en `opacity`, met `clip-path` als uitzondering binnen een scène. Ruim ScrollTriggers op bij `beforeUnmount`.
- Geen WebGL of Three.js, tenzij ik een richting kies die daarop gebouwd is.
- Verzin geen klanten, cijfers, reviews of projecten.

## Coderegels

- Geen comments in code.
- Alle zichtbare tekst in het Nederlands, zonder em dashes.
- SCSS zonder `&` en zonder lege regels.
- Volledige, duidelijke namen zonder afkortingen.
- Early returns in plaats van geneste if-statements.
- Behoud de Options API en de mappenstructuur. Verwijder componenten en packages die niet meer gebruikt worden.
- Niet committen of pushen tot ik daarom vraag.

## Klaar wanneer

- `npm run type-check`, `npm run lint` en `npm run build` slagen.
- `lint.mjs` en `inspect.mjs` van taste-skill geven 0 FAIL op de productieversie, op 1440, 768 en 390 pixels.
- `scenes.mjs` geeft geen problemen, als de scènes volgens de opzet van taste-skill gebouwd zijn. Controleer ze anders zelf met screenshots aan het begin, midden en eind.
- Je hebt alle screenshots zelf bekeken, in licht en donker, en de drie grootste kritiekpunten uit de review opgelost.
- Je levert screenshots van voor en na, plus een korte lijst van wat er veranderd is en wat nog beter kan.
