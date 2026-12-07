const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*()-_=+";

const passwordLength = document.getElementById('password-length');
const generateButton = document.getElementById('generate-password');
const passwordOutput = document.getElementById('generated-password');
const copyButton = document.getElementById('copy-password');

// Sumo el conjuntos de caracteres para la generación de contraseñas
const characterSets = [mayusculas, minusculas, numeros, simbolos];

export default function generatePassword() {
    generateButton.addEventListener('click', () => {
        //Siempre resetamos el valor de la contraseña antes de generar una nueva
        passwordOutput.value = '';

        const longitud = Number(passwordLength.value);
        if (!longitud || longitud < 12 || longitud > 50) {
            showCopyMessage('La longitud de la contraseña debe estar entre 12 y 50 caracteres.');
            return;
        }
        // Aseguro que al menos un carácter de cada conjunto esté presente -->
        // (mayúsculas, minúsculas, números y símbolos)
        for (const characterGroup of characterSets.sort(() => Math.random() - 0.5)) {
            const randomCharacter = getRandomCharacter(characterGroup);
            passwordOutput.value += randomCharacter;
        }
        // Relleno el resto de la contraseña con caracteres aleatorios de todos los conjuntos
        for (let i = 0; i < longitud - 4; i++) {
            const randomCharacter = getRandomCharacter(characterSets.join(''));
            passwordOutput.value += randomCharacter;
        }
    });
}
// Función para obtener un carácter aleatorio de un conjunto dado
function getRandomCharacter(characters) {
    const indice = Math.floor(Math.random() * characters.length);

    return characters[indice];
}
// Función para copiar la contraseña al portapapeles
async function copyPassword() {
    try {
        if (!passwordOutput.value) {
            showCopyMessage('No hay contraseña para copiar.');
            return;
        }
        await navigator.clipboard.writeText(passwordOutput.value);
        showCopyMessage('Contraseña copiada.');
    } catch (err) {
        console.error('Error al copiar la contraseña: ', err);
        showCopyMessage('Error al copiar la contraseña.');
    }
}
// Función para mostrar y limpiar el mensaje de copia después de 3 segundos

function showCopyMessage(message) {
    const messageElement = document.getElementById('copy-message');

    messageElement.textContent = message;
    setTimeout(() => {
        messageElement.textContent = '';
    }, 3000);
}
// Agregar el evento de clic al botón de copiar
if (copyButton) {
    copyButton.addEventListener('click', () => {
        copyPassword();
    });
}