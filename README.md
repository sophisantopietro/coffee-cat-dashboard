# Cat Coffee Dashboard

Un dashboard hecho con muchos mates, código y michis ☕🐈. Este proyecto reúne cuatro herramientas cotidianas en un mismo lugar, con una estética cálida y responsive. Cada herramienta también tiene su propia página.

Lo hice como proyecto final del primer módulo del bootcamp en **The Bridge**, poniendo en práctica HTML, CSS y JavaScript. Partí de los objetivos del Project Break y fui sumando detalles propios para que se sintiera más mío.

## ¿Qué puedes hacer?

- **Consultar la hora y la fecha:** reloj digital de 24 horas con actualización cada segundo y frases que cambian según la franja horaria.
- **Ver el clima:** consulta el clima actual y las próximas horas usando tu ubicación, con temperatura, estado del tiempo, precipitaciones, humedad y viento.
- **Generar contraseñas:** elige una longitud de 12 a 50 caracteres. Cada contraseña incluye mayúsculas, minúsculas, números y símbolos; también puedes copiarla.
- **Guardar enlaces favoritos:** añade un nombre y una URL, abre los enlaces en otra pestaña y elimina los que ya no necesites. Se conservan en el almacenamiento local del navegador.
- **Disfrutar fondos cambiantes:** imágenes de gatitos elegidas al azar según el momento del día, con transición entre fondos.

## Páginas

- [`index.html`](./index.html): dashboard principal con los cuatro widgets juntos.
- [`watch.html`](./watch.html): reloj y frases por horario.
- [`weather-dashboard.html`](./weather-dashboard.html): información del clima y previsión por hora.
- [`password-creator.html`](./password-creator.html): generador de contraseñas.
- [`link-dashboard.html`](./link-dashboard.html): listado de enlaces favoritos.

## Cómo probarlo en tu ordenador

Como el proyecto utiliza módulos de JavaScript, ábrelo desde un servidor local en lugar de abrir el HTML directamente como archivo:

1. Descarga o clona este repositorio.
2. Abre una terminal en la carpeta del proyecto.
3. Inicia un servidor local, por ejemplo:

   ```bash
   python3 -m http.server 8000
   ```

4. Visita [http://localhost:8000](http://localhost:8000).

Para consultar el clima, permite que el navegador acceda a tu ubicación y asegúrate de tener conexión a internet. Si no autorizas la ubicación, el widget no podrá obtener los datos.

## Publicado con GitHub Pages

https://sophisantopietro.github.io/coffee-cat-dashboard/

## Tecnologías y recursos

- HTML, CSS y JavaScript con módulos ES.
- `localStorage` para guardar los enlaces en el navegador.
- Geolocalización del navegador y [WeatherAPI](https://www.weatherapi.com/) para el clima.
- [Bootstrap Icons](https://icons.getbootstrap.com/) e imágenes alojadas externamente.

> **Nota sobre la API del clima:** la clave configurada en el código del navegador puede ser visible para quienes visiten el sitio. No la publiques como si fuera un secreto; revisa las opciones de seguridad y uso de tu cuenta de WeatherAPI.

## Estructura del proyecto

```
.
├── index.html
├── link-dashboard.html
├── password-creator.html
├── watch.html
├── weather-dashboard.html
├── css/
│   ├── reset.css
│   └── styles.css
└── js/
    ├── main.js
    ├── data/
    │   ├── backgroundData.js
    │   └── hourData.js
    ├── render-templates/
    │   ├── renderBackground.js
    │   ├── renderWatch.js
    │   ├── renderWeather.js
    │   └── templates.js
    └── utils/
        ├── links-saver.js
        └── password-generator.js
```

Un proyecto para seguir aprendiendo, probar ideas y hacer que hasta revisar el clima tenga un poquito de miauonda. 🐾
