export const header = (showBackButton = true) => `
    <div class="header-container">
        ${showBackButton ? `
            <a href="index.html" class="back-link" aria-label="Volver al inicio">
                <img src="https://img.icons8.com/?size=100&id=Cms5uwUISB0S&format=png&color=FFFFFF"
                    alt="Volver al inicio" class="back-icon">
            </a>
        ` : ''}

        <a href="index.html" class="brand">
            <img src="https://img.icons8.com/?size=100&id=121409&format=png&color=FFFFFF"
                alt="Cat Coffee logo" class="brand-logo">
            <span class="brand-name">Cat Coffee</span>
            <img src="https://img.icons8.com/?size=100&id=9199&format=png&color=FFFFFF"
                alt="" class="brand-paw">
        </a>

        <p class="brand-tagline">
            Good vibes, good code.
            <img src="https://img.icons8.com/?size=100&id=rHtzZQlZyado&format=png&color=FFFFFF"
                alt="" class="tagline-icon">
        </p>
    </div>
`;

export const footer = `
<a href="link-dashboard.html" aria-label="Mis enlaces" title="Mis enlaces">
            <img src="https://img.icons8.com/?size=100&id=UMm5uUxFeg9c&format=png&color=FFFFFF" alt="">
        </a>
        <a href="password-creator.html" aria-label="Generador de contraseñas" title="Generador de contraseñas">
            <img src="https://img.icons8.com/?size=100&id=PU4roiu8ELp5&format=png&color=FFFFFF" alt="">
        </a>
        <a href="watch.html" aria-label="Reloj" title="Reloj">
            <img src="https://img.icons8.com/?size=100&id=RhkKQFp4TrwF&format=png&color=FFFFFF" alt="">
        </a>
        <a href="weather-dashboard.html" aria-label="Clima" title="Clima">
            <img src="https://img.icons8.com/?size=100&id=1i2QMtAsZNbx&format=png&color=FFFFFF" alt="">
        </a>

`