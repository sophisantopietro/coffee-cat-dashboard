// Obtenemos la ubicación del usuario y luego hacemos una solicitud a la API de WeatherAPI para 
// obtener el clima actual y la previsión por hora. Luego, renderizamos esta información en el DOM.


// Función para obtener el clima actual y la previsión por hora
async function obtenerClima() {
    try {
        const { lat, lon } = await obtenerUbicacion();

        const url = `https://api.weatherapi.com/v1/forecast.json?key=3a43d0099e7147338af125635262911&q=${lat},${lon}&aqi=no&lang=es&days=2`;
        const res = await fetch(url);

        if (!res.ok) throw new Error(res.status);

        const data = await res.json();
        // Obtenemos las horas de la previsión del día actual y del siguiente
        //para mostrar la previsión por hora en el widget del clima
        const horas = data.forecast.forecastday.flatMap(dia => dia.hour);
        // Retornamos un objeto con la información del clima actual y la previsión por hora
        return {
            icono: data.current.condition.icon,
            estado: data.current.condition.text,
            precipitaciones: data.current.precip_mm,
            humedad: data.current.humidity,
            viento: data.current.wind_kph,
            temperatura: data.current.temp_c,
            localidad: data.location.name,
            pais: data.location.country,
            horas: horas,
            horaLocal: data.location.localtime
        };

    } catch (e) {
        console.error("No se pudo obtener el clima:", e);
        throw e;
    }
}

// Función para obtener la ubicación del usuario
function obtenerUbicacion() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error("La geolocalización no está disponible en este navegador."));
            return;
        }

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };
        // Obtenemos la ubicación del usuario y resolvemos la promesa con las coordenadas
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude, accuracy } = position.coords;

                resolve({
                    lat: latitude,
                    lon: longitude,
                    accuracy
                });
            },
            //Debo agregar error y precision 
            (error) => {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        reject(new Error("Has denegado el permiso de ubicación."));
                        break;

                    case error.POSITION_UNAVAILABLE:
                        reject(new Error("No se pudo determinar tu ubicación."));
                        break;

                    case error.TIMEOUT:
                        reject(new Error("Se agotó el tiempo para obtener tu ubicación."));
                        break;

                    default:
                        reject(new Error("Error desconocido al obtener la ubicación."));
                }
            },
            options
        );
    });
}
// Función para procesar la previsión por hora
// Función para procesar la previsión por hora
function previsionPorHora(horas, horaLocal) {

    // Obtenemos la fecha y hora actual hasta la hora (sin minutos)
    const horaActual = horaLocal.slice(0, 13);

    // Filtramos las horas iguales o posteriores a la hora actual
    const horasRestantes = horas.filter(hora => {
        return hora.time.slice(0, 13) >= horaActual;
    }).slice(0, 10);

    // Transformamos los datos que necesitamos para mostrar en el DOM
    const horasPrevision = horasRestantes.map(hora => {
        return {
            hora: hora.time.split(' ')[1],
            icono: hora.condition.icon,
            temperatura: hora.temp_c
        };
    });

    return horasPrevision;
}
// Función para cargar la previsión y renderizarla en el DOM
async function cargarPrevision() {
    const clima = await obtenerClima();
    const horas = previsionPorHora(clima.horas, clima.horaLocal);
    return { ...clima, horas };
}

// Función para renderizar el clima en el DOM
export default async function renderWeather() {
    try {
        const clima = await cargarPrevision();
        document.querySelector('#weather-location').textContent = `${clima.localidad}/${clima.pais}`;
        document.querySelector('#weather-condition').textContent = clima.estado;
        document.querySelector('#weather-icon').src = `https:${clima.icono}`;
        document.querySelector('#weather-temperature').textContent = `${clima.temperatura}°`;

        document.querySelector('#weather-precipitation').textContent = `Precipitación: ${clima.precipitaciones}mm`;
        document.querySelector('#weather-humidity').textContent = `Humedad: ${clima.humedad}%`;
        document.querySelector('#weather-wind').textContent = `Viento: ${clima.viento} km/h`;

        const hourlyForecastList = document.querySelector('#hourly-forecast-list');

        if (hourlyForecastList) {
            hourlyForecastList.innerHTML = clima.horas.map(hora => `<li class="forecast-hour">
        <span class="forecast-time">${hora.hora}</span>
        <img src="https:${hora.icono}" alt="Icono del clima" class="forecast-icon">
        <span class="forecast-temp">${hora.temperatura}°</span>
      </li>
    `).join('');
        }
    } catch (error) {
        console.error('No se pudo cargar el widget del clima:', error);
    }
}
