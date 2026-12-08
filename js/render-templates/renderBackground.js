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
    const selectedColor = background ? randomColor(background.colors) : null;
    return selectedColor;
}

function randomColor(colors) {
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
}
function updateBackground() {
    const backgroundColor = getCurrentBackground();
    if (backgroundColor) {
        document.body.style.background = backgroundColor;
    }
}
updateBackground(); 
setInterval(updateBackground, 15000); // Actualiza el fondo cada 15 segundos para reflejar cambios de hora y color.