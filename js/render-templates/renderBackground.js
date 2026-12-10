import backgrounds from "../data/backgroundData.js";

function getHour() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return { hours, minutes };
}

export default function getCurrentBackground() {
    const { hours, minutes } = getHour();
    const horaActual = `${hours}:${minutes}`;

    const background = backgrounds.find(bg => {
        return bg.start <= bg.end
            ? horaActual >= bg.start && horaActual <= bg.end
            : horaActual >= bg.start || horaActual <= bg.end;
    });
    const selectedImage = background ? randomBackground(background.images) : null;
    return selectedImage;
}

function randomBackground(images) {
    const randomIndex = Math.floor(Math.random() * images.length);

    return images[randomIndex];
}
// Creamos las dos capas del fondo
const backgroundContainer = document.createElement('div');
backgroundContainer.classList.add('background-container');

const layerOne = document.createElement('div');
const layerTwo = document.createElement('div');

layerOne.classList.add('background-layer');
layerTwo.classList.add('background-layer');

backgroundContainer.append(layerOne, layerTwo);
document.body.prepend(backgroundContainer);

// Guardamos las capas en un array
const layers = [layerOne, layerTwo];

let activeLayer = 0;

function updateBackground() {
    const backgroundUrl = getCurrentBackground();

    if (!backgroundUrl) return;

    // Elegimos la capa que no está visible
    const nextLayer = activeLayer === 0 ? 1 : 0;

    // Cargamos la nueva imagen
    layers[nextLayer].style.backgroundImage = `url("${backgroundUrl}")`;

    // Mostramos la nueva imagen
    layers[nextLayer].classList.add('active');

    // Ocultamos la imagen anterior
    layers[activeLayer].classList.remove('active');

    // Actualizamos la capa activa
    activeLayer = nextLayer;
}

updateBackground();

setInterval(updateBackground, 15000);