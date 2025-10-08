const loadScript = (path, callback = () => {}) => {
    const existingScript = document.querySelector(`script[src="${path}"]`);

    if (!existingScript) {
        const script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = path;
        script.onload = callback; // Call the callback when the script loads
        document.head.appendChild(script);
    } else {
        console.log('script already loaded.');
        callback();
    }
}

class MainPage {
    #host = null;
    #pageEle = null;
    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#createPageEle();
    }

    #createPageEle() {
        this.#pageEle = document.createElement('div');
        const utlEle = document.createElement('div');
        utlEle.innerHTML = `
        <div class="section">
            <div>Utility Page</div>
            <div>
                <ul>
                    <li>${createLinkElement("passwordGenerator", "Password Generator")}</li>
                    <li><span ref="2" onclick="goToPage(this)">FO76 Perk String Convert</span></li>
                </ul>
            </div>
        </div>
        `;
        this.#pageEle.appendChild(utlEle);
    }

    attach() {
        this.#host.appendChild(this.#pageEle);
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

let host = null;
let currentPage = null;
let classPage = {
    main: MainPage
};
let hashLocation = {
    passwordGenerator: "js/util/passwordGenerator.js",
}

document.addEventListener('DOMContentLoaded', () => {
    goToPage(location.hash);
    window.onpopstate = () => {
        goToPage(location.hash);
    }
})

const createLinkElement = (pagename, textContent) => {
    return `<span onclick="goToPage('${pagename}')">${textContent}</span>`
}

const goToPage = (pageName) => {
    if (!pageName) {
        pageName = 'main';
        if (currentPage) {
            currentPage.detach();
        }
        currentPage = new classPage[pageName]('#content');
        currentPage.attach();
    } else {
        pageName = pageName.replace('#', '');
        loadScript(hashLocation[pageName], () => {
            if (currentPage) {
                currentPage.detach();
            }
            currentPage = new classPage[pageName]('#content');
            currentPage.attach();
        })
    }
}