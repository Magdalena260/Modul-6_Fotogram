/* Bilder werden geladen aus HTML mit const als Variable und []als Array (liste) sachen müssen nicht neu geladen werden + 
die Bildertitel werden geladen für unsere Seite */

const IMAGE_PATHS = [
  "./img/alpaka.jpg",
  "./img/baeume.jpg",
  "./img/cafe.jpg",
  "./img/esel.jpg",
  "./img/kuehe.jpg",
  "./img/porto 3.jpg",
  "./img/porto bridge.jpg",
  "./img/porto2.jpg",
  "./img/seilbahn.jpg",
  "./img/talsperre.jpg",
  "./img/Teckel 1.jpg",
  "./img/Teckel 2.jpg",
  "./img/wald.jpg",
  "./img/wiese.jpg",
];

const IMAGE_TITLES = [
  "Alpaka",
  "Bäume",
  "Café",
  "Esel",
  "Kühe",
  "Porto 3",
  "Porto Bridge",
  "Porto 2",
  "Seilbahn",
  "Talsperre",
  "Teckel 1",
  "Teckel 2",
  "Wald",
  "Wiese",
];


/* Bilder werden geladen aus HTML mit const als Variable und []als Array (liste) + 
die Bildertitel werden geladen für unsere Seite 
alle Elemente aus unserer HTML Datei, die in Java eine Funktion haben sollen werden verknüpft
*/

const MAIN_CONTAINER = document.getElementById("main-container");
const OVERLAY = document.getElementById("overlay");
const OVERLAY_IMAGE = document.getElementById("overlay-image");
const OVERLAY_TITLE = document.getElementById("overlay-name");
const OVERLAY_COUNTER = document.getElementById("overlay-counter");


/*atuelles Bild in der Datei, was gezeigt wird */

let currentIndex = 0;


/*Bild der Galerie wird gernedert bzw. angezeigt*/

function initGallery() {
  renderGallery();
}


/*Galerie wird angewählt und alle kleinen Bilder (Thumbnails) werden beim laden gezeigt
let i zeigt uns dass alle Elemente durchlaufen werden von alleine, 
die ganze Galerie wird durchlaufen, nicht 2 bilder sondern alle
main gibt an, dass wir die bilder aus der html laden
let i 0 Startindex 0
Schleife läuft, solange i kleiner als die Anzahl der Bilder ist
i++ → nach jedem Durchlauf wird i um 1 erhöht
Vorteil: wir müssen nicht jedes Bild einzeln schreiben, die Schleife geht automatisch alle Bilder durch.
galleryHTML += renderThumbnail(i) fügt für jedes Bild den HTML-Code für das Thumbnail hinzu.
MAIN_CONTAINER.innerHTML = galleryHTML schreibt den gesamten HTML-Code in das Hauptcontainer-Element.

currentIndex = index speichert das angeklickte Bild.
updateOverlay() zeigt das Bild, den Titel und die Nummer an.
OVERLAY.style.display = "flex" → Overlay wird sichtbar.


*/

function renderGallery() {
  let galleryHTML = "";

  for (let i = 0; i < IMAGE_PATHS.length; i++) {
    galleryHTML += renderThumbnail(i);
  }

  MAIN_CONTAINER.innerHTML = galleryHTML;
}




/**
 * Erstellt ein Thumbnail kleine bilder .

${IMAGE_PATHS[index]} aktueller Bildpfad wird verwendet
${IMAGE_TITLES[index]}  Titel aktuelles Bild wird angezeigt
onclick="openOverlay(${index})" wenn man auf das Bild klickt, 
öffnet sich das Overlay für genau dieses Bild

 * @param {number} index
 * @returns {string}
 */

function renderThumbnail(index) {
  return `
    <figure>
      <img 
        src="${IMAGE_PATHS[index]}" 
        alt="${IMAGE_TITLES[index]}" 
        onclick="openOverlay(${index})">
    </figure>
  `;
}


/* Overlay wird geöffnet 
currentIndex = index speichert das angeklickte Bild.
updateOverlay() zeigt das Bild, den Titel und die Nummer an.
OVERLAY.style.display = "flex" Overlay wird sichtbar.*/

function openOverlay(index) {
  currentIndex = index;

  updateOverlay();

  OVERLAY.style.display = "flex";
}


/* Overlay schließen mit X*/

function closeOverlay() {
  OVERLAY.style.display = "none";
}


/* Overlay aktualisieren bzw. Durchgang der Daten möglich, 
die wir drin haben in der Tabelle
Ändert die Anzeige im Overlay: Bild, 
Alt-Text, Titel, Zähler (z. B. „3 / 14“).
currentIndex + 1 → damit Zähler bei 1 beginnt, nicht bei 0

*/

function updateOverlay() {

  OVERLAY_IMAGE.src = IMAGE_PATHS[currentIndex];

  OVERLAY_IMAGE.alt = IMAGE_TITLES[currentIndex];

  OVERLAY_TITLE.textContent = IMAGE_TITLES[currentIndex];

  OVERLAY_COUNTER.textContent =
    (currentIndex + 1) + " / " + IMAGE_PATHS.length;
}


/* Anzeige des nächsten Bildes der Galerie im Overlay
currentIndex++ nächstes Bild folgt und wird geöffnet
Wenn wir am letzten Bild sind (>= IMAGE_PATHS.length), fängt es wieder von vorne an.
Dann updateOverlay() → Overlay wird aktualisiert. */

function showNextImage() { 

  currentIndex++;

  if (currentIndex >= IMAGE_PATHS.length) {
    currentIndex = 0;
  }

  updateOverlay();
}


/* vorheriges Bild: current Inde geht ein Bild zurück innerhalb
der Galerie, >0 heißt bei Bild 1 gehen wir zum letzten Bild über*/

function showPreviousImage() {

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = IMAGE_PATHS.length - 1;
  }

  updateOverlay();
}


/*Seite starten mit dem Anfang (wir sehen die Overlays komplett) */

window.onload = initGallery;