# Jana Ruch · Portfolio

Zweisprachiges Portfolio (Deutsch/Englisch) mit SvelteKit. Die Website enthält
 eine Homepage, eine Projektübersicht und eine Über-mich-Seite mit Lebenslauf.

Die Projektübersicht verlinkt auf separat gepflegte Websites:

- [calcPhysics](https://calcphysics.com/) — Physikrechner, Formeln und Theorie.
- [Elecalculate](https://elecalculate.com/) — Elektronik und Elektrotechnik;
  die Inhalte werden heute in calcPhysics weitergeführt.

Die vier interaktiven [Applets](https://jaduruch.github.io/applets/) sind ebenfalls als einzelne Projektkarten verlinkt.

Die Anwendungen selbst sind nicht Teil dieses Repositorys.

## Lokal entwickeln

Node.js ab 22.17 verwenden.

```sh
npm ci
npm run dev
```

## Prüfen und bauen

```sh
npm run check
npm run build
npm run preview
```

Der statische Build liegt in `build/`. Für eine Veröffentlichung unter einem
Unterpfad kann beim Build `BASE_PATH` gesetzt werden, beispielsweise `/portfolio`.

## Inhalte bearbeiten

- Profil und Projektlinks: `src/lib/config.ts`
- Deutsche und englische Texte sowie Ausbildung: `src/lib/portfolio-copy.ts`
- Gemeinsame Darstellung und Navigation: `src/lib/components/PortfolioPage.svelte`
