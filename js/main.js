import { header, footer } from './render-templates/templates.js';

import callEverySecond from './render-templates/renderWatch.js';
import './render-templates/renderBackground.js';

import generatePassword from './utils/password-generator.js';
import linkSave, { loadLinksFromLocalStorage } from './utils/links-saver.js';
import renderWeather from './render-templates/renderWeather.js';

const headerContainer = document.getElementById('header');
const footerContainer = document.getElementById('footer-container');
const isHomePage = document.body.classList.contains('home-page');

//Dibujo de header y footer
headerContainer.innerHTML = header(!isHomePage); 
footerContainer.innerHTML = footer;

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
if (document.getElementById('weather-container')) {
    renderWeather();
}