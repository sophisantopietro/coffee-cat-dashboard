import frasesPorHorario from '../data/hourData.js';

const dateWatch = document.getElementById('date-watch');
const timeWatch = document.getElementById('time-watch');
let ultimaFrase = "";
const phraseWatch = document.getElementById('phrase-watch');

//Obtiene la fecha y hora actual.
function getHour() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return { hours, minutes, seconds, now };
}

//Actualiza el HTML con la fecha y la hora.
function setDateAndTime() {
    const { hours, minutes, seconds, now } = getHour();
    dateWatch.textContent = now.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    timeWatch.textContent = `${hours}:${minutes}:${seconds}`;
}

//Busca qué franja corresponde a la hora actual y devuelve sus frases.
function buscarFrasesPorHorario( hours, minutes) {
    const horaActual = `${hours}:${minutes}`;
    const frasesHorarioActual = frasesPorHorario.find(horario => horario.start <= horaActual && horario.end >= horaActual);
    return frasesHorarioActual ? frasesHorarioActual.frases : [];
}
//Elige una frase aleatoria y evita repetir la anterior.
function seleccionarFrase(frases) {
    if (!frases.length) return;

    let fraseAleatoria = "";
    while (fraseAleatoria === ultimaFrase && frases.length > 1) {
        fraseAleatoria = frases[
            Math.floor(Math.random() * frases.length)
        ];
    }
    if (fraseAleatoria !== ultimaFrase) {
        ultimaFrase = fraseAleatoria;
        // Aquí mostraría la frase en el HTML
        
        phraseWatch.textContent = fraseAleatoria;
    }
    
}
function actualizarFrase() {
    if (!phraseWatch) return;

    const { hours, minutes } = getHour();
    seleccionarFrase(buscarFrasesPorHorario(hours, minutes));
}

actualizarFrase();

setInterval(actualizarFrase, 5 * 60 * 1000); //Actualiza la frase cada 5 minutos


//Pone en marcha el reloj y controla cuándo actualizar las frases.
export default function callEverySecond() {
    setDateAndTime();
    setInterval(setDateAndTime, 1000);
}


