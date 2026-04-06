# Specify: FocusFlow

## Visió General
La plataforma "FocusFlow" és una web app basada en HTML i JavaScript Vanilla, empaquetada eventualment amb eines de construcció lleugeres si s'escau. L'aplicació ha de gestionar un llistat d'hàbits dinàmics de l'usuari interaccionant constantment amb el DOM i el `localStorage` del navegador intern.

## Arquitectura de l'Agrupació
- **`index.html`**: Presentació de la web, estructura semàntica.
- **`style.css`**: Dissenys, variables CSS, estils globals, classes d'estat ('completed', 'pulse').
- **`main.js`**: Controlador de DOM, estat (stat) i connexió amb LocalStorage.

## Casos d'Ús

### 1. Afegir un Hàbit
- **Actor:** Usuari
- **Acció:** Escriu a l'input principal i pitja el botó "+" o la tecla "Enter".
- **Resultat:** L'hàbit s'incorpora com el primer de la llista (LIFO). El comptador d'"Hàbits Totals" s'incrementa. L'usuari rep feedback visual. 

### 2. Completar un Hàbit
- **Actor:** Usuari
- **Acció:** Fa clic a un cercle/checkbox d'un hàbit actiu.
- **Resultat:** El cercle es posa de color verd de confirmació i l'hàbit es tatxa. El comptador de "Completats Avui" s'incrementa i polsa.

### 3. Eliminar un Hàbit
- **Actor:** Usuari
- **Acció:** Fa hover sobre un ítem i clica l'icona d'escombraries de color vermell.
- **Resultat:** L'element desapareix amb una transició suau, el node del DOM es destrueix i l'array en `localStorage` s'actualitza concomitantment.

## Requisits No Funcionals
- Totalment *responsive* per a pantalles des de 320px d'ample.
- Disseny sense llibreries externes depenents (com Bootstrap o Tailwind) tal com va sol·licitar l'usuari. Ús total de flexbox i grid.
- Ús de tipografies modernes i netes (Google Fonts - Outfit).
