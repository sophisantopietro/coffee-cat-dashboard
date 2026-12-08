import callEverySecond from './render-templates/renderWatch.js';
import './render-templates/renderBackground.js';

import generatePassword from './utils/password-generator.js';
import linkSave, { loadLinksFromLocalStorage }from './utils/links-saver.js';


if (document.getElementById('watch-container')) {
    callEverySecond();
}
if (document.getElementById('password-container')) {
    generatePassword();
}
if (document.getElementById('links-container')) {
    loadLinksFromLocalStorage();
    linkSave();
}