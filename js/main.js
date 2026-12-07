import callEverySecond from './render-templates/renderWatch.js';
import generatePassword from './utils/password-generator.js';

if (document.getElementById('watch-container')) {
    callEverySecond();
}
if (document.getElementById('password-container')) {
    generatePassword();
}