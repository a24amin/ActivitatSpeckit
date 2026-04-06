# Planning: FocusFlow

Aquest document estableix el procediment de pas per crear el projecte "FocusFlow". 

## Estructura i Organització 

El projecte fa servir només tecnologies core: HTML, CSS i JS per mantenir la minimalistes i enfocar els esforços en l'experiència visual. 

```
/
├─ index.html
├─ style.css
├─ main.js
├─ package.json
├─ README.md
├─ documentacio.md (per l'exportació a PDF)
└─ specs/
  ├─ foundations.md
  ├─ specify.md
  ├─ planning.md
  └─ tasks.md
```

## Decisions Tècniques
1. **Model de Dades temporal:** Evitem de moment la connexió a un servidor o Base de dades real (MongoDB/PostgreSQL). Usarem `localStorage` de forma unívoca perquè el projecte funcioni plenament com a prototip interactiu offline.
2. **Animacions Naturals:** Transicions fetes 100% amb CSS. Sense `framer-motion` o equivalents ni pes innecessari en els fitxers.
3. **Formatatge Visual:** Dues formes esfèriques de fons borroses (blur), sumat al `backdrop-filter: blur(x)` a la caixa davantera per fer l'efecte "Glass".

## Pas a Pas Implementació
- [x] Phase 1: Estructura HTML Semàntica i accessibilitat.
- [x] Phase 2: Construcció de Variable Themes en Vanilla CSS.
- [x] Phase 3: Creació de la UI i estilització de la lògica (Estats buits / plens).
- [x] Phase 4: Integració del `main.js` i els events de botons DOM (Event Listeners).
- [x] Phase 5: Generació de la documentació tècnica associada. 
