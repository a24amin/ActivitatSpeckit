<div align="center">
  <h1>Projecte: FocusFlow (Web App amb IA)</h1>
  <p><strong>Activitat entrega aplicació feta amb IA (amb speckit)</strong></p>
  <p>Institut Pedralbes - Mòdul IA</p>
</div>

---

## 1. Explicació de les funcionalitats de l'aplicació

**FocusFlow** és un gestor dinàmic de tasques i hàbits diaris que es caracteritza per una interfície extremadament premium mitjançant l'ús del Glassmorphism (panells translúcids) i un Dark Mode acurat. No requereix connexió a internet per al seu funcionament operatiu, ja que desa les dades internament a través de `localStorage` del navegador intern, permetent rapidesa.

### Principals característiques i casos d'ús
- **Inserció Ràpida d'Hàbits**: Mitjançant el camp d'entrada i un clic al botó verd o polsant la tecla "Enter", els usuaris poden fixar nous objectius del dia.
- **Micro-animacions (Feedback UX)**: L'aplicació compta amb transicions suaus (el polsador per números actualitzats de "Completat"); a més de l'ús correcte d'animacions *slide-in* en afegir els ítems.
- **Gestió de la Finalització i Esborrat**: Fer clic damunt del cercle verd (Toggle) marcarà l'hàbit com completat; fent hover sobre un ítem i prement l'icona vermella d'escombraries es pot eliminar directament.

---

## 2. Captures de l'aplicació

A continuació, es mostren visualment exemples representatius de la seua usabilitat final. 

> *NOTA: A les imatges podem veure el funcionament per adaptar els hàbits i els estats visuals quan acabes o inicies hàbits nous.*

![Captura General Interfície](https://via.placeholder.com/800x450.png?text=FocusFlow+Pantalla+Principal)
*(Interfície principal amb Glassmorphism, colors accent i ombres fosques)*

![Captura Estat tasques completades](https://via.placeholder.com/800x450.png?text=FocusFlow+Tasques+Completades)
*(Estat mostrant elements interaccionats en verd)*

---

## 3. Procés d'especificació (Spec-Driven Development)

Hem utilitzat una metodologia semblant a **Speckit/OpenSpec** dissenyant tots els fitxers previs en la carpeta `/specs/` creant els contractes per permetre a la IA seguir la visió.

### a. Foundations
(Definició del context, objectius i abast)
A la fase *Foundations*, varem adonar-nos de la necessitat d'una eina pràctica de seguiment diari. L'objectiu clar va ser prioritzar l'aspecte visual ("simplicitat i premium"). L'abast de l'MVP es va concretar en funcionalitats essencials LIFO, sense usar frameworks complexos, mantenint només HTML/JS puros empaquetats per Vite.

### b. Specify
(Descripció funcional i comportament)
A la fase *Specify*, varem definir com els usuaris interactuaran: L'arquitectura va quedar en fitxers únics vinculats. Es van llistar els casos precisos: la introducció via "Enter" / Clic, marcar els checkbox verds en un clic, i esborrar al pas amb l'icó d'eliminar de pas. També s'hi va definir que no s'havien de posar llibreries externes depenents.

### c. Planning
(Organització i decisions tècniques)
A nivell tècnic es va pactar fer l'aplicació en 5 fases lineals (HTML -> CSS Themes -> UI Elements -> DOM Listeners Javascript -> Verificació). Es va decidir utilitzar variables de l'esquema general, utilitzar Vite com empaquetador temporal per facilitats en locals i apostar inicialment pel comportament de dades limitades via Web APIs locals (Local Storage).

---

## 4. Annex (Fitxers d'especificació)

S'adjunten aquí fragments integrats dels contractes rellevants (Carpeta `specs/`):

### Fragment de `tasks.md`
```markdown
- [x] Implementar estructura semàntica al fitxer index.html.
- [x] Afegir estils de Glassmorphism. Fons i contrast amb pseudo-elements.
- [x] Afegir estils dinàmics i classes (.completed, .pulse)
- [x] Crear una funció per renderitzar nous hàbits des del JavaScript generant codi natiu o utilitzant createElement.
- [x] Executar el parse i serialització JSON cap a localStorage.
```

### Fragment de `planning.md`
```markdown
1. Model de Dades temporal: Evitem de moment la connexió a un servidor o Base de dades real (MongoDB/PostgreSQL). Usarem localStorage de forma unívoca perquè el projecte funcioni plenament com a prototip interactiu offline.
2. Animacions Naturals: Transicions fetes 100% amb CSS. 
```
