const linkInput = document.getElementById('link-input');
const nameLinkInput = document.getElementById('name-link-input');
const addLinkButton = document.getElementById('add-link');
const linkList = document.getElementById('link-list');
const noLinksMessage = document.getElementById('no-links-message');
const errorMessage = document.getElementById('error-message');

export default function linkSave() {

    addLinkButton.addEventListener('click', () => {
        const link = linkInput.value.trim();
        const name = nameLinkInput.value.trim();

        if (!name || !link) {
            errorMessage.textContent = 'Por favor, completa ambos campos.';
            errorMessage.ariaLive = 'polite'

            setTimeout(() => {
                errorMessage.textContent = '';
            }, 3000);
            return;
        }
        if (!isValidURL(link)) {
            errorMessage.textContent = 'Por favor, ingresa una URL válida.';
            errorMessage.ariaLive = 'polite'
            setTimeout(() => {
                errorMessage.textContent = '';
            }, 3000);
            return;
        }
        
        if (link && name) {
            const elementLi = document.createElement('li');
            const listItem = document.createElement('a');
            const deleteButton = document.createElement('button');

            deleteButton.textContent = 'X';
            deleteButton.type = 'button';
            deleteButton.ariaLabel ="Eliminar"

            listItem.textContent = name;
            listItem.href = link;
            listItem.target = '_blank';
            listItem.rel = 'noopener noreferrer';

            elementLi.appendChild(listItem);
            elementLi.appendChild(deleteButton);
            linkList.appendChild(elementLi);
            updateNoLinksMessage();
            saveLinksToLocalStorage();
            deleteButton.addEventListener('click', () => {
                linkList.removeChild(elementLi);
                updateNoLinksMessage();
                saveLinksToLocalStorage();
            });

            linkInput.value = '';
            nameLinkInput.value = '';
        }
    });
}

function isValidURL(link) {
    try {
        const url = new URL(link);

        return url.protocol === 'http:' || url.protocol === 'https:';

    } catch (err) {
        return false;
    }
}

export function updateNoLinksMessage() {
    if (linkList.children.length === 0) {
        noLinksMessage.style.display = 'block';
    } else {
        noLinksMessage.style.display = 'none';
    }
}

function getLocalStorageLinks() {
    const links = localStorage.getItem('links');
    return links ? JSON.parse(links) : [];
}

function saveLinksToLocalStorage() {
    const links = Array.from(linkList.children).map(li => {
        const anchor = li.querySelector('a');
        return { name: anchor.textContent, url: anchor.href };
    });
    localStorage.setItem('links', JSON.stringify(links));
}

export function loadLinksFromLocalStorage() {
    const links = getLocalStorageLinks();
    links.forEach(link => {
        const elementLi = document.createElement('li');
        const listItem = document.createElement('a');
        const deleteButton = document.createElement('button');

        deleteButton.textContent = 'X';
        deleteButton.type = 'button';
        deleteButton.ariaLabel ="Eliminar"

        listItem.textContent = link.name;
        listItem.href = link.url;
        listItem.target = '_blank';
        listItem.rel = 'noopener noreferrer';

        elementLi.appendChild(listItem);
        elementLi.appendChild(deleteButton);
        linkList.appendChild(elementLi);

        deleteButton.addEventListener('click', () => {
            linkList.removeChild(elementLi);
            updateNoLinksMessage();
            saveLinksToLocalStorage();
        });
    });
    updateNoLinksMessage();
}
